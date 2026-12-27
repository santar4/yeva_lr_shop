"""Клієнт API Нової пошти з кешуванням.

Ключові ідеї:
- Пошук відділень і поштоматів виконується одним запитом `getWarehouses`
  із серверним `FindByString` (Limit=50, Page=1) — без викачування всіх
  тисяч поштоматів великих міст сторінками й без ризику «To many requests».
- Один запис кешу = (fetched_at, data) з довгим TTL: «свіжий», поки не минув
  ttl, далі «застарілий» (stale), але все ще придатний як запасний.
- Singleflight: оновлює кеш лише той процес, що взяв lock у спільному кеші;
  решта одразу отримує stale або коротко чекає на результат.
- Після «To many requests» вмикається глобальний cooldown для всього API-ключа.
"""
import hashlib
import logging
import re
import threading
import time
import uuid
from collections import OrderedDict

import requests
from django.conf import settings
from django.core.cache import cache

logger = logging.getLogger(__name__)

API_URL = 'https://api.novaposhta.ua/v2.0/json/'
CONNECT_TIMEOUT = 3.5
READ_TIMEOUT = 8
TIMEOUT = (CONNECT_TIMEOUT, READ_TIMEOUT)

# Типи відділень Нової пошти (довідник TypeOfWarehouse)
TYPE_BRANCH = '841339c7-591a-42e2-8233-7a0a00f0ed6f'
TYPE_POSTOMAT = 'f9316480-5f2d-425d-bc2c-ac7cd29decf0'

CITIES_TTL = 60 * 60 * 24             # результати searchSettlements: 24 год
WAREHOUSES_TTL = 60 * 60 * 12         # повний довідник відділень міста: 12 год
EMPTY_TTL = 60 * 30                   # порожній результат: 30 хв (міг бути збій НП)
STALE_TTL = 60 * 60 * 24 * 7          # запис живе в кеші 7 днів як запасний
ERROR_TTL = 60 * 5                    # «постійна» помилка для ключа: не повторюємо 5 хв

COOLDOWN_SECONDS = 90                 # пауза після «To many requests»
DOWN_COOLDOWN_SECONDS = 15            # пауза після мережевого збою / 5xx / битого JSON
COOLDOWN_KEY = 'np:cooldown'

LOCK_TTL = 15                         # перекриває один запит до НП (READ_TIMEOUT=8)
LOCK_WAIT_SECONDS = 6                 # скільки «послідовник» чекає на результат лідера

WAREHOUSES_FETCH_LIMIT = 50           # 1 легкий запит до НП замість 10–20 сторінок

LOCAL_TTL = 60 * 5                    # памʼять процесу поверх DatabaseCache
LOCAL_MAX_ENTRIES = 128

MAX_QUERY_LENGTH = 60
_REF_RE = re.compile(r'^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$', re.I)


class NovaPoshtaError(Exception):
    """Базова помилка: неочікувана відповідь, неправильний ключ, валідація НП тощо."""


class NovaPoshtaUnavailable(NovaPoshtaError):
    """Тимчасова недоступність: мережа, 5xx, cooldown, битий payload. Не баг."""

    def __init__(self, message, retry_after=None):
        super().__init__(message)
        self.retry_after = retry_after


class NovaPoshtaRateLimited(NovaPoshtaUnavailable):
    """НП відповіла «To many requests» (або ми ще в паузі після цього)."""


# ---------------------------------------------------------------------------
# Низькорівневий виклик API
# ---------------------------------------------------------------------------

def _set_cooldown(seconds, reason):
    # set, а не add: свіжий rate limit має подовжити паузу
    cache.set(COOLDOWN_KEY, {'until': time.time() + seconds, 'reason': reason}, seconds)


def _cooldown_left():
    value = cache.get(COOLDOWN_KEY)
    if not value:
        return 0
    until = value.get('until', 0) if isinstance(value, dict) else time.time() + COOLDOWN_SECONDS
    return max(0, int(until - time.time()) + 1)


