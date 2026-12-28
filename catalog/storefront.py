import unicodedata
from collections import Counter

from django.core.paginator import Paginator

CATALOG_PAGE_SIZE = 24
FEATURED_SKUS = ('20905', '80750', '80102', '80940', '80338', '81140', '28100', '81240')


def build_storefront_context(request, payload):
    products = payload['products']
    categories = payload['categories']
    route = request.resolver_match
    view_name = route.url_name if route else ''
    counts = Counter(product['category'] for product in products)

    if view_name == 'home':
        by_sku = {product['sku']: product for product in products}
        featured = [by_sku[sku] for sku in FEATURED_SKUS if sku in by_sku]
        featured_ids = {product['id'] for product in featured}
        return {
            'featured_products': (featured + [p for p in products if p['id'] not in featured_ids])[:8],
            'store_categories': categories,
            }

    if view_name == 'product_detail':
        slug = route.kwargs['slug']
        product = next((product for product in products if product['id'] == slug), None)
        if product:
            related = [p for p in products if p['category'] == product['category'] and p['id'] != slug]
            return {'store_product': product, 'related_products': related[:4]}

    if view_name == 'catalog':
        return _catalog_context(request, products, categories, counts)

    return {}


def _catalog_context(request, products, categories, counts):
    category = request.GET.get('category', 'all')
    promo_count = sum(p['hasPromo'] for p in products)
    options = [{'id': 'all', 'name': 'Увесь каталог', 'count': len(products)}]
    if promo_count:
        options.append({'id': 'promo', 'name': 'Акційні товари', 'count': promo_count})
    options.extend({**c, 'count': counts[c['id']]} for c in categories)
    selected = next((option for option in options if option['id'] == category), options[0])
    category = selected['id']
    campaign = request.GET.get('campaign', '') if category == 'promo' else ''
    campaigns = {key for product in products for key in product['promoCampaigns']}
    if campaign not in campaigns:
        campaign = ''
    search = request.GET.get('q', '').strip()[:150]
    purpose = request.GET.get('purpose', 'all')
    sort = request.GET.get('sort', 'popular')
    purposes = sorted({p['purpose'] for p in products})

    def matches(product):
        if category == 'promo' and not product['hasPromo']:
            return False
        if category == 'promo' and campaign and campaign not in product['promoCampaigns']:
            return False
        if category not in ('all', 'promo') and product['category'] != category:
            return False
        if purpose != 'all' and purpose != product['purpose']:
            return False
        fields = (product['name'], product['series'], product['shortDesc'], product['sku'])
        return not search or any(search.lower() in (value or '').lower() for value in fields)

    filtered = [p for p in products if matches(p)]
    if sort == 'name-asc':
        alphabet = {letter: index for index, letter in enumerate('абвгґдеєжзиіїйклмнопрстуфхцчшщьюя')}

        def name_order(product):
            return tuple(alphabet.get(letter, len(alphabet) + ord(letter))
                         for letter in unicodedata.normalize('NFC', product['name'].lower()))

        filtered.sort(key=name_order)
    elif sort == 'new':
        filtered.sort(key=lambda product: product['badge'] != 'Новинка')

    paginator = Paginator(filtered, CATALOG_PAGE_SIZE)
    page = paginator.get_page(request.GET.get('page', 1))
    query = request.GET.copy()
    query.pop('page', None)
    return {
        'catalog_options': options,
        'catalog_selection': selected,
        'catalog_q': search,
        'catalog_purpose': purpose,
        'catalog_purposes': purposes,
        'catalog_sort': sort,
        'catalog_page': page,
        'catalog_query': query.urlencode(),
    }
