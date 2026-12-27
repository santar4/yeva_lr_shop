from django.db import OperationalError, ProgrammingError
from django.utils import timezone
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
        categories_qs = Category.objects.filter(is_active=True, products__is_active=True).distinct().order_by('order', 'name')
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

        today = timezone.localdate()

        def _fmt_price(val):
            if val is None:
                return None
            return f'{int(round(val)):,} грн'.replace(',', ' ')

        products = []
        for p in products_qs:
            main_img = _field_url(p.image)
            gallery = [main_img] if main_img else []
            for gi in p.gallery_images.all():
                gi_url = _field_url(gi.image)
                if gi_url and gi_url not in gallery:
                    gallery.append(gi_url)

            promo_active = bool(
                p.promo_price is not None
                and (p.promo_ends_at is None or p.promo_ends_at >= today)
            )
            display_price = _fmt_price(p.promo_price) if promo_active else _fmt_price(p.price)
            old_price = _fmt_price(p.price) if (promo_active and p.price is not None and p.price != p.promo_price) else None
            promo_ends_str = p.promo_ends_at.strftime('%d.%m.%Y') if (promo_active and p.promo_ends_at) else ''

            specs = [
                ['Лінійка', p.series or p.category.name],
                ['Категорія', p.category.name],
            ]
            if p.sku:
                specs.append(['Артикул', p.sku])
            if p.volume:
                specs.append(['Об’єм / комплектація', p.volume])
            if p.daily_dose:
                specs.append(['Добова доза', p.daily_dose])
            if p.allergens:
                specs.append(['Алергени', p.allergens])
            if p.country_of_origin:
                specs.append(['Країна виробництва', p.country_of_origin])
            if p.category.slug in ('drinking-gels', 'vitamins-5in1', 'figuactiv'):
                specs.append(['Примітка', 'Не є лікарським засобом'])

            promo_expired = p.promo_ends_at is not None and p.promo_ends_at < today
            promo_campaigns = [c.slug for c in p.promo_campaigns.all() if c.is_active and not promo_expired]

            products.append({
                'id': p.slug,
                'name': p.name,
                'series': p.series or p.category.name,
                'category': p.category.slug,
                'categoryLabel': p.series or p.category.name,
                'purpose': p.purpose or 'Щоденний догляд',
                'promoCampaigns': promo_campaigns,
                'hasPromo': promo_active or bool(promo_campaigns),
                'badge': '' if promo_expired else (p.badge or ('Акція' if promo_active else '')),
                'imageUrl': main_img,
                'gallery': gallery,
                'sku': p.sku,
                'price': display_price,
                'oldPrice': old_price,
                'promoEndsAt': promo_ends_str,
                'promoGift': p.promo_gift if promo_active and promo_ends_str else '',
                'volume': p.volume,
                'countryOfOrigin': p.country_of_origin,
                'shortDesc': p.short_description,
                'description': p.description,
                'specs': specs,
                'ingredients': p.ingredients,
                'allergens': p.allergens,
                'usage': p.usage,
                'dailyDose': p.daily_dose,
                'warnings': p.warnings,
            })

        visible_campaigns = {slug for product in products for slug in product['promoCampaigns']}
        campaigns = [
            {
                'id': c.slug,
                'title': c.title,
                'badge': c.badge,
                'description': c.description,
            }
            for c in campaigns_qs if c.slug in visible_campaigns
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
            for b in banners_qs if b.campaign.slug in visible_campaigns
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