def _raise_if_cooldown():
    left = _cooldown_left()
    if left:
        raise NovaPoshtaRateLimited('Нова пошта тимчасово обмежила запити, пауза', retry_after=left)


def _is_rate_limit(messages):
    text = ' '.join(messages).lower()
    return 'many requests' in text or 'rate limit' in text


def _call(model, method, properties):
    api_key = getattr(settings, 'NOVAPOSHTA_API_KEY', '')
    if not api_key:
        raise NovaPoshtaError('NOVAPOSHTA_API_KEY не налаштовано')
    _raise_if_cooldown()

    body = {
        'apiKey': api_key,
        'modelName': model,
        'calledMethod': method,
        'methodProperties': properties,
    }

    response = None
    for attempt in range(2):
        try:
            response = requests.post(API_URL, json=body, timeout=TIMEOUT)
            break
        except (requests.ConnectTimeout, requests.ConnectionError) as exc:
            # Повторюємо лише збій встановлення зʼєднання, одну додаткову спробу
            if attempt == 1:
                _set_cooldown(DOWN_COOLDOWN_SECONDS, 'connection')
                raise NovaPoshtaUnavailable(f'Немає зʼєднання з НП: {exc}',
                                            retry_after=DOWN_COOLDOWN_SECONDS) from exc
        except requests.RequestException as exc:   # ReadTimeout тощо: не повторюємо
            _set_cooldown(DOWN_COOLDOWN_SECONDS, 'timeout')
            raise NovaPoshtaUnavailable(f'НП не відповіла: {exc}',
                                        retry_after=DOWN_COOLDOWN_SECONDS) from exc

    if response.status_code == 429:
        _set_cooldown(COOLDOWN_SECONDS, 'http-429')
        logger.warning('Нова пошта: HTTP 429, пауза %s с', COOLDOWN_SECONDS)
        raise NovaPoshtaRateLimited('To many requests (HTTP 429)', retry_after=COOLDOWN_SECONDS)
    if response.status_code >= 500:
        _set_cooldown(DOWN_COOLDOWN_SECONDS, f'http-{response.status_code}')
        raise NovaPoshtaUnavailable(f'НП повернула HTTP {response.status_code}',
                                    retry_after=DOWN_COOLDOWN_SECONDS)
    if response.status_code >= 400:
        raise NovaPoshtaError(f'НП повернула HTTP {response.status_code}')

    try:
        payload = response.json()
    except ValueError as exc:
        # HTML-заглушка проксі/балансувальника замість JSON: тимчасовий збій
        _set_cooldown(DOWN_COOLDOWN_SECONDS, 'bad-json')
        raise NovaPoshtaUnavailable('НП повернула не-JSON відповідь',
                                    retry_after=DOWN_COOLDOWN_SECONDS) from exc
    if not isinstance(payload, dict):
        _set_cooldown(DOWN_COOLDOWN_SECONDS, 'bad-payload')
        raise NovaPoshtaUnavailable('НП повернула неочікуваний payload',
                                    retry_after=DOWN_COOLDOWN_SECONDS)

    errors = [str(e) for e in (payload.get('errors') or [])]
    if not payload.get('success'):
        warnings = [str(w) for w in (payload.get('warnings') or [])]
        if _is_rate_limit(errors + warnings):
            _set_cooldown(COOLDOWN_SECONDS, 'rate-limit')
            logger.warning('Нова пошта: «%s», пауза %s с', '; '.join(errors), COOLDOWN_SECONDS)
            raise NovaPoshtaRateLimited('; '.join(errors) or 'To many requests',
                                        retry_after=COOLDOWN_SECONDS)
        raise NovaPoshtaError('; '.join(errors) or 'невідома помилка НП')

    data = payload.get('data')
    if data is None:
        return []
    if not isinstance(data, list):
        raise NovaPoshtaError('НП повернула data не у вигляді списку')
    return data


