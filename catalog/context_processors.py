import json

from django.conf import settings
from django.db import OperationalError, ProgrammingError

from .models import SiteSettings
from .services.catalog_data import build_catalog_payload


def _field_url(field):
    if not field:
        return ''
    try:
        return str(field.url)
    except Exception:
        return ''


def site_context(request):
    site_settings = None
    try:
        site_settings = SiteSettings.objects.first()
    except (OperationalError, ProgrammingError):
        site_settings = None

    overrides = {}
    footer_bg_url = ''
    if site_settings:
        overrides = {
            'heroPortrait': _field_url(site_settings.hero_portrait),
            'aboutPortrait': _field_url(site_settings.about_portrait),
            'heroBg': _field_url(site_settings.hero_background),
            'partnershipBg': _field_url(site_settings.partnership_background),
            'footerBg': _field_url(site_settings.footer_background),
            'aboutBg': _field_url(site_settings.about_background),
            'blogBg': _field_url(site_settings.blog_background),
            'faqBg': _field_url(site_settings.faq_background),
        }
        overrides = {k: v for k, v in overrides.items() if v}
        footer_bg_url = overrides.get('footerBg', '')

    catalog_payload = build_catalog_payload()

    return {
        'SITE_URL': getattr(settings, 'SITE_URL', 'http://127.0.0.1:8000/'),
        'CLOUDINARY_CLOUD_NAME': getattr(settings, 'CLOUDINARY_CLOUD_NAME', ''),
        'TURNSTILE_SITE_KEY': getattr(settings, 'CLOUDFLARE_TURNSTILE_SITE_KEY', ''),
        'GA4_MEASUREMENT_ID': getattr(settings, 'GA4_MEASUREMENT_ID', ''),
        'META_PIXEL_ID': getattr(settings, 'META_PIXEL_ID', ''),
        'SITE_SETTINGS': site_settings,
        'FOOTER_BG_URL': footer_bg_url,
        'CLOUDINARY_OVERRIDES_JSON': json.dumps(overrides, ensure_ascii=False),
        'CATALOG_DATA_JSON': json.dumps(catalog_payload, ensure_ascii=False),
        'OWNER_SHORT_NAME': site_settings.owner_short_name if site_settings else 'Єва Таран',
        'OWNER_FULL_NAME': site_settings.owner_full_name if site_settings else 'Єва Віталіївна Таран',
        'PARTNER_STATUS': (
            site_settings.partner_status
            if site_settings
            else 'Незалежна партнерка LR Health & Beauty в Україні'
        ),
    }
