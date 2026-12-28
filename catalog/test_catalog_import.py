import csv
from pathlib import Path
from tempfile import TemporaryDirectory

from django.core.management import CommandError, call_command
from django.test import TestCase

from catalog.models import Product


class CatalogImportValidationTests(TestCase):
    def test_bad_source_rows_do_not_partially_update_catalog(self):
        valid = {
            'sku': 'abc-1',
            'name': 'Перевірена картка',
            'category_slug': 'aloe-via',
            'price': '300',
        }
        for invalid, error in (
            ({'sku': 'ABC-1'}, 'дублікат артикулу'),
            ({'category_slug': 'typo'}, 'невідома категорія'),
            ({'price': 'NaN'}, 'ціна має бути додатною'),
            ({'price': '300.001'}, 'два десяткові знаки'),
            ({'promo_price': '250', 'promo_ends_at': '2030-03-99'}, 'дата завершення акції'),
            ({'promo_price': '250'}, 'потрібна вища звичайна ціна та дата'),
            ({'promo_price': '300', 'promo_ends_at': '2030-03-20'}, 'потрібна вища звичайна ціна'),
            ({'is_active': 'typo'}, 'логічне поле'),
        ):
            with self.subTest(invalid=invalid), TemporaryDirectory() as directory:
                path = Path(directory) / 'products.csv'
                second = {**valid, 'sku': 'abc-2', **invalid}
                with path.open('w', newline='', encoding='utf-8') as stream:
                    writer = csv.DictWriter(stream, fieldnames=second.keys())
                    writer.writeheader()
                    writer.writerows([valid, second])

                with self.assertRaisesRegex(CommandError, error):
                    call_command('import_products', file=str(path))

                self.assertFalse(Product.objects.filter(sku='abc-1').exists())
