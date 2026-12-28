from django.test import Client, TestCase, override_settings
from django.urls import reverse


class LegalPagesTests(TestCase):
    def test_footer_links_to_server_rendered_legal_pages(self):
        pages = {
            'legal_seller': 'Інформація про продавця',
            'legal_delivery': 'Доставка й оплата',
            'legal_returns': 'Повернення та обмін',
            'legal_privacy': 'Політика конфіденційності',
            'legal_terms': 'Умови користування та продажу',
        }
        home = self.client.get(reverse('home'))
        for name, title in pages.items():
            with self.subTest(name=name):
                url = reverse(name)
                self.assertContains(home, f'href="{url}"')
                response = self.client.get(url)
                self.assertContains(response, f'<title>{title} – Єва Таран</title>')
                self.assertContains(response, f'<meta property="og:title" content="{title} – Єва Таран" />', html=True)
                self.assertRegex(response.content.decode(), rf'<h1[^>]*>{title}</h1>')

    @override_settings(SELLER={
        'name': 'Тестовий продавець',
        'registration': 'Тестовий номер реєстрації',
        'address': 'Тестова адреса',
        'email': 'shop@example.invalid',
        'phone': '',
    })
    def test_seller_page_publishes_configured_public_details(self):
        response = self.client.get(reverse('legal_seller'))
        self.assertContains(response, 'Тестовий продавець')
        self.assertContains(response, 'Тестовий номер реєстрації')
        self.assertContains(response, 'Тестова адреса')
        self.assertContains(response, 'href="mailto:shop@example.invalid"')

    def test_privacy_explains_data_used_for_notification_and_shipping(self):
        response = self.client.get(reverse('legal_privacy'))
        self.assertContains(response, 'Telegram')
        self.assertContains(response, 'учасникам його оформлення й доставки')


@override_settings(GA4_MEASUREMENT_ID='G-TEST123', META_PIXEL_ID='12345')
class AnalyticsConsentTests(TestCase):
    google_script = 'www.googletagmanager.com/gtag/js'
    meta_script = 'connect.facebook.net/en_US/fbevents.js'

    def test_analytics_requires_opt_in_and_stops_after_withdrawal(self):
        home = reverse('home')
        privacy = reverse('legal_privacy')
        preference = reverse('analytics_preference')
        response = self.client.get(home)
        self.assertNotContains(response, self.google_script)
        self.assertNotContains(response, self.meta_script)
        self.assertContains(self.client.get(privacy), 'Дозволити аналітику')
        self.assertEqual(self.client.get(preference).status_code, 405)

        self.assertRedirects(self.client.post(preference, {'analytics': 'allow'}), privacy)
        response = self.client.get(home)
        self.assertContains(response, self.google_script)
        self.assertContains(response, self.meta_script)
        self.assertIn('Cookie', response['Vary'])
        self.assertContains(self.client.get(privacy), 'Відкликати згоду на аналітику')
        for url in (privacy, reverse('checkout'), reverse('catalog') + '?q=запит'):
            with self.subTest(url=url):
                response = self.client.get(url)
                self.assertNotContains(response, self.google_script)
                self.assertNotContains(response, self.meta_script)

        self.assertRedirects(self.client.post(preference, {'analytics': 'withdraw'}), privacy)
        response = self.client.get(home)
        self.assertNotContains(response, self.google_script)
        self.assertNotContains(response, self.meta_script)

    def test_analytics_consent_requires_csrf(self):
        response = Client(enforce_csrf_checks=True).post(
            reverse('analytics_preference'), {'analytics': 'allow'},
        )
        self.assertEqual(response.status_code, 403)
