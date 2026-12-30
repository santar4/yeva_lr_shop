"""
Django settings for eva_lr_shop project.
"""

import os
from pathlib import Path

import cloudinary
from django.core.exceptions import ImproperlyConfigured

try:
    from dotenv import load_dotenv
except ImportError:
    load_dotenv = None

try:
    import dj_database_url
except ImportError:
    dj_database_url = None

BASE_DIR = Path(__file__).resolve().parent.parent

if load_dotenv is not None:
    load_dotenv(BASE_DIR / '.env')


def _env_flag(*names, default=False):
    """Читає булеву змінну з першої знайденої назви."""
    for name in names:
        value = os.environ.get(name)
        if value is not None:
            return value.strip().lower() in ('1', 'true', 'yes', 'on')
    return default


DEBUG = _env_flag('DJANGO_DEBUG', 'DEBUG', default=False)

SECRET_KEY = os.environ.get('DJANGO_SECRET_KEY', '').strip()
if not SECRET_KEY:
    if DEBUG:
        SECRET_KEY = 'dev-only-change-me'
    else:
        raise ImproperlyConfigured('DJANGO_SECRET_KEY must be set when DEBUG is off.')

ALLOWED_HOSTS = [
    host.strip()
    for host in os.environ.get(
        'DJANGO_ALLOWED_HOSTS',
        'localhost,127.0.0.1,yeva-lr-shop.up.railway.app',
    ).split(',')
    if host.strip()
]

def _resolve_site_url():
    """Єдина настройка публічного домену для canonical, sitemap.xml, robots.txt та llms.txt."""
    raw = os.environ.get('SITE_URL', '').strip()
    if not raw:
        return ''
    candidates = [part.strip().rstrip('/') for part in raw.split(',') if part.strip()]
    if not DEBUG:
        public = [
            u for u in candidates
            if u.startswith('https://') and '127.0.0.1' not in u and 'localhost' not in u
        ]
        if public:
            return public[0]
    for u in candidates:
        if u.startswith(('https://', 'http://')) and (DEBUG or ('127.0.0.1' not in u and 'localhost' not in u)):
            return u
    return ''


SITE_URL = _resolve_site_url()

INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    'django.contrib.sessions',
    'django.contrib.messages',
    'django.contrib.sitemaps',
    'cloudinary',
    'django.contrib.staticfiles',
    'catalog',
]

MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'whitenoise.middleware.WhiteNoiseMiddleware',
    'django.contrib.sessions.middleware.SessionMiddleware',
    'django.middleware.common.CommonMiddleware',
    'django.middleware.csrf.CsrfViewMiddleware',
    'django.contrib.auth.middleware.AuthenticationMiddleware',
    'django.contrib.messages.middleware.MessageMiddleware',
    'django.middleware.clickjacking.XFrameOptionsMiddleware',
]

ROOT_URLCONF = 'config.urls'

TEMPLATES = [
    {
        'BACKEND': 'django.template.backends.django.DjangoTemplates',
        'DIRS': [],
        'APP_DIRS': True,
        'OPTIONS': {
            'context_processors': [
                'catalog.context_processors.site_context',
                'django.template.context_processors.request',
                'django.contrib.auth.context_processors.auth',
                'django.contrib.messages.context_processors.messages',
            ],
        },
    },
]

WSGI_APPLICATION = 'config.wsgi.application'


def _database_url():
    """
    На Railway використовує внутрішній DATABASE_URL / DATABASE_PRIVATE_URL.
    Локально (поза Railway), якщо DATABASE_URL вказує на *.railway.internal,
    автоматично перемикається на DATABASE_PUBLIC_URL.
    """
    on_railway = bool(
        os.environ.get('RAILWAY_ENVIRONMENT') or os.environ.get('RAILWAY_PROJECT_ID')
    )
    primary = os.environ.get('DATABASE_URL', '').strip()
    public = os.environ.get('DATABASE_PUBLIC_URL', '').strip()
    private = os.environ.get('DATABASE_PRIVATE_URL', '').strip()

    if primary and not primary.startswith('${{'):
        if not on_railway and '.railway.internal' in primary and public and not public.startswith('${{'):
            return public
        return primary

    for value in (private, public) if on_railway else (public, private):
        if value and not value.startswith('${{'):
            return value
    return ''


database_url = _database_url()
if database_url and dj_database_url is not None:
    DATABASES = {
        'default': dj_database_url.parse(
            database_url,
            conn_max_age=600,
            conn_health_checks=True,
        ),
    }
else:
    DATABASES = {
        'default': {
            'ENGINE': 'django.db.backends.sqlite3',
            'NAME': BASE_DIR / 'db.sqlite3',
        }
    }

CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.db.DatabaseCache',
        'LOCATION': 'django_cache_table',
        'OPTIONS': {'MAX_ENTRIES': 50_000, 'CULL_FREQUENCY': 4},
    }
}

