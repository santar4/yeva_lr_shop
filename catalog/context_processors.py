from django.conf import settings
from django.db import OperationalError, ProgrammingError

from .models import SiteSettings
from .services.catalog_data import build_catalog_payload
from .storefront import build_storefront_context


def _field_url(field):
    if not field:
        return ''
    try:
        return str(field.url)
    except Exception:
        return ''


ANALYTICS_ROUTES = {'home', 'catalog', 'product_detail', 'about', 'partnership'}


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

    route = request.resolver_match
    view_name = route.url_name if route else ''
    selected_slug = route.kwargs.get('slug') if view_name == 'product_detail' else None
    catalog_payload = build_catalog_payload(view_name, selected_slug)

    ga4_id = getattr(settings, 'GA4_MEASUREMENT_ID', '')
    meta_pixel_id = getattr(settings, 'META_PIXEL_ID', '')
    analytics_allowed = request.COOKIES.get(settings.ANALYTICS_CONSENT_COOKIE) == 'yes'
    route_name = request.resolver_match.url_name if request.resolver_match else None
    load_analytics = analytics_allowed and not request.META.get('QUERY_STRING') and route_name in ANALYTICS_ROUTES

    return {
        'SITE_URL': getattr(settings, 'SITE_URL', 'http://127.0.0.1:8000/'),
        'CLOUDINARY_CLOUD_NAME': getattr(settings, 'CLOUDINARY_CLOUD_NAME', ''),
        'TURNSTILE_SITE_KEY': getattr(settings, 'CLOUDFLARE_TURNSTILE_SITE_KEY', ''),
        'GA4_MEASUREMENT_ID': ga4_id if load_analytics else '',
        'META_PIXEL_ID': meta_pixel_id if load_analytics else '',
        'ANALYTICS_AVAILABLE': bool(ga4_id or meta_pixel_id),
        'ANALYTICS_ALLOWED': analytics_allowed,
        'ANALYTICS_GOOGLE': bool(ga4_id),
        'ANALYTICS_META': bool(meta_pixel_id),
        'SITE_SETTINGS': site_settings,
        'SELLER': settings.SELLER,
        'FOOTER_BG_URL': footer_bg_url,
        'cloudinary_overrides': overrides,
        'catalog_payload': catalog_payload,
        **build_storefront_context(request, catalog_payload),
        'OWNER_SHORT_NAME': site_settings.owner_short_name if site_settings else 'Єва Таран',
        'OWNER_FULL_NAME': site_settings.owner_full_name if site_settings else 'Єва Віталіївна Таран',
        'PARTNER_STATUS': (
            site_settings.partner_status
            if site_settings
            else 'Незалежна партнерка LR Health & Beauty в Україні'
        ),
    }
