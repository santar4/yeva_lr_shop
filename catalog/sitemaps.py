from urllib.parse import urlparse

from django.conf import settings
from django.contrib.sitemaps import Sitemap
from django.urls import reverse

from .models import Article, Product


class _ConfiguredDomainSite:
    def __init__(self, domain):
        self.domain = domain
        self.name = domain


class SiteUrlSitemap(Sitemap):
    """Використовує єдину настройку settings.SITE_URL для sitemap.xml, якщо вона задана."""

    def get_urls(self, page=1, site=None, protocol=None):
        site_url = getattr(settings, 'SITE_URL', '').strip().rstrip('/')
        if site_url:
            parsed = urlparse(site_url)
            if parsed.netloc:
                site = _ConfiguredDomainSite(parsed.netloc)
                protocol = parsed.scheme or 'https'
        return super().get_urls(page=page, site=site, protocol=protocol)


class StaticViewSitemap(SiteUrlSitemap):
    priority = 0.8
    changefreq = 'weekly'

    def items(self):
        return [
            'home', 'catalog', 'care_finder', 'about', 'partnership',
            'legal_seller', 'legal_delivery', 'legal_returns', 'legal_privacy', 'legal_terms',
        ]

    def location(self, item):
        return reverse(item)


class ProductSitemap(SiteUrlSitemap):
    priority = 0.7
    changefreq = 'weekly'

    def items(self):
        return Product.objects.filter(is_active=True, category__is_active=True)


class ArticleSitemap(SiteUrlSitemap):
    priority = 0.6
    changefreq = 'monthly'

    def items(self):
        return Article.objects.filter(is_published=True)


sitemaps = {
    'static': StaticViewSitemap,
    'products': ProductSitemap,
    'articles': ArticleSitemap,
}
