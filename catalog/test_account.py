from unittest.mock import patch

from django.contrib.auth import get_user_model
from django.test import Client, TestCase, override_settings
from django.urls import reverse

from .models import Category, ConsultationRequest, CustomerAddress, CustomerProfile, Product


@override_settings(CACHES={'default': {'BACKEND': 'django.core.cache.backends.locmem.LocMemCache'}})
class CustomerAccountTests(TestCase):
    @classmethod
    def setUpTestData(cls):
        user_model = get_user_model()
        cls.customer = user_model.objects.create_user('test-customer', password='audit-example-pass')
        cls.other = user_model.objects.create_user('test-other')
        cls.category = Category.objects.create(name='Тестова категорія', slug='test-category')
        cls.product = Product.objects.create(
            name='Тестовий товар', slug='test-item', price=100, category=cls.category,
        )
        cls.other_address = CustomerAddress.objects.create(user=cls.other, city='Інше місто', branch='Чужа адреса')
        ConsultationRequest.objects.create(
            customer=cls.other, name='Інша особа', topic='order',
            order_quote={'items': [{'name': 'Чужий товар', 'qty': 1}]},
        )
        ConsultationRequest.objects.create(
            name='Гість', topic='order', order_quote={'items': [{'name': 'Товар гостя', 'qty': 1}]},
        )

    def test_login_profile_and_logout_with_csrf(self):
        client = Client(enforce_csrf_checks=True)
        account = reverse('account')
        self.assertContains(client.get(account), '<h2 class="font-display text-2xl text-charcoal">Вхід</h2>')
        credentials = {'username': 'test-customer', 'password': 'audit-example-pass'}
        self.assertEqual(client.post(account, credentials).status_code, 403)
        self.assertRedirects(client.post(account, credentials, HTTP_X_CSRFTOKEN=client.cookies['csrftoken'].value),
                             account + '?tab=profile')
        headers = {'HTTP_X_CSRFTOKEN': client.cookies['csrftoken'].value}
        response = client.post(account, {
            'first_name': 'Тест', 'last_name': 'Покупець', 'email': 'test@example.com', 'contact': '@test',
            'user_id': self.other.pk,
        }, **headers)
        self.assertRedirects(response, account)
        self.customer.refresh_from_db()
        self.assertEqual(self.customer.email, 'test@example.com')
        self.assertEqual(CustomerProfile.objects.get(user=self.customer).contact, '@test')
        self.assertFalse(CustomerProfile.objects.filter(user=self.other).exists())
        self.assertIn('no-store', client.get(account).headers['Cache-Control'])
        logout = reverse('account_logout')
        self.assertEqual(client.get(logout).status_code, 405)
        self.assertEqual(client.post(logout).status_code, 403)
        self.assertRedirects(client.post(logout, **headers), account)
        self.assertNotContains(client.get(account), 'test@example.com')

    def test_order_history_shows_only_authenticated_users_orders(self):
        self.client.force_login(self.customer)
        with (
            patch('catalog.views.verify_turnstile', return_value=(True, '')),
            patch('catalog.views.send_manager_notification'),
        ):
            response = self.client.post(reverse('api_consult_submit'), {
                'topic': 'order', 'items': [{'productId': self.product.slug, 'qty': 1}],
                'delivery': {'type': 'address', 'city': 'Київ', 'branch': 'Тестова адреса'},
                'name': 'Тест', 'channel': 'telegram', 'contact_value': '@test',
                'privacy_consent': True, 'customer_id': self.other.pk,
            }, content_type='application/json')
        self.assertEqual(response.status_code, 200)
        order = ConsultationRequest.objects.get(pk=response.json()['id'])
        self.assertEqual(order.customer, self.customer)
        response = self.client.get(reverse('account'), {'tab': 'orders', 'customer': self.other.pk})
        self.assertContains(response, f'Замовлення №{order.pk}')
        self.assertContains(response, 'Тестова адреса')
        self.assertNotContains(response, 'Чужий товар')
        self.assertNotContains(response, 'Товар гостя')
        self.client.logout()
        response = self.client.get(reverse('account'), {'tab': 'orders'})
        self.assertContains(response, 'Ім’я користувача')
        self.assertNotContains(response, 'Тестова адреса')

    def test_saved_addresses_and_checkout_prefill_are_private(self):
        self.client.force_login(self.customer)
        page = reverse('account') + '?tab=addresses'
        self.assertEqual(self.client.post(page, {'delete': str(self.other_address.pk)}).status_code, 404)
        self.assertTrue(CustomerAddress.objects.filter(pk=self.other_address.pk).exists())
        self.assertRedirects(self.client.post(page, {'city': 'Київ', 'branch': 'Своя адреса'}), page)
        self.assertContains(self.client.get(page), 'Своя адреса')
        self.assertNotContains(self.client.get(page), 'Чужа адреса')
        checkout = self.client.get(reverse('checkout'))
        self.assertEqual(checkout.context['checkout_customer']['addresses'], [{'city': 'Київ', 'branch': 'Своя адреса'}])
        self.assertIn('no-store', checkout.headers['Cache-Control'])