# ---------------------------------------------------------------------------
# Кеш: stale-while-revalidate + singleflight + памʼять процесу
# ---------------------------------------------------------------------------

def _cache_key(prefix, *parts):
    digest = hashlib.md5('|'.join(parts).lower().encode('utf-8')).hexdigest()
    return f'np:{prefix}:{digest}'


_local = OrderedDict()
_local_lock = threading.Lock()


def _local_get(key):
    with _local_lock:
        entry = _local.get(key)
        if entry is None:
            return None
        expires, value = entry
        if expires < time.monotonic():
            del _local[key]
            return None
        _local.move_to_end(key)
        return value


def _local_set(key, value):
    with _local_lock:
        _local[key] = (time.monotonic() + LOCAL_TTL, value)
        _local.move_to_end(key)
        while len(_local) > LOCAL_MAX_ENTRIES:
            _local.popitem(last=False)


def _is_empty(data):
    return not data


def _is_fresh(entry, ttl):
    fetched_at, data = entry
    effective_ttl = min(ttl, EMPTY_TTL) if _is_empty(data) else ttl
    return time.time() - fetched_at < effective_ttl


def _read_entry(key):
    entry = cache.get(key)
    # підстраховка від старого формату/сміття в кеші
    if isinstance(entry, tuple) and len(entry) == 2 and isinstance(entry[0], (int, float)):
        return entry
    return None


def _release_lock(lock_key, token):
    # Не знімаємо чужий lock, якщо наш уже протух і його взяв інший процес
    # (get+delete не атомарні, але вікно гонки мізерне й лише дає зайвий запит)
    if cache.get(lock_key) == token:
        cache.delete(lock_key)


def _cached_fetch(key, ttl, loader):
    """Свіжий кеш → (лідер) API / (решта) stale або очікування → stale при збої.

    Повертає дані з кешу або loader(); кидає NovaPoshtaUnavailable / NovaPoshtaError.
    """
    entry = _read_entry(key)
    if entry and _is_fresh(entry, ttl):
        return entry[1]
    stale = entry[1] if entry else None

    # Нещодавня «постійна» помилка для цього ключа: не повторюємо запит щосекунди
    error = cache.get(f'{key}:err')
    if error:
        if stale is not None:
            return stale
        raise NovaPoshtaError(error)

    # Глобальна пауза: у НП не йдемо взагалі
    left = _cooldown_left()
    if left:
        if stale is not None:
            return stale
        raise NovaPoshtaRateLimited('Нова пошта тимчасово обмежила запити, пауза', retry_after=left)

    lock_key = f'{key}:lock'
    token = uuid.uuid4().hex
    if not cache.add(lock_key, token, LOCK_TTL):
        # Хтось уже завантажує цей ключ
        if stale is not None:
            return stale                      # stale-while-revalidate
        return _wait_for_leader(key, lock_key)

    try:
        # Поки ми брали lock, лідер міг щойно завершити роботу
        entry = _read_entry(key)
        if entry and _is_fresh(entry, ttl):
            return entry[1]

        try:
            result = loader()
        except NovaPoshtaUnavailable:
            if stale is not None:
                logger.info('Нова пошта недоступна, віддаю запасний кеш: %s', key)
                return stale
            raise
        except NovaPoshtaError as exc:
            cache.set(f'{key}:err', str(exc) or 'помилка НП', ERROR_TTL)
            if stale is not None:
                return stale
            raise

        cache.set(key, (time.time(), result), STALE_TTL)
        return result
    finally:
        _release_lock(lock_key, token)


def _wait_for_leader(key, lock_key):
    deadline = time.monotonic() + LOCK_WAIT_SECONDS
    delay = 0.2
    while time.monotonic() < deadline:
        time.sleep(delay)
        delay = min(delay * 1.5, 0.75)
        entry = _read_entry(key)
        if entry:
            return entry[1]
        if not cache.get(lock_key):
            break                             # лідер завершився без результату
    entry = _read_entry(key)
    if entry:
        return entry[1]
    # Свідомо не йдемо в НП самі: інакше під навантаженням знову буде штамп запитів
    left = _cooldown_left()
    if left:
        raise NovaPoshtaRateLimited('Нова пошта тимчасово обмежила запити, пауза', retry_after=left)
    error = cache.get(f'{key}:err')
    if error:
        raise NovaPoshtaError(error)
    raise NovaPoshtaUnavailable('Довідник НП ще завантажується', retry_after=5)


