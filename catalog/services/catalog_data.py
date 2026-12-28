from django.db import OperationalError, ProgrammingError
from django.utils import timezone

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
from catalog.services.pricing import product_price


def _field_url(field):
    if not field:
        return ''
    try:
        return str(field.url)
    except Exception:
        return ''


def build_catalog_payload(view_name=None, selected_slug=None):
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
        all_sections = view_name is None
        show_home = all_sections or view_name == 'home'
        show_quality = all_sections or view_name == 'about'
        show_partnership = all_sections or view_name == 'partnership'
        reviews_qs = Review.objects.filter(is_published=True).order_by('-created_at') if show_home else ()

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

        products = []
        for p in products_qs:
            main_img = _field_url(p.image)
            gallery = [main_img] if main_img else []
            for gi in p.gallery_images.all():
                gi_url = _field_url(gi.image)
                if gi_url and gi_url not in gallery:
                    gallery.append(gi_url)

            pricing = product_price(p, today)

            is_supplement = p.category.slug in ('drinking-gels', 'vitamins-5in1') and p.sku != '80205'
            promo_expired = p.promo_ends_at is not None and p.promo_ends_at < today
            promo_campaigns = [c.slug for c in p.promo_campaigns.all() if c.is_active and not promo_expired]

            entry = {
                'id': p.slug,
                'name': p.name,
                'series': p.series or p.category.name,
                'category': p.category.slug,
                'categoryLabel': p.series or p.category.name,
                'purpose': p.purpose or 'Щоденний догляд',
                'promoCampaigns': promo_campaigns,
                'hasPromo': pricing.promo_active or bool(promo_campaigns),
                'badge': '' if promo_expired else (p.badge or ('Акція' if pricing.promo_active else '')),
                'imageUrl': main_img,
                'videoUrl': _field_url(p.video),
                'gallery': gallery,
                'sku': p.sku,
                **pricing.display(),
                'volume': p.volume,
                'shortDesc': p.short_description,
                'suitableFor': [line.strip() for line in (p.suitable_for or '').splitlines() if line.strip()],
                'isSupplement': is_supplement,
            }
            if all_sections or p.slug == selected_slug:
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
                if is_supplement:
                    specs.append(['Примітка', 'Не є лікарським засобом'])
                entry.update(
                    countryOfOrigin=p.country_of_origin,
                    description=p.description,
                    specs=specs,
                    ingredients=p.ingredients,
                    allergens=p.allergens,
                    usage=p.usage,
                    dailyDose=p.daily_dose,
                    warnings=p.warnings,
                    ingredientsNeedVerification=not p.ingredients and (
                        is_supplement or 'склад' in p.review_note.lower()
                    ),
                )
            products.append(entry)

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
            for b in (banners_qs if show_home else ()) if b.campaign.slug in visible_campaigns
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
            for c in (PartnerCountry.objects.filter(is_active=True).order_by('order', 'name') if show_partnership else ())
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
            for s in (StarterSet.objects.filter(is_active=True).order_by('order', 'id') if show_partnership else ())
        ]

        certificates = [
            {
                'slug': q.slug,
                'code': q.code,
                'officialText': q.official_text,
            }
            for q in (QualityCertificate.objects.filter(is_active=True).order_by('order', 'id') if show_quality else ())
        ]

        articles = [
            {
                'id': a.pk,
                'title': a.title,
                'rubric': a.rubric,
                'imageUrl': _field_url(a.image),
                'coverImageUrl': _field_url(a.cover_image),
                'body': a.body,
                'relatedProducts': [
                    p.slug for p in a.related_products.all() if p.is_active
                ],
            }
            for a in (Article.objects.filter(is_published=True)
                      .prefetch_related('related_products')
                      .order_by('order', 'id') if show_home else ())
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