NOVAPOSHTA_API_KEY = os.environ.get('NOVAPOSHTA_API_KEY', '').strip()


AUTH_PASSWORD_VALIDATORS = [
    {'NAME': 'django.contrib.auth.password_validation.UserAttributeSimilarityValidator'},
    {'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator'},
    {'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator'},
    {'NAME': 'django.contrib.auth.password_validation.NumericPasswordValidator'},
]

LANGUAGE_CODE = 'uk'
TIME_ZONE = 'Europe/Kyiv'
USE_I18N = True
USE_TZ = True

STATIC_URL = 'static/'
STATIC_ROOT = BASE_DIR / 'staticfiles'
STATICFILES_DIRS = [BASE_DIR / 'static'] if (BASE_DIR / 'static').is_dir() else []

MEDIA_URL = 'media/'
MEDIA_ROOT = BASE_DIR / 'media'

STORAGES = {
    'default': {
        'BACKEND': 'django.core.files.storage.FileSystemStorage',
    },
    'staticfiles': {
        'BACKEND': (
            'django.contrib.staticfiles.storage.StaticFilesStorage'
            if DEBUG
            else 'whitenoise.storage.CompressedManifestStaticFilesStorage'
        ),
    },
}

DEFAULT_AUTO_FIELD = 'django.db.models.BigAutoField'

SECURE_PROXY_SSL_HEADER = ('HTTP_X_FORWARDED_PROTO', 'https')
SECURE_REFERRER_POLICY = 'strict-origin-when-cross-origin'

_csrf_raw = os.environ.get(
    'DJANGO_CSRF_TRUSTED_ORIGINS',
    os.environ.get('CSRF_TRUSTED_ORIGINS', 'https://yeva-lr-shop.up.railway.app'),
)
CSRF_TRUSTED_ORIGINS = [
    origin.strip().rstrip('/')
    for origin in _csrf_raw.split(',')
    if origin.strip()
]

if not DEBUG:
    SESSION_COOKIE_SECURE = True
    CSRF_COOKIE_SECURE = True
    SECURE_SSL_REDIRECT = _env_flag('DJANGO_SSL_REDIRECT', default=True)
    SECURE_HSTS_SECONDS = int(os.environ.get('DJANGO_HSTS_SECONDS', '3600'))
    SECURE_CONTENT_TYPE_NOSNIFF = True

SITE_URL = os.environ.get('SITE_URL', 'http://127.0.0.1:8000/')

# Публічні реквізити продавця, підтверджені власницею сайту.
SELLER = {
    'name': os.environ.get('SELLER_NAME', '').strip(),
    'registration': os.environ.get('SELLER_REGISTRATION', '').strip(),
    'address': os.environ.get('SELLER_ADDRESS', '').strip(),
    'email': os.environ.get('SELLER_EMAIL', '').strip(),
    'phone': os.environ.get('SELLER_PHONE', '').strip(),
}


# Усі фото та відео зберігаються в Cloudinary
CLOUDINARY_CLOUD_NAME = os.environ.get('CLOUDINARY_CLOUD_NAME', '').strip()
CLOUDINARY_API_KEY = os.environ.get('CLOUDINARY_API_KEY', '').strip()
CLOUDINARY_API_SECRET = os.environ.get('CLOUDINARY_API_SECRET', '').strip()
CLOUDINARY_FOLDER = os.environ.get('CLOUDINARY_FOLDER', 'eva_lr_shop').strip()

cloudinary.config(
    cloud_name=CLOUDINARY_CLOUD_NAME,
    api_key=CLOUDINARY_API_KEY,
    api_secret=CLOUDINARY_API_SECRET,
    secure=True,
)

# Cloudflare Turnstile (антиспам для форм)
CLOUDFLARE_TURNSTILE_SITE_KEY = os.environ.get('CLOUDFLARE_TURNSTILE_SITE_KEY', '').strip()
CLOUDFLARE_TURNSTILE_SECRET_KEY = os.environ.get('CLOUDFLARE_TURNSTILE_SECRET_KEY', '').strip()
# Set only when the deployment has a known proxy chain that supplies X-Forwarded-For.
TRUSTED_PROXY_COUNT = max(0, int(os.environ.get('TRUSTED_PROXY_COUNT', '0')))

# Сповіщення менеджера в Telegram
TELEGRAM_BOT_TOKEN = os.environ.get('TELEGRAM_BOT_TOKEN', '').strip()
TELEGRAM_MANAGER_CHAT_ID = os.environ.get('TELEGRAM_MANAGER_CHAT_ID', '').strip()

# Аналітика запускається для загальнодоступних сторінок після згоди відвідувача.
ANALYTICS_CONSENT_COOKIE = 'eva_analytics_consent'
GA4_MEASUREMENT_ID = os.environ.get('GA4_MEASUREMENT_ID', '').strip()
META_PIXEL_ID = os.environ.get('META_PIXEL_ID', '').strip()