# ---------------------------------------------------------------------------
# Публічні функції
# ---------------------------------------------------------------------------

def _normalize(text):
    text = (text or '').lower().replace('ё', 'е')
    text = re.sub(r"[ʼ’'`\"«»№#]", ' ', text)
    text = re.sub(r'[,.:;()\-/]', ' ', text)
    return ' '.join(text.split())


def search_cities(query, limit=10):
    query = ' '.join((query or '').split())[:MAX_QUERY_LENGTH]
    if len(query) < 2:
        return []
    key = _cache_key('cities:v2', query, str(limit))

    def load():
        data = _call('Address', 'searchSettlements', {'CityName': query, 'Limit': str(limit)})
        first = data[0] if data and isinstance(data[0], dict) else {}
        addresses = first.get('Addresses') or []
        return [
            {
                'ref': a['Ref'],               # SettlementRef, потрібен для пошуку відділень
                'name': a.get('Present', ''),  # напр. "м. Київ, Київська обл."
            }
            for a in addresses
            if isinstance(a, dict) and a.get('Ref')
        ]

    return _cached_fetch(key, CITIES_TTL, load)


def _number_key(number):
    return (0, int(number)) if number.isdigit() else (1, number)


def search_warehouses(settlement_ref, query='', kind='branch', limit=30):
    settlement_ref = (settlement_ref or '').strip()
    if not _REF_RE.match(settlement_ref):
        return []                             # сміттєвий ref: не створюємо ключ і не йдемо в НП

    type_ref = TYPE_POSTOMAT if kind == 'postomat' else TYPE_BRANCH
    clean_query = ' '.join((query or '').split())[:MAX_QUERY_LENGTH]
    # Якщо користувач ввів «№5» або «# 5», передаємо в FindByString просто «5»
    api_query = re.sub(r'^[№#]\s*', '', clean_query)
    norm_query = _normalize(api_query)

    key = _cache_key('wh:v3', settlement_ref, type_ref, norm_query, str(limit))
    cached = _local_get(key)
    if cached is not None:
        return cached

    def load():
        props = {
            'SettlementRef': settlement_ref,
            'TypeOfWarehouseRef': type_ref,
            'Limit': str(max(limit, WAREHOUSES_FETCH_LIMIT)),
            'Page': '1',
            'Language': 'UA',
        }
        if api_query:
            props['FindByString'] = api_query

        data = _call('Address', 'getWarehouses', props)
        rows = []
        for w in data:
            if isinstance(w, dict) and w.get('Ref'):
                rows.append((w['Ref'], w.get('Description', ''), str(w.get('Number') or '')))

        if not norm_query:
            rows.sort(key=lambda r: _number_key(r[2]))
            return [{'ref': ref, 'name': name} for ref, name, _ in rows[:limit]]

        tokens = norm_query.split()
        first = tokens[0]
        ranked = []
        for pos, (ref, name, number) in enumerate(rows):
            norm = _normalize(name)
            words = norm.split()
            if number and number == first and len(tokens) == 1:
                rank = 0                      # точний номер: «5» → №5 першим
            elif number.startswith(first):
                rank = 1
            elif any(w.startswith(first) for w in words):
                rank = 2
            else:
                rank = 3
            ranked.append((rank, _number_key(number), pos, ref, name))

        ranked.sort()
        return [{'ref': ref, 'name': name} for _, _, _, ref, name in ranked[:limit]]

    result = _cached_fetch(key, WAREHOUSES_TTL, load)
    _local_set(key, result)
    return result
