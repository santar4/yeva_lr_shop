from concurrent.futures import ThreadPoolExecutor
from unittest.mock import patch

from django.core.cache import cache
from django.test import RequestFactory, SimpleTestCase, override_settings

from .services.security import get_client_ip, is_rate_limited, verify_turnstile


@override_settings(CACHES={'default': {'BACKEND': 'django.core.cache.backends.locmem.LocMemCache'}})
class RequestSecurityTests(SimpleTestCase):
    def setUp(self):
        cache.clear()
        self.addCleanup(cache.clear)
        self.factory = RequestFactory()

    @override_settings(TRUSTED_PROXY_COUNT=0)
    def test_direct_clients_cannot_override_their_ip(self):
        request = self.factory.get(
            '/', REMOTE_ADDR='192.0.2.2', HTTP_CF_CONNECTING_IP='192.0.2.3',
            HTTP_X_FORWARDED_FOR='192.0.2.4',
        )
        self.assertEqual(get_client_ip(request), '192.0.2.2')

    @override_settings(TRUSTED_PROXY_COUNT=2)
    def test_proxy_address_uses_exact_trusted_hop(self):
        request = self.factory.get(
            '/', REMOTE_ADDR='192.0.2.2', HTTP_CF_CONNECTING_IP='192.0.2.3',
            HTTP_X_FORWARDED_FOR='192.0.2.4, 2001:db8::5, 192.0.2.6',
        )
        self.assertEqual(get_client_ip(request), '2001:db8::5')
        request.META['HTTP_X_FORWARDED_FOR'] = 'malformed, 192.0.2.6'
        self.assertEqual(get_client_ip(request), '192.0.2.2')
        request.META['HTTP_X_FORWARDED_FOR'] = '192.0.2.6'
        self.assertEqual(get_client_ip(request), '192.0.2.2')

    def test_concurrent_attempts_cannot_overfill_a_rate_window(self):
        request = self.factory.get('/', REMOTE_ADDR='192.0.2.2')

        def attempt(_):
            return is_rate_limited(request, 'test-form', limit=4, window_seconds=60)

        with patch('catalog.services.security.time', return_value=120), ThreadPoolExecutor() as pool:
            self.assertEqual(list(pool.map(attempt, range(12))).count(False), 4)
        with patch('catalog.services.security.time', return_value=180):
            self.assertFalse(attempt(None))

    @override_settings(DEBUG=False, CLOUDFLARE_TURNSTILE_SECRET_KEY='')
    def test_production_turnstile_fails_closed_without_configuration(self):
        self.assertFalse(verify_turnstile('unverified-token')[0])
