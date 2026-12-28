from dataclasses import dataclass
from datetime import datetime, time, timedelta
from decimal import Decimal

from django.utils import timezone

from catalog.models import Product


def format_price(value):
    if value is None:
        return None
    places = 0 if value == value.to_integral_value() else 2
    return f'{value:,.{places}f}'.replace(',', ' ').replace('.', ',') + ' грн'


@dataclass(frozen=True)
class ProductPrice:
    current: Decimal | None
    previous: Decimal | None
    promo_active: bool
    promo_ends: str
    gift: str

    def display(self):
        return {
            'price': format_price(self.current),
            'oldPrice': format_price(self.previous),
            'promoEndsAt': self.promo_ends,
            'promoGift': self.gift,
        }


def product_price(product, today):
    active = product.promo_price is not None and (
        product.promo_ends_at is None or product.promo_ends_at >= today
    )
    if not active:
        return ProductPrice(product.price, None, False, '', '')

    previous = product.price
    if previous is not None and previous <= product.promo_price:
        previous = None
    ends = product.promo_ends_at
    return ProductPrice(
        product.promo_price, previous, True,
        ends.strftime('%d.%m.%Y') if ends else '',
        product.promo_gift if ends else '',
    )


class UnavailableCartProducts(ValueError):
    def __init__(self, slugs):
        self.slugs = list(slugs)
        super().__init__('Один або кілька товарів більше недоступні.')


def _clean_selected_options(raw):
    if raw is None:
        return ()
    if not isinstance(raw, list) or len(raw) > 10:
        raise ValueError('Некоректний вибір варіантів набору.')
    cleaned = []
    for entry in raw:
        if not isinstance(entry, str):
            raise ValueError('Некоректний варіант набору.')
        text = entry.strip()
        if not text or len(text) > 160 or '\x00' in text:
            raise ValueError('Некоректний варіант набору.')
        cleaned.append(text)
    return tuple(cleaned)


def price_cart(items):
    if not isinstance(items, list) or len(items) > 100:
        raise ValueError('Некоректний список товарів.')

    quantities = {}
    slug_totals = {}
    for item in items:
        if not isinstance(item, dict):
            raise ValueError('Некоректний товар у кошику.')
        slug, qty = item.get('productId'), item.get('qty')
        if not isinstance(slug, str) or not slug or len(slug) > 50 or type(qty) is not int or qty < 1:
            raise ValueError('Некоректний товар або кількість у кошику.')
        selected_options = _clean_selected_options(item.get('selectedOptions'))
        key = (slug, selected_options)
        quantities[key] = quantities.get(key, 0) + qty
        slug_totals[slug] = slug_totals.get(slug, 0) + qty
        if slug_totals[slug] > 999:
            raise ValueError('Кількість одного товару має бути не більшою за 999 шт.')

    products = {p.slug: p for p in Product.objects.filter(
        slug__in=slug_totals, is_active=True, category__is_active=True,
    )}
    if len(products) != len(slug_totals):
        raise UnavailableCartProducts(slug_totals.keys() - products.keys())

    now = timezone.localtime()
    tomorrow = datetime.combine(now.date() + timedelta(days=1), time.min, tzinfo=now.tzinfo)
    total = savings = Decimal('0')
    incomplete = False
    lines = []
    for (slug, selected_options), qty in quantities.items():
        product = products[slug]
        price = product_price(product, now.date())
        subtotal = price.current * qty if price.current is not None else None
        if subtotal is None:
            incomplete = True
        else:
            total += subtotal
            if price.previous is not None:
                savings += (price.previous - price.current) * qty
        line_data = {
            'productId': slug, 'sku': product.sku, 'name': product.name, 'qty': qty,
            'subtotal': format_price(subtotal), **price.display(),
        }
        if selected_options:
            line_data['selectedOptions'] = list(selected_options)
        lines.append(line_data)

    return {
        'items': lines, 'units': sum(quantities.values()),
        'total': format_price(total), 'savings': format_price(savings) if savings else '',
        'incomplete': incomplete,
        'refreshInMs': round((tomorrow.timestamp() - now.timestamp()) * 1000),
    }


def order_summary(quote):
    lines = [f'Кількість товарів: {quote["units"]} шт.']
    for item in quote['items']:
        line = f'{item["name"]} × {item["qty"]} шт. · {item["price"] or "Уточнюється"} за шт.'
        if item['oldPrice']:
            line += f' (стара ціна: {item["oldPrice"]})'
        if item['subtotal']:
            line += f' · {item["subtotal"]}'
        lines.append(line)
        if item.get('selectedOptions'):
            lines.append('Вибір: ' + '; '.join(item['selectedOptions']))
        if item['promoGift']:
            lines.append(f'Подарунок: {item["promoGift"]} · {item["qty"]} шт.')
    label = 'Неповна сума' if quote['incomplete'] else 'Загальна сума'
    lines.append(f'{label}: {quote["total"]}')
    if quote['incomplete']:
        lines.append('Сума враховує лише товари з відомою ціною.')
    if quote['savings']:
        lines.append(f'Ви економите {quote["savings"]}')
    return '\n'.join(lines)
