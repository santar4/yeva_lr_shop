from django.contrib.sitemaps import Sitemap
from django.urls import reverse

from .models import Product


class StaticViewSitemap(Sitemap):
    priority = 0.8
    changefreq = 'weekly'

    def items(self):
        return ['home', 'catalog', 'care_finder', 'about', 'partnership']

    def location(self, item):
        return reverse(item)


class ProductSitemap(Sitemap):
    priority = 0.7
    changefreq = 'weekly'

    def items(self):
        return Product.objects.filter(is_active=True, category__is_active=True)


sitemaps = {
    'static': StaticViewSitemap,
    'products': ProductSitemap,
}
