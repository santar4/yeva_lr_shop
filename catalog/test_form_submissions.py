from unittest.mock import Mock, patch
from uuid import uuid4

from django.test import Client, TestCase, override_settings
from django.urls import reverse

from .models import Category, ConsultationRequest, Product, Review
from .services.telegram import send_manager_notification


@override_settings(CACHES={'default': {'BACKEND': 'django.core.cache.backends.locmem.LocMemCache'}})
class FormSubmissionTests(TestCase):
    consult = {'name': 'Тест', 'channel': 'telegram', 'contact_value': '@test', 'privacy_consent': True}
    review = {'author': 'Тест', 'series': 'Товар', 'rating': 4, 'text': 'Текст', 'consent': True}

    def test_consultation_retry_reuses_receipt_and_notifies_once(self):
        with (
            patch('catalog.views.verify_turnstile', return_value=(True, '')) as captcha,
            patch('catalog.views.is_rate_limited', return_value=False) as throttle,
            patch('catalog.views.send_manager_notification', return_value=True) as notify,
        ):
            api = reverse('api_consult_submit')
            options = {'content_type': 'application/json', 'HTTP_IDEMPOTENCY_KEY': str(uuid4())}
            first = self.client.post(api, {**self.consult, 'note': 'Засіб & упаковка'}, **options)
            retry = self.client.post(api, {
                **self.consult, 'note': 'Засіб & упаковка', 'cf_turnstile_response': 'another-token',
            }, **options)
            conflict = self.client.post(api, {**self.consult, 'note': 'Нове питання'}, **options)
        self.assertEqual(first.status_code, 200)
        self.assertEqual(retry.json(), first.json())
        self.assertEqual(conflict.status_code, 409)
        receipt = ConsultationRequest.objects.get()
        self.assertEqual(receipt.notification_status, 'sent')
        self.assertEqual(throttle.call_count, 1)
        self.assertEqual(captcha.call_count, 1)
        notify.assert_called_once()
        self.assertIn('Засіб &amp; упаковка', notify.call_args.args[0])

    def test_order_retry_keeps_saved_price_and_failed_notification_status(self):
        category = Category.objects.create(name='Тестова категорія', slug='test-category')
        product = Product.objects.create(name='Тестовий товар', slug='test-product', price=100, category=category)
        order = {
            **self.consult, 'topic': 'order', 'items': [{'productId': product.slug, 'qty': 2}],
            'delivery': {'type': 'address', 'city': 'Місто', 'branch': 'Адреса'},
        }
        with (
            patch('catalog.views.verify_turnstile', return_value=(True, '')),
            patch('catalog.views.is_rate_limited', return_value=False),
            patch('catalog.views.send_manager_notification', return_value=False) as notify,
        ):
            api = reverse('api_consult_submit')
            options = {'content_type': 'application/json', 'HTTP_IDEMPOTENCY_KEY': str(uuid4())}
            first = self.client.post(api, order, **options)
            Product.objects.filter(pk=product.pk).update(price=200)
            retry = self.client.post(api, order, **options)
        self.assertEqual(first.status_code, 200)
        self.assertEqual(retry.json(), first.json())
        self.assertEqual(first.json()['quote']['total'], '200 грн')
        self.assertEqual(ConsultationRequest.objects.get().notification_status, 'failed')
        notify.assert_called_once()

    def test_review_retry_stays_unpublished_and_notifies_once(self):
        with (
            patch('catalog.views.verify_turnstile', return_value=(True, '')),
            patch('catalog.views.is_rate_limited', return_value=False),
            patch('catalog.views.send_manager_notification', return_value=True) as notify,
        ):
            api = reverse('api_review_submit')
            options = {'content_type': 'application/json', 'HTTP_IDEMPOTENCY_KEY': str(uuid4())}
            first = self.client.post(api, self.review, **options)
            retry = self.client.post(api, self.review, **options)
        self.assertEqual(first.status_code, 200)
        self.assertEqual(retry.json(), first.json())
        self.assertFalse(Review.objects.get().is_published)
        notify.assert_called_once()

    def test_forms_reject_non_boolean_consent_invalid_strings_and_missing_csrf(self):
        with patch('catalog.views.send_manager_notification') as notify:
            endpoints = (
                ('api_consult_submit', {**self.consult, 'privacy_consent': 'false'}),
                ('api_consult_submit', {**self.consult, 'name': None}),
                ('api_review_submit', {**self.review, 'consent': 1}),
            )
            for name, invalid in endpoints:
                with self.subTest(name=name, invalid=invalid):
                    response = self.client.post(reverse(name), invalid, content_type='application/json')
                    self.assertEqual(response.status_code, 400)
            api = reverse('api_consult_submit')
            response = Client(enforce_csrf_checks=True).post(api, self.consult, content_type='application/json')
            self.assertEqual(response.status_code, 403)
            notify.assert_not_called()
        self.assertFalse(ConsultationRequest.objects.exists())
        self.assertFalse(Review.objects.exists())

    @override_settings(TELEGRAM_BOT_TOKEN='test-placeholder', TELEGRAM_MANAGER_CHAT_ID='test-manager')
    def test_telegram_requires_successful_api_result(self):
        with patch('catalog.services.telegram.requests.post') as post:
            post.return_value = Mock(ok=True, status_code=200)
            post.return_value.json.return_value = {'ok': False}
            self.assertFalse(send_manager_notification('Тест'))
            post.return_value.json.return_value = {'ok': True}
            self.assertTrue(send_manager_notification('Тест'))
        self.assertEqual(post.call_args.kwargs['json']['chat_id'], 'test-manager')
        self.assertEqual(post.call_args.kwargs['json']['parse_mode'], 'HTML')
