import json
import re
from html import unescape

from django.test import Client, TestCase, override_settings
from django.urls import include, path
from django.utils import timezone

from .models import Category, Product
from .seo import page_not_found, server_error


def failing_view(request):
    raise RuntimeError('Test server error')


urlpatterns = [path('test-server-error/', failing_view), path('', include('config.urls'))]
handler404 = page_not_found
handler500 = server_error


class StorefrontHTMLTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        category = Category.objects.create(slug='example', name='Категорія для тесту')
        cls.product = Product.objects.create(
            category=category, name='Тестовий засіб & догляд', slug='audit-product',
            sku='ABC12123', short_description='Короткий опис для каталогу.',
            description='Повний текст про тестовий засіб.', ingredients='Тестовий склад.',
            price='120.00', promo_price='99.00', promo_ends_at=timezone.localdate(),
        )
        Product.objects.create(
            category=category, slug='hidden-article', name='Прихований тестовий товар',
            sku='XYZ123', is_active=False,
        )

    def assert_matching_titles(self, response):
        html = response.content.decode()
        title = re.search(r'<title>(.*?)</title>', html).group(1)
        og_title = re.search(r'<meta property="og:title" content="(.*?)"', html).group(1)
        self.assertEqual(unescape(title), unescape(og_title))

    def test_pages_include_heading_and_matching_social_titles(self):
        social_images = set()
        for route in ('/', '/catalog/', '/about/', '/partnership/', '/care-finder/',
                      '/checkout/', '/account/', '/wishlist/', '/legal/privacy/'):
            with self.subTest(route=route):
                response = self.client.get(route)
                self.assertContains(response, '<h1')
                self.assertNotContains(response, '1 позиція обрано')
                self.assert_matching_titles(response)
                if route in ('/', '/catalog/', '/about/', '/partnership/'):
                    image = re.search(rb'<meta property="og:image" content="(.*?)"', response.content).group(1)
                    self.assertTrue(image.endswith(b'.jpg'))
                    social_images.add(image)
        self.assertEqual(len(social_images), 4)

    def test_catalog_and_detail_expose_product_content_in_main_html(self):
        response = self.client.get('/catalog/', {'q': self.product.sku})
        main = response.content.decode().split('<main', 1)[1].split('</main>', 1)[0]
        self.assertIn('Тестовий засіб &amp; догляд', main)
        self.assertIn('/product/audit-product/', main)
        self.assertNotIn('Прихований тестовий товар', main)
        response = self.client.get(self.product.get_absolute_url())
        self.assert_matching_titles(response)
        html = response.content.decode()
        self.assertIn(self.product.ingredients, html.split('</main>', 1)[0])
        raw = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S).group(1)
        item = next(item for item in json.loads(raw)['@graph'] if item['@type'] == 'Product')
        self.assertEqual(item['sku'], self.product.sku)
        self.assertEqual(item['offers']['price'], '99.00')
        self.assertEqual(item['offers']['priceCurrency'], 'UAH')

    @override_settings(DEBUG=False, ROOT_URLCONF=__name__, SECURE_SSL_REDIRECT=False)
    def test_error_pages_preserve_status_and_seo(self):
        client = Client(raise_request_exception=False)
        for route, status in (('/nonexistent-path/', 404), ('/test-server-error/', 500)):
            with self.subTest(route=route):
                response = client.get(route)
                self.assertContains(response, '<h1', status_code=status)
                self.assertContains(response, 'noindex, follow', status_code=status)
                self.assertNotContains(response, 'Test server error', status_code=status)
                self.assert_matching_titles(response)
