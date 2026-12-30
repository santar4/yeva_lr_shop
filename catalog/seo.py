import json

from django.conf import settings
from django.http import HttpResponse
from django.shortcuts import render
from django.templatetags.static import static
from django.urls import reverse
from django.utils import timezone

from .models import Article, Category, Product
from .services.pricing import product_price
from .templatetags.cloudinary_extras import cld

DEFAULT_OG_IMAGE = cld(
    'https://res.cloudinary.com/zuwcpcd7/image/upload/v1/eva_lr_shop/backgrounds/hero-botanical-aloe.webp',
    1200,
)

SOCIAL_PAGES = frozenset(('home', 'catalog', 'about', 'partnership'))

HOME_VISIBLE_FAQ = (
    (
        'Хто веде цей сайт і як відбувається підбір?',
        'Єва Таран, незалежна партнерка LR Health & Beauty, особисто допомагає підібрати продукти LR.',
    ),
    (
        'Як найзручніше зв’язатися для консультації?',
        'Скористайтеся доступним каналом зв’язку в контактах.',
    ),
    (
        'Як перевіряється наявність і ціна продукції?',
        'Наявність і актуальна роздрібна вартість уточнюються під час оформлення замовлення.',
    ),
    (
        'Чи реєструє форма на сторінці «Партнерство» автоматично?',
        'Форма надсилає запит на особисту розмову з Євою. Реєстрація в LR відбувається окремо.',
    ),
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
    'article': {
        'title': 'Нотатки Єви - Огляди та поради щодо догляду LR',
        'description': 'Короткі огляди лінійок та щоденних звичок догляду LR Health & Beauty від Єви.',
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
    'wishlist': {
        'title': 'Обрані товари - Єва',
        'description': 'Збережені в цьому браузері товари каталогу LR.',
        'robots': 'noindex, follow',
    },
    '404': {
        'title': 'Сторінку не знайдено (404) - Єва',
        'description': 'Ця сторінка недоступна. Поверніться на головну або до каталогу.',
        'robots': 'noindex, follow',
    },
    '500': {
        'title': 'Помилка сервера (500) - Єва',
        'description': 'Виникла помилка сервера. Спробуйте відкрити сторінку пізніше.',
        'robots': 'noindex, follow',
    },
    'design-system': {
        'title': 'Дизайн-система - Єва',
        'description': 'Палітра та компоненти інтерфейсу сайту.',
        'robots': 'noindex, follow',
    },
}

BREADCRUMB_LABELS = {
    'catalog': 'Каталог',
    'care-finder': 'Підбір догляду',
    'about': 'Про мене',
    'partnership': 'Партнерство',
}


def get_site_root(request):
    """Повертає базовий URL сайту (з trailing slash) із єдиної настройки settings.SITE_URL або request."""
    configured = getattr(settings, 'SITE_URL', '').strip().rstrip('/')
    if configured:
        return f'{configured}/'
    return request.build_absolute_uri('/')


def build_site_url(request, path):
    """Будує абсолютний URL на базі get_site_root(request)."""
    root = get_site_root(request).rstrip('/')
    rel = path if str(path).startswith('/') else f'/{path}'
    return f'{root}{rel}'


def robots_txt(request):
    lines = [
        'User-agent: *',
        'Disallow: /admin/',
        'Disallow: /checkout/',
        'Disallow: /account/',
        'Disallow: /api/',
        'Disallow: /design-system/',
        f'Sitemap: {build_site_url(request, "/sitemap.xml")}',
    ]
    return HttpResponse('\n'.join(lines), content_type='text/plain; charset=utf-8')


def llms_txt(request):
    """Markdown-довідник сайту для AI-систем на основі наявних даних у базі."""
    root = get_site_root(request)
    categories = Category.objects.filter(is_active=True).order_by('order', 'id')
    active_products = Product.objects.filter(is_active=True, category__is_active=True)
    articles = Article.objects.filter(is_published=True).order_by('order', 'id')

    lines = [
        '# Магазин Єви Таран - Незалежна партнерка LR Health & Beauty в Україні',
        '',
        '> Персональний сайт незалежної партнерки LR Health & Beauty в Україні (Єва Віталіївна Таран).',
        '> Особистий підбір засобів догляду, супровід замовлень та консультації щодо партнерської моделі LR.',
        '> Офіційний сайт LR Health & Beauty Systems GmbH працює окремо.',
        '',
        '## Основні розділи',
        f'- [Головна]({root}): Огляд бренду, популярні товари та часті запитання',
        f'- [Каталог продукції ({active_products.count()} позицій)]({build_site_url(request, reverse("catalog"))}): Повний актуальний каталог LR для України',
        f'- [Підбір догляду за 4 кроки]({build_site_url(request, reverse("care_finder"))}): Рекомендаційний підбір лінійки під запит',
        f'- [Про мене]({build_site_url(request, reverse("about"))}): Підхід Єви до консультацій та сертифікати якості LR',
        f'- [Партнерство з LR]({build_site_url(request, reverse("partnership"))}): Інформація про партнерську модель та стартові набори',
        '',
        '## Категорії каталогу',
    ]
    for cat in categories:
        cnt = active_products.filter(category=cat).count()
        if cnt:
            cat_url = f'{build_site_url(request, reverse("catalog"))}?category={cat.slug}'
            lines.append(f'- [{cat.name}]({cat_url}) ({cnt} товарів)')

    if articles.exists():
        lines.extend(['', '## Нотатки Єви'])
        for art in articles:
            art_url = build_site_url(request, art.get_absolute_url())
            lines.append(f'- [{art.title}]({art_url}) ({art.rubric})')

    lines.extend([
        '',
        '## Правова інформація',
        f'- [Інформація про продавця]({build_site_url(request, reverse("legal_seller"))})',
        f'- [Доставка й оплата]({build_site_url(request, reverse("legal_delivery"))})',
        f'- [Повернення та обмін]({build_site_url(request, reverse("legal_returns"))})',
        f'- [Політика конфіденційності]({build_site_url(request, reverse("legal_privacy"))})',
        f'- [Умови користування та продажу]({build_site_url(request, reverse("legal_terms"))})',
        '',
        '## Примітка щодо харчових добавок',
        '- Усі дієтичні добавки та питні гелі в каталозі не є лікарськими засобами.',
    ])
    return HttpResponse('\n'.join(lines), content_type='text/plain; charset=utf-8')


def _product_og_image(product):
    if not product:
        return DEFAULT_OG_IMAGE
    if product.image:
        try:
            return cld(str(product.image.url), 1200)
        except Exception:
            pass
    return DEFAULT_OG_IMAGE


def _article_og_image(article):
    if not article:
        return DEFAULT_OG_IMAGE
    for field in (article.cover_image, article.image):
        if field:
            try:
                return cld(str(field.url), 1200)
            except Exception:
                pass
    return DEFAULT_OG_IMAGE


def _breadcrumb_ld(items):
    return {
        '@type': 'BreadcrumbList',
        'itemListElement': [
            {
                '@type': 'ListItem',
                'position': idx,
                'name': name,
                'item': url,
            }
            for idx, (name, url) in enumerate(items, 1)
        ],
    }


def build_seo_context(request, initial_page, product=None, article=None, legal_title=None):
    site_root = get_site_root(request)
    canonical_url = build_site_url(request, request.path)
    filtered_catalog = initial_page == 'catalog' and any(
        request.GET.get(key) for key in ('q', 'category', 'purpose', 'sort')
    )
    if initial_page == 'catalog' and not filtered_catalog:
        page = request.GET.get('page', '')
        if len(page) < 8 and page.isascii() and page.isdigit() and int(page) > 1:
            canonical_url = f'{canonical_url}?page={int(page)}'

    meta = PAGE_SEO.get(initial_page, PAGE_SEO['home'])
    title = meta['title']
    description = meta['description']
    robots = 'noindex, follow' if filtered_catalog else meta['robots']
    og_type = 'website'
    og_image = (
        build_site_url(request, static(f'social/{initial_page}.jpg'))
        if initial_page in SOCIAL_PAGES else DEFAULT_OG_IMAGE
    )
    logo_url = build_site_url(request, static('brand-logo.svg'))

    owner_id = f'{site_root}#owner'
    org_id = f'{site_root}#organization'
    website_id = f'{site_root}#website'

    graph = [
        {
            '@type': 'Person',
            '@id': owner_id,
            'name': 'Єва Віталіївна Таран',
            'jobTitle': 'Незалежна партнерка LR Health & Beauty в Україні',
            'url': site_root,
        },
        {
            '@type': 'Organization',
            '@id': org_id,
            'name': 'Магазин Єви Таран',
            'url': site_root,
            'logo': {
                '@type': 'ImageObject',
                'url': logo_url,
            },
            'founder': {'@id': owner_id},
        },
        {
            '@type': 'WebSite',
            '@id': website_id,
            'name': 'Магазин Єви Таран - LR Health & Beauty Україна',
            'url': site_root,
            'inLanguage': 'uk',
            'publisher': {'@id': org_id},
            'potentialAction': {
                '@type': 'SearchAction',
                'target': f'{build_site_url(request, reverse("catalog"))}?q={{search_term_string}}',
                'query-input': 'required name=search_term_string',
            },
        },
    ]

    if initial_page == 'home':
        graph.append({
            '@type': 'FAQPage',
            'mainEntity': [
                {
                    '@type': 'Question',
                    'name': q,
                    'acceptedAnswer': {
                        '@type': 'Answer',
                        'text': a,
                    },
                }
                for q, a in HOME_VISIBLE_FAQ
            ],
        })

    if initial_page in BREADCRUMB_LABELS:
        graph.append(_breadcrumb_ld([
            ('Головна', site_root),
            (BREADCRUMB_LABELS[initial_page], canonical_url),
        ]))

    if initial_page == 'legal' and legal_title:
        graph.append(_breadcrumb_ld([
            ('Головна', site_root),
            (legal_title, canonical_url),
        ]))

    if initial_page == 'product' and product is not None:
        title = f'{product.name} - LR Health & Beauty | Єва'
        description = (product.short_description or product.description or meta['description'])[:160]
        og_type = 'product'
        og_image = _product_og_image(product)
        robots = 'index, follow' if product.is_active else 'noindex, follow'

        crumbs = [
            ('Головна', site_root),
            ('Каталог', build_site_url(request, reverse('catalog'))),
        ]
        if product.category_id:
            crumbs.append((
                product.category.name,
                f'{build_site_url(request, reverse("catalog"))}?category={product.category.slug}',
            ))
        crumbs.append((product.name, canonical_url))
        graph.append(_breadcrumb_ld(crumbs))

        product_ld = {
            '@type': 'Product',
            'name': product.name,
            'description': product.short_description or product.description or product.name,
            'url': canonical_url,
            'brand': {
                '@type': 'Brand',
                'name': 'LR Health & Beauty',
            },
        }
        if product.image:
            product_ld['image'] = [og_image]
        pricing = product_price(product, timezone.localdate())
        if pricing.current is not None:
            offer = {
                '@type': 'Offer',
                'price': str(pricing.current),
                'priceCurrency': 'UAH',
                'url': canonical_url,
                'seller': {'@id': org_id},
            }
            if product.is_active and product.category.is_active:
                offer['availability'] = 'https://schema.org/InStock'
            if pricing.promo_active and product.promo_ends_at:
                offer['priceValidUntil'] = product.promo_ends_at.isoformat()
            product_ld['offers'] = offer
        if product.sku:
            product_ld['sku'] = product.sku
        if product.category_id:
            product_ld['category'] = product.category.name
        graph.append(product_ld)

    if initial_page == 'article' and article is not None:
        title = f'{article.title} - Нотатки Єви'
        body_clean = ' '.join(article.body.split())
        description = body_clean[:157] + ('...' if len(body_clean) > 157 else '')
        og_type = 'article'
        og_image = _article_og_image(article)
        robots = 'index, follow' if article.is_published else 'noindex, follow'

        graph.append(_breadcrumb_ld([
            ('Головна', site_root),
            (article.title, canonical_url),
        ]))
        article_ld = {
            '@type': 'Article',
            'headline': article.title,
            'articleSection': article.rubric,
            'description': description,
            'url': canonical_url,
            'inLanguage': 'uk',
            'author': {'@id': owner_id},
            'publisher': {'@id': org_id},
            'mainEntityOfPage': canonical_url,
        }
        if article.cover_image or article.image:
            article_ld['image'] = [og_image]
        graph.append(article_ld)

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


def page_not_found(request, exception):
    return render(request, '404.html', {'seo': build_seo_context(request, '404')}, status=404)


def server_error(request):
    return render(request, '500.html', {'seo': build_seo_context(request, '500')}, status=500)
