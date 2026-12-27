from django.db import OperationalError, ProgrammingError
from django.utils.html import linebreaks

from catalog.models import (
    Article,
    Category,
    PartnerCountry,
    Product,
    PromoBanner,
    PromoCampaign,
    QualityCertificate,
    Review,
    StarterSet,
)


def _field_url(field):
    if not field:
        return ''
    try:
        return str(field.url)
    except Exception:
        return ''


def build_catalog_payload():
    """Повертає актуальні активні дані каталогу, акцій і відгуків із БД."""
    try:
        categories_qs = Category.objects.filter(is_active=True).order_by('order', 'name')
        products_qs = (
            Product.objects.filter(is_active=True, category__is_active=True)
            .select_related('category')
            .prefetch_related('promo_campaigns', 'gallery_images')
            .order_by('order', 'id')
        )
        campaigns_qs = PromoCampaign.objects.filter(is_active=True)
        banners_qs = PromoBanner.objects.filter(
            is_enabled=True,
            campaign__is_active=True,
        ).select_related('campaign').order_by('order', 'id')
        reviews_qs = Review.objects.filter(is_published=True).order_by('-created_at')

        categories = [
            {
                'id': c.slug,
                'name': c.name,
                'desc': c.description,
                'accent': c.accent or 'ivory',
                'imageUrl': _field_url(c.image),
            }
            for c in categories_qs
        ]

        products = []
        for p in products_qs:
            main_img = _field_url(p.image)
            gallery = [main_img] if main_img else []
            for gi in p.gallery_images.all():
                gi_url = _field_url(gi.image)
                if gi_url and gi_url not in gallery:
                    gallery.append(gi_url)

            specs = [
                ['Лінійка', p.series or p.category.name],
                ['Категорія', p.category.name],
                ['Наявність', 'Наявність уточнюється під час оформлення замовлення'],
            ]
            if p.category.slug in ('drinking-gels', 'vitamins-5in1', 'figuactiv'):
                specs.insert(2, ['Примітка', 'Не є лікарським засобом'])

            products.append({
                'id': p.slug,
                'name': p.name,
                'series': p.series or p.category.name,
                'category': p.category.slug,
                'categoryLabel': p.series or p.category.name,
                'purpose': p.purpose or 'Щоденний догляд',
                'promoCampaigns': [c.slug for c in p.promo_campaigns.all() if c.is_active],
                'badge': p.badge,
                'imageUrl': main_img,
                'gallery': gallery,
                'sku': p.sku,
                'price': f'{p.price:.0f} грн' if p.price is not None else None,
                'volume': p.volume,
                'countryOfOrigin': p.country_of_origin,
                'shortDesc': p.short_description,
                'description': p.description,
                'specs': specs,
                'ingredients': p.ingredients,
                'usage': p.usage,
            })

        campaigns = [
            {
                'id': c.slug,
                'title': c.title,
                'badge': c.badge,
                'description': c.description,
            }
            for c in campaigns_qs
        ]

        banners = [
            {
                'id': f'banner-{b.pk}',
                'campaignId': b.campaign.slug,
                'afterSection': b.after_section,
                'enabled': b.is_enabled,
                'tag': b.tag,
                'title': b.title,
                'subtitle': b.subtitle,
                'ctaLabel': b.cta_label,
                'imageUrl': _field_url(b.image),
            }
            for b in banners_qs
        ]

        reviews = [
            {
                'author': r.author,
                'series': r.series,
                'type': r.review_type,
                'sourceLabel': r.get_source_display(),
                'sourceUrl': r.source_url,
                'rating': r.rating,
                'date': r.created_at.strftime('%d.%m.%Y'),
                'text': r.text,
                'isDemo': False,
            }
            for r in reviews_qs
        ]

        countries = [
            {
                'name': c.name,
                'flag': c.flag,
                'minOrder': c.min_order,
                'isDefault': c.is_default,
            }
            for c in PartnerCountry.objects.filter(is_active=True).order_by('order', 'name')
        ]

        starter_sets = [
            {
                'slug': s.slug,
                'title': s.title,
                'priceLabel': s.price_label,
                'subtitle': s.subtitle,
                'items': [line.strip() for line in s.items_text.splitlines() if line.strip()],
                'imageUrl': _field_url(s.image),
                'needsVerification': s.needs_verification,
            }
            for s in StarterSet.objects.filter(is_active=True).order_by('order', 'id')
        ]

        certificates = [
            {
                'slug': q.slug,
                'code': q.code,
                'officialText': q.official_text,
            }
            for q in QualityCertificate.objects.filter(is_active=True).order_by('order', 'id')
        ]

        articles = [
            {
                'id': a.pk,
                'title': a.title,
                'rubric': a.rubric,
                'imageUrl': _field_url(a.image),
                'coverImageUrl': _field_url(a.cover_image),
                'body': a.body,
                'bodyHtml': linebreaks(a.body),
                'relatedProducts': [
                    p.slug for p in a.related_products.all() if p.is_active
                ],
            }
            for a in Article.objects.filter(is_published=True)
            .prefetch_related('related_products')
            .order_by('order', 'id')
        ]

        return {
            'fromDb': True,
            'categories': categories,
            'products': products,
            'campaigns': campaigns,
            'banners': banners,
            'reviews': reviews,
            'countries': countries,
            'starterSets': starter_sets,
            'certificates': certificates,
            'articles': articles,
        }
    except (OperationalError, ProgrammingError):
        return {
            'fromDb': False,
            'categories': [],
            'products': [],
            'campaigns': [],
            'banners': [],
            'articles': [],
            'reviews': [],
            'countries': [],
            'starterSets': [],
            'certificates': [],
        }
