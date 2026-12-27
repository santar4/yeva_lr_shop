import json

from django.core.management import call_command
from django.test import TestCase, override_settings
from django.urls import reverse

from catalog.models import (
    Category,
    ConsultationRequest,
    PartnerCountry,
    Product,
    QualityCertificate,
    Review,
    StarterSet,
)
from catalog.templatetags.cloudinary_extras import (
    cld,
    cld_bg,
    cld_fill,
    cld_hero_mp4,
    cld_mp4,
    cld_portrait,
    cld_poster,
    cld_srcset,
    cld_webm,
)


class CatalogViewsTests(TestCase):
    def test_main_pages_return_200(self):
        for route_name in [
            'home',
            'catalog',
            'care_finder',
            'about',
            'partnership',
            'checkout',
            'account',
            'design_system',
            'robots_txt',
        ]:
            response = self.client.get(reverse(route_name))
            self.assertEqual(response.status_code, 200, f'Failed route: {route_name}')

    def test_product_detail_returns_200(self):
        call_command('import_products')
        response = self.client.get(
            reverse('product_detail', kwargs={'slug': 'lr-20600'})
        )
        self.assertEqual(response.status_code, 200)

    def test_page_specific_assets_split(self):
        home_html = self.client.get(reverse('home')).content.decode('utf-8')
        self.assertIn('css/home.css', home_html)
        self.assertIn('js/home.js', home_html)
        self.assertNotIn('js/care_finder.js', home_html)

        cf_html = self.client.get(reverse('care_finder')).content.decode('utf-8')
        self.assertIn('css/care_finder.css', cf_html)
        self.assertIn('js/care_finder_tree.js', cf_html)
        self.assertIn('js/care_finder.js', cf_html)
        self.assertNotIn('js/home.js', cf_html)


class SeedCatalogTests(TestCase):
    def test_seed_catalog_idempotent(self):
        call_command('seed_catalog')
        call_command('seed_catalog')
        self.assertEqual(Category.objects.filter(is_active=True).count(), 6)
        self.assertEqual(Product.objects.filter(is_active=True).count(), 11)
        self.assertEqual(PartnerCountry.objects.filter(is_active=True).count(), 30)
        self.assertEqual(StarterSet.objects.filter(is_active=True).count(), 3)
        self.assertEqual(QualityCertificate.objects.filter(is_active=True).count(), 6)
        self.assertEqual(PartnerCountry.objects.get(name='Україна').min_order, '2 999 грн')
        self.assertEqual(PartnerCountry.objects.get(name='Австрія').min_order, '')


