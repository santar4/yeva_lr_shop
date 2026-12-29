import re
import urllib.request

from django import template
from django.core.cache import cache

register = template.Library()

MARKER = '/upload/'
_HAS_TRANSFORM_RE = re.compile(r'/upload/(?:(?!eva_)[a-z]{1,3}_[^/]+)(?:,[a-z]{1,3}_[^/]+)*/')


def _normalize_https(url):
    if not url:
        return ''
    return str(url).replace('http://', 'https://', 1)


def _inject_transform(url, transform_str):
    url = _normalize_https(url)
    if not url or MARKER not in url:
        return url
    if _HAS_TRANSFORM_RE.search(url):
        return url
    return url.replace(MARKER, f'{MARKER}{transform_str}/', 1)


def _transform(url, width, quality='auto:good'):
    return _inject_transform(url, f'f_auto,q_{quality},c_limit,w_{width}')


def _is_animated_webp(url):
    """Перевіряє прапорець анімації у заголовку WebP. Результат кешується."""
    key = 'cld_anim_' + str(url)
    cached = cache.get(key)
    if cached is not None:
        return cached

    result = False
    ttl = 60 * 60 * 24 * 30  # 30 днів

    try:
        req = urllib.request.Request(
            str(url),
            headers={'Range': 'bytes=0-31'},
        )
        with urllib.request.urlopen(req, timeout=3) as resp:
            head = resp.read(32)

        if (
            head[:4] == b'RIFF'
            and head[8:12] == b'WEBP'
            and head[12:16] == b'VP8X'
        ):
            result = bool(head[20] & 0x02)
    except Exception:
        ttl = 60

    cache.set(key, result, ttl)
    return result


@register.filter
def cld(url, width=800):
    """Оптимізоване зображення: f_auto (WebP/AVIF), q_auto:good, c_limit."""
    return _transform(url, width)


@register.filter
def cld_bg(url, width=1600):
    """Фонові зображення для секцій і футера: f_auto, q_auto:eco, c_limit."""
    return _transform(url, width, quality='auto:eco')


@register.filter
def cld_portrait(url, width=800):
    """Портрети з фокусом на обличчі: f_auto, q_auto:good, c_fill, g_face."""
    return _inject_transform(url, f'f_auto,q_auto:good,c_fill,g_face,w_{width}')


@register.filter
def cld_fill(url, size='800x1000'):
    """Розумне кадрування під задані пропорції (наприклад, '600x750')."""
    parts = str(size).lower().split('x')
    if len(parts) == 2 and parts[0].isdigit() and parts[1].isdigit():
        w, h = parts
        return _inject_transform(url, f'f_auto,q_auto:good,c_fill,g_auto,w_{w},h_{h}')
    return _transform(url, 800)


@register.filter
def cld_auto(url, width=800):
    """Звичайні фото: f_auto,q_auto:good. Анімований WebP: fl_awebp."""
    url = _normalize_https(url)
    if not url or MARKER not in url:
        return url

    if _is_animated_webp(url):
        return _inject_transform(url, f'fl_awebp,w_{width}')

    return _transform(url, width)


@register.simple_tag
def cld_srcset(url, widths='400,700,1000,1400'):
    """Генерує адаптивний srcset для Cloudinary-зображень."""
    if not url:
        return ''
    parts = []
    for width in str(widths).split(','):
        w = width.strip()
        if w:
            parts.append(f'{_transform(url, w)} {w}w')
    return ', '.join(parts)


def _video_url(url, width, ext, extra=''):
    url = _normalize_https(url)
    if not url or MARKER not in url:
        return url

    base = url.rsplit('.', 1)[0] if '.' in url.rsplit('/', 1)[-1] else url
    codec = {'webm': 'vc_vp9,', 'mp4': 'vc_h264,'}.get(ext, '')
    audio = 'ac_none,' if ext in ('webm', 'mp4') else ''

    return base.replace(
        MARKER,
        f'{MARKER}{extra}{codec}{audio}q_auto,c_limit,w_{width}/',
        1,
    ) + f'.{ext}'


@register.filter
def cld_webm(url, width=1000):
    return _video_url(url, width, 'webm')


@register.filter
def cld_mp4(url, width=1000):
    return _video_url(url, width, 'mp4')


@register.filter
def cld_poster(url, width=1000):
    """Перший кадр відео як постер (WebP/JPG через f_auto)."""
    return _video_url(url, width, 'jpg', extra='so_0,f_auto,')


@register.filter
def cld_hero_mp4(url, width=1280):
    """Hero-відео: mp4 h264, 8 с, 24 к/с, без звуку."""
    url = _normalize_https(url)
    if not url or MARKER not in url:
        return url

    base = url.rsplit('.', 1)[0] if '.' in url.rsplit('/', 1)[-1] else url
    return base.replace(
        MARKER,
        f'{MARKER}du_8,fps_24,vc_h264,ac_none,q_auto:good,c_limit,w_{width}/',
        1,
    ) + '.mp4'
