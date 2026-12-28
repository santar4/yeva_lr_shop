from django.test import TestCase, override_settings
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
