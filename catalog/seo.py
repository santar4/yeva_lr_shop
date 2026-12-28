import json

from django.http import HttpResponse

from .templatetags.cloudinary_extras import cld

DEFAULT_OG_IMAGE = cld(
    'https://res.cloudinary.com/delonpzna/image/upload/v1797703798/eva_lr_shop/backgrounds/hero-botanical-aloe.webp',
    1200,
)

PAGE_SEO = {
    'home': {
        'title': 'Єва - Незалежна партнерка LR Health & Beauty в Україні',
        'description': (
            'Персональний підбір продукції LR Health & Beauty в Україні: '
            'LR Aloe Via, Zeitgard, Lifetakt та Figuactiv. Особисті консультації Єви.'
        ),
        'robots': 'index, follow',
    },
    'catalog': {
        'title': 'Каталог продукції LR Health & Beauty - Єва',
        'description': (
            'Каталог лінійок LR Health & Beauty: догляд із алое вера LR Aloe Via, '
            'антивіковий догляд Zeitgard, комплекси Lifetakt та програма Figuactiv.'
        ),
        'robots': 'index, follow',
    },
    'care-finder': {
        'title': 'Підбір продукції LR за 4 кроки - Єва',
        'description': (
            'Інтерактивний 4-кроковий підбір засобів догляду за шкірою та раціону LR Health & Beauty '
            'з подальшою особистою консультацією Єви.'
        ),
        'robots': 'index, follow',
    },
    'about': {
        'title': 'Про мене - Єва, незалежна партнерка LR в Україні',
        'description': (
            'Познайомтеся з Євою - незалежною партнеркою LR Health & Beauty в Україні. '
            'Підхід до особистого підбору засобів та супроводу замовлень.'
        ),
        'robots': 'index, follow',
    },
    'partnership': {
        'title': 'Партнерство з LR Health & Beauty - Консультація Єви',
        'description': (
            'Дізнайтеся про партнерську модель LR Health & Beauty в Україні на особистій '
            'консультації з Євою - без тиску та автоматичної реєстрації.'
        ),
        'robots': 'index, follow',
    },
    'checkout': {
        'title': 'Оформлення замовлення - Єва',
        'description': 'Оформлення запиту на замовлення продукції LR Health & Beauty з особистим супроводом Єви.',
        'robots': 'noindex, follow',
    },
    'account': {
        'title': 'Особистий кабінет - Єва',
        'description': 'Особистий кабінет та список обраних позицій LR Health & Beauty.',
        'robots': 'noindex, follow',
    },
    'design-system': {
        'title': 'Дизайн-система - Єва',
        'description': 'Палітра та компоненти інтерфейсу сайту.',
        'robots': 'noindex, follow',
    },
}


def robots_txt(request):
    lines = [
        'User-agent: *',
        'Disallow: /admin/',
        'Disallow: /checkout/',
        'Disallow: /account/',
        'Disallow: /design-system/',
        f'Sitemap: {request.build_absolute_uri("/sitemap.xml")}',
    ]
    return HttpResponse('\n'.join(lines), content_type='text/plain')


def _product_og_image(product):
    if not product:
        return DEFAULT_OG_IMAGE
    if product.image:
        try:
            return cld(str(product.image.url), 1200)
        except Exception:
            pass
    return DEFAULT_OG_IMAGE


def build_seo_context(request, initial_page, product=None):
    canonical_url = request.build_absolute_uri(request.path)
    site_root = request.build_absolute_uri('/')

    meta = PAGE_SEO.get(initial_page, PAGE_SEO['home'])
    title = meta['title']
    description = meta['description']
    robots = meta['robots']
    og_type = 'website'
    og_image = DEFAULT_OG_IMAGE

    graph = [
        {
            '@type': 'Person',
            '@id': f'{site_root}#owner',
            'name': 'Єва Віталіївна Таран',
            'jobTitle': 'Незалежна партнерка LR Health & Beauty в Україні',
            'url': site_root,
        },
        {
            '@type': 'Organization',
            '@id': f'{site_root}#organization',
            'name': 'Єва Таран - LR Health & Beauty Україна',
            'url': site_root,
            'logo': DEFAULT_OG_IMAGE,
            'founder': {'@id': f'{site_root}#owner'},
        },
    ]

    if initial_page == 'product' and product is not None:
        title = f'{product.name} - LR Health & Beauty | Єва'
        description = (product.short_description or product.description or meta['description'])[:160]
        og_type = 'product'
        og_image = _product_og_image(product)
        robots = 'index, follow' if product.is_active else 'noindex, follow'

        product_ld = {
            '@type': 'Product',
            'name': product.name,
            'description': product.short_description or product.description or product.name,
            'image': [og_image],
            'url': canonical_url,
            'brand': {
                '@type': 'Brand',
                'name': 'LR Health & Beauty',
            },
        }
        if product.sku:
            product_ld['sku'] = product.sku
        if product.category_id:
            product_ld['category'] = product.category.name
        graph.append(product_ld)

    json_ld = {
        '@context': 'https://schema.org',
        '@graph': graph,
    }

    return {
        'title': title,
        'description': description,
        'robots': robots,
        'canonical_url': canonical_url,
        'og_type': og_type,
        'og_image': og_image,
        'json_ld_json': (
            json.dumps(json_ld, ensure_ascii=False)
            .replace('<', '\\u003C')
            .replace('>', '\\u003E')
            .replace('&', '\\u0026')
        ),
    }
