import logging
from ipaddress import ip_address
from time import time

import requests
from django.conf import settings
from django.core.cache import cache

logger = logging.getLogger(__name__)

TURNSTILE_VERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify'


def get_client_ip(request):
    remote = request.META.get('REMOTE_ADDR', '')
    proxy_count = settings.TRUSTED_PROXY_COUNT
    forwarded = request.META.get('HTTP_X_FORWARDED_FOR', '').split(',')
    if 0 < proxy_count <= len(forwarded):
        try:
            return str(ip_address(forwarded[-proxy_count].strip()))
        except ValueError:
            pass
    try:
        return str(ip_address(remote))
    except ValueError:
        return 'unknown'


def is_rate_limited(request, scope, limit=5, window_seconds=600):
    bucket = int(time()) // window_seconds
    prefix = f'rl:{scope}:{get_client_ip(request)}:{window_seconds}:{bucket}'
    slots = [f'{prefix}:{index}' for index in range(limit)]
    occupied = cache.get_many(slots)
    for slot in slots:
        # Fresh slot keys rely on the shared cache's unique key constraint.
        if slot not in occupied and cache.add(slot, 1, 2 * window_seconds):
            return False
    return True


def verify_turnstile(token, remote_ip=None):
    """
    Перевіряє токен Cloudflare Turnstile.
    Якщо секретний ключ не заданий і увімкнений DEBUG, пропускає запит для локальної розробки.
    """
    secret = getattr(settings, 'CLOUDFLARE_TURNSTILE_SECRET_KEY', '').strip()
    if not secret:
        if settings.DEBUG:
            return True, ''
        return False, 'Перевірка безпеки тимчасово недоступна.'

    if not token:
        return False, 'Підтвердіть, що ви не робот (Cloudflare Turnstile).'

    payload = {'secret': secret, 'response': token}
    if remote_ip and remote_ip != 'unknown':
        payload['remoteip'] = remote_ip

    try:
        resp = requests.post(TURNSTILE_VERIFY_URL, data=payload, timeout=5)
        data = resp.json()
        if data.get('success'):
            return True, ''
        logger.warning('Cloudflare Turnstile rejected request: %s', data.get('error-codes'))
        return False, 'Не вдалося пройти перевірку безпеки. Спробуйте ще раз.'
    except Exception as exc:
        logger.warning('Cloudflare Turnstile verification error: %s', exc)
        return False, 'Помилка перевірки безпеки. Спробуйте ще раз.'