@override_settings(DEBUG=True, CLOUDFLARE_TURNSTILE_SECRET_KEY='')
class SecureFormApiTests(TestCase):
    def test_consult_requires_consent(self):
        resp = self.client.post(
            reverse('api_consult_submit'),
            data=json.dumps({
                'name': 'Олена',
                'channel': 'instagram',
                'contact_value': '@olena',
                'privacy_consent': False,
            }),
            content_type='application/json',
        )
        self.assertEqual(resp.status_code, 400)
        self.assertEqual(ConsultationRequest.objects.count(), 0)

    def test_consult_rejects_honeypot(self):
        resp = self.client.post(
            reverse('api_consult_submit'),
            data=json.dumps({
                'name': 'Bot',
                'channel': 'instagram',
                'contact_value': '@bot',
                'privacy_consent': True,
                'website': 'https://spam.example',
            }),
            content_type='application/json',
        )
        self.assertEqual(resp.status_code, 400)
        self.assertEqual(ConsultationRequest.objects.count(), 0)

    def test_consult_saves_to_db(self):
        resp = self.client.post(
            reverse('api_consult_submit'),
            data=json.dumps({
                'topic': 'selection',
                'name': 'Марія',
                'channel': 'telegram',
                'contact_value': '@mariia',
                'note': 'Підбір догляду',
                'privacy_consent': True,
            }),
            content_type='application/json',
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(ConsultationRequest.objects.count(), 1)

    def test_review_saves_unpublished(self):
        resp = self.client.post(
            reverse('api_review_submit'),
            data=json.dumps({
                'author': 'Ірина',
                'series': 'LR Aloe Via',
                'rating': 5,
                'text': 'Дуже приємна консультація!',
                'consent': True,
            }),
            content_type='application/json',
        )
        self.assertEqual(resp.status_code, 200)
        rev = Review.objects.first()
        self.assertIsNotNone(rev)
        self.assertFalse(rev.is_published)


class CloudinaryFiltersTests(TestCase):
    SAMPLE_IMG = 'http://res.cloudinary.com/demo/image/upload/v1/eva_lr_shop/sample.webp'
    SAMPLE_VID = 'https://res.cloudinary.com/demo/video/upload/v1/eva_lr_shop/clip.mp4'

    def test_image_filters_and_https(self):
        self.assertEqual(
            cld(self.SAMPLE_IMG, 800),
            'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto:good,c_limit,w_800/v1/eva_lr_shop/sample.webp',
        )
        self.assertEqual(
            cld_bg(self.SAMPLE_IMG, 1600),
            'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto:eco,c_limit,w_1600/v1/eva_lr_shop/sample.webp',
        )
        self.assertEqual(
            cld_portrait(self.SAMPLE_IMG, 600),
            'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto:good,c_fill,g_face,w_600/v1/eva_lr_shop/sample.webp',
        )
        self.assertEqual(
            cld_fill(self.SAMPLE_IMG, '600x750'),
            'https://res.cloudinary.com/demo/image/upload/f_auto,q_auto:good,c_fill,g_auto,w_600,h_750/v1/eva_lr_shop/sample.webp',
        )

    def test_no_double_transform(self):
        once = cld(self.SAMPLE_IMG, 800)
        self.assertEqual(cld(once, 800), once)

    def test_srcset_and_video_filters(self):
        srcset = cld_srcset(self.SAMPLE_IMG, '400,800')
        self.assertIn('w_400/v1/eva_lr_shop/sample.webp 400w', srcset)
        self.assertIn('w_800/v1/eva_lr_shop/sample.webp 800w', srcset)
        self.assertTrue(cld_webm(self.SAMPLE_VID, 1000).endswith('.webm'))
        self.assertTrue(cld_mp4(self.SAMPLE_VID, 1000).endswith('.mp4'))
        self.assertIn('so_0,f_auto,', cld_poster(self.SAMPLE_VID, 1000))
        self.assertIn('du_8,fps_24,vc_h264,ac_none', cld_hero_mp4(self.SAMPLE_VID, 1280))


class SeoAndAnalyticsTests(TestCase):
    def test_seo_meta_canonical_og_and_json_ld(self):
        call_command('seed_catalog')
        call_command('import_products')

        home_html = self.client.get(reverse('home')).content.decode('utf-8')
        self.assertIn('<meta name="description"', home_html)
        self.assertIn('<link rel="canonical"', home_html)
        self.assertIn('property="og:image"', home_html)
        self.assertIn('res.cloudinary.com', home_html)
        self.assertIn('application/ld+json', home_html)
        self.assertIn('"@type": "Organization"', home_html)

        product_html = self.client.get(
            reverse('product_detail', kwargs={'slug': 'lr-20600'})
        ).content.decode('utf-8')
        self.assertIn('LR Aloe Via', product_html)
        self.assertIn('"@type": "Product"', product_html)
        self.assertIn('property="og:type" content="product"', product_html)

        checkout_html = self.client.get(reverse('checkout')).content.decode('utf-8')
        self.assertIn('content="noindex, follow"', checkout_html)

    @override_settings(GA4_MEASUREMENT_ID='', META_PIXEL_ID='')
    def test_analytics_omitted_when_unconfigured(self):
        html_text = self.client.get(reverse('home')).content.decode('utf-8')
        self.assertNotIn('googletagmanager.com/gtag/js', html_text)
        self.assertNotIn('connect.facebook.net/en_US/fbevents.js', html_text)

    @override_settings(GA4_MEASUREMENT_ID='G-TEST123456', META_PIXEL_ID='1234567890')
    def test_analytics_rendered_when_configured(self):
        html_text = self.client.get(reverse('home')).content.decode('utf-8')
        self.assertIn('G-TEST123456', html_text)
        self.assertIn('anonymize_ip: true', html_text)
        self.assertIn('1234567890', html_text)


class ImportProductsTests(TestCase):
    def test_import_products_idempotent_and_preserves_manual_description(self):
        from datetime import date, timedelta
        from catalog.services.catalog_data import build_catalog_payload

        call_command('seed_catalog')
        call_command('import_products')
        first_count = Product.objects.filter(is_active=True).count()
        self.assertEqual(first_count, 165)
        # Legacy group card hidden, not deleted
        legacy = Product.objects.get(slug='lr-aloe-via-special-care')
        self.assertFalse(legacy.is_active)
        self.assertFalse(Product.objects.get(slug='lr-lifetakt-beauty-elixir').is_active)
        response = self.client.get(reverse('product_detail', kwargs={'slug': legacy.slug}))
        self.assertEqual(response.status_code, 404)

        # Edit description manually on one product and re-run import_products
        prod = Product.objects.get(sku='80700')
        prod.description = 'Власний ручний опис Єви.'
        prod.description_edited_manually = True
        prod.save()

        call_command('import_products')
        self.assertEqual(Product.objects.filter(is_active=True).count(), first_count)
        prod.refresh_from_db()
        self.assertEqual(prod.description, 'Власний ручний опис Єви.')

        # Expired promo falls back to regular price in payload
        prod.promo_price = 999
        prod.promo_ends_at = date.today() - timedelta(days=1)
        prod.save()
        payload = build_catalog_payload()
        item = next(p for p in payload['products'] if p['sku'] == '80700')
        self.assertEqual(item['price'], '1 329 грн')
        self.assertIsNone(item['oldPrice'])

    def test_import_archives_perfume_and_hides_it_from_storefront(self):
        from catalog.services.catalog_data import build_catalog_payload

        skus = [str(sku) for sku in (*range(30700, 30718), *range(31010, 31014))]
        call_command('import_products')
        category = Category.objects.get(slug='perfumes')
        items = Product.objects.filter(category=category, sku__in=skus)
        self.assertEqual(items.count(), 22)
        self.assertEqual(items.filter(is_active=False).count(), 22)
        Category.objects.filter(pk=category.pk).update(is_active=True)
        items.update(is_active=True)
        call_command('import_products')

        self.assertEqual(items.filter(is_active=False).count(), 22)
        self.assertFalse(Category.objects.get(pk=category.pk).is_active)
        self.assertTrue(Product.objects.get(sku='20630').is_active)
        data = build_catalog_payload()
        self.assertEqual(len(data['products']), 165)
        self.assertNotIn('perfumes', {category['id'] for category in data['categories']})
        for sku in skus:
            self.assertEqual(self.client.get(reverse('product_detail', args=[f'lr-{sku}'])).status_code, 404)
        self.assertNotContains(self.client.get('/sitemap.xml'), '/product/lr-30706/')
        quote = self.client.post(reverse('api_cart_quote'), {
            'items': [{'productId': 'lr-30706', 'qty': 1}],
        }, content_type='application/json')
        self.assertEqual(quote.json()['unavailable'], ['lr-30706'])

    def test_gold_bundle_promotion_ends_after_december_31(self):
        from datetime import date
        from unittest.mock import patch

        from catalog.services.catalog_data import build_catalog_payload

        call_command('import_products')
        for day, price, old_price, gift, badge, ends_at in (
            (date(2026, 12, 31), '3 595 грн', '4 015 грн', 'Mind Master Extreme', 'Акція', '31.12.2026'),
            (date(2027, 1, 1), '4 015 грн', None, '', '', ''),
        ):
            with self.subTest(day=day), patch('catalog.services.catalog_data.timezone.localdate', return_value=day):
                product = next(p for p in build_catalog_payload()['products'] if p['sku'] == '80945')
                self.assertEqual(product['price'], price)
                self.assertEqual(product['oldPrice'], old_price)
                self.assertEqual(product['promoGift'], gift)
                self.assertEqual(product['badge'], badge)
                self.assertEqual(product['promoEndsAt'], ends_at)
                self.assertEqual(product['hasPromo'], bool(badge))
                self.assertNotIn(product['shortDesc'], product['description'])
                self.assertNotIn('Mind Master Extreme', product['description'])
                self.assertTrue(product['warnings'])

    def test_import_publishes_only_verified_cards(self):
        skus = ('20601', '20670', '20679', '20689')
        call_command('import_products')
        flagged = Product.objects.filter(sku__in=skus)
        self.assertEqual(flagged.count(), len(skus))
        flagged.update(is_active=True, needs_review=False)

        call_command('import_products')

        self.assertEqual(flagged.filter(is_active=False, needs_review=True).count(), len(skus))
        verified = Product.objects.filter(
            sku__in=('80950', '28317', '28319'), is_active=True, needs_review=False,
        )
        self.assertEqual(verified.count(), 3)
        red = verified.get(sku='80950')
        self.assertTrue(red.ingredients.startswith('сік червоного винограду'))
        self.assertIn('80 мл', red.daily_dose)
        self.assertIn('у недоступному для дітей місці', red.warnings)
        day_cream = verified.get(sku='28317')
        self.assertIn('екстракт кісточок обліпихи', day_cream.ingredients)
        self.assertIn('щоранку', day_cream.usage)
        eye_cream = verified.get(sku='28319')
        self.assertIn('екстракт квітів жасмину самбак', eye_cream.ingredients)
        self.assertIn('діамантовий порошок', eye_cream.ingredients)
        self.assertNotIn('олія насіння фісташки', eye_cream.ingredients)


@override_settings(TURNSTILE_SECRET_KEY='', TELEGRAM_BOT_TOKEN='', TELEGRAM_MANAGER_CHAT_ID='')
class CartPricingTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        call_command('import_products')
        category = Product.objects.get(sku='80945').category
        Product.objects.create(slug='unpriced', name='Товар без ціни', category=category)

    def quote(self, *items):
        return self.client.post(
            reverse('api_cart_quote'), {'items': list(items)}, content_type='application/json',
        ).json()['quote']

    def test_quantities_removal_and_promotion_expiry_for_same_cart(self):
        from datetime import datetime, timezone
        from unittest.mock import patch

        items = [{'productId': 'lr-80945', 'qty': 1}]
        with patch('catalog.services.pricing.timezone.now', return_value=datetime(2026, 12, 31, 20, tzinfo=timezone.utc)):
            quote = self.quote(*items)
            self.assertEqual((quote['total'], quote['savings'], quote['units']), ('3 595 грн', '420 грн', 1))
            self.assertEqual(quote['items'][0]['oldPrice'], '4 015 грн')
            self.assertEqual(quote['items'][0]['promoGift'], 'Mind Master Extreme')
            items[0]['qty'] = 2
            quote = self.quote(*items)
            self.assertEqual((quote['total'], quote['savings'], quote['units']), ('7 190 грн', '840 грн', 2))
            self.assertEqual(self.quote()['total'], '0 грн')

        with patch('catalog.services.pricing.timezone.now', return_value=datetime(2027, 1, 1, tzinfo=timezone.utc)):
            quote = self.quote(*items)
            self.assertEqual((quote['total'], quote['savings'], quote['units']), ('8 030 грн', '', 2))
            self.assertIsNone(quote['items'][0]['oldPrice'])
            self.assertEqual(quote['items'][0]['promoGift'], '')
            self.assertEqual(quote['items'][0]['promoEndsAt'], '')

    def test_checkout_reprices_server_side_and_saves_telegram_summary(self):
        from datetime import datetime, timezone
        from unittest.mock import patch

        items = [
            {'productId': 'lr-80945', 'qty': 2, 'price': '1 грн', 'promoGift': 'Непідтверджений подарунок'},
            {'productId': 'unpriced', 'qty': 3},
        ]
        with (
            patch('catalog.services.pricing.timezone.now', return_value=datetime(2026, 12, 31, 20, tzinfo=timezone.utc)),
            patch('catalog.views.is_rate_limited', return_value=False),
            patch('catalog.views.verify_turnstile', return_value=(True, '')),
            patch('catalog.views.send_manager_notification') as notify,
        ):
            expected = self.quote(*items)
            response = self.client.post(reverse('api_consult_submit'), {
                'topic': 'order', 'items': items, 'total': '1 грн',
                'name': 'Тест', 'channel': 'telegram', 'contact_value': 'test',
                'privacy_consent': True,
            }, content_type='application/json')
        self.assertEqual(response.status_code, 200)
        self.assertEqual(expected['units'], 5)
        self.assertEqual(expected['total'], '7 190 грн')
        self.assertTrue(expected['incomplete'])
        self.assertIsNone(expected['items'][1]['price'])
        self.assertEqual(response.json()['quote'], expected)
        self.assertEqual(ConsultationRequest.objects.get(pk=response.json()['id']).order_quote, expected)
        message = notify.call_args.args[0]
        for value in ('7 190 грн', '3 595 грн', '4 015 грн', '840 грн', 'Mind Master Extreme', 'Неповна сума', 'Уточнюється'):
            self.assertIn(value, message)
        self.assertNotIn('Непідтверджений подарунок', message)

    def test_cart_rejects_invalid_quantities_and_unpublished_products(self):
        for item in (
            {'productId': 'lr-80945', 'qty': -1},
            {'productId': 'lr-80945', 'qty': True},
            {'productId': 'lr-20601', 'qty': 1},
        ):
            with self.subTest(item=item):
                response = self.client.post(
                    reverse('api_cart_quote'), {'items': [item]}, content_type='application/json',
                )
                self.assertEqual(response.status_code, 400)
