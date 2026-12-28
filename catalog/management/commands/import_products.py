import csv
from datetime import date
from decimal import Decimal, InvalidOperation
from pathlib import Path

from cloudinary import CloudinaryResource
from django.conf import settings
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils.text import slugify

from catalog.models import Article, Category, Product, ProductImage


CATEGORY_DEFAULTS = {
    'aloe-via': ('LR Aloe Via - Догляд з Алое Вера', 'sage', 1),
    'zeitgard': ('LR Zeitgard - Догляд за обличчям та Anti-Age', 'blush', 2),
    'drinking-gels': ('LR Lifetakt - Питні гелі Aloe Vera', 'ivory', 3),
    'vitamins-5in1': ('LR Lifetakt - Вітаміни, мінерали та 5в1', 'sand', 4),
    'figuactiv': ('LR Figuactiv - Програма Body Mission', 'ivory', 5),
    'microsilver-sets': ('LR Microsilver Plus та сезонні набори', 'blush', 6),
    'perfumes': ('LR Парфуми - Mood Infusion та Iconic Elixirs', 'sand', 7),
}

VERIFIED_PRODUCT_PHOTOS = {
    '20328': (
        ('20328-aloe-kids-3in1-img-6351', 'Шампунь-кондиціонер і гель для душу Aloe Vera Kids 3 в 1'),
    ),
    '80102': (
        ('80102-pro-balance-tablets', 'Баночки Pro Balance і таблетки у кришці'),
    ),
    '80301': (
        ('80301-vita-active-img-5825', 'Один флакон Vita Active 150 мл серед квітів'),
    ),
    '80332': (
        ('80332-woman-phyto-tulips', 'Баночка капсул Woman Phyto серед білих тюльпанів'),
    ),
    '80338': (
        ('80338-super-omega-img-8837', 'Баночка Super Omega і капсули поруч'),
    ),
    '80527': (
        ('80527-vita-active-duo-img-3176', 'Набір Vita Active з двох флаконів по 150 мл'),
    ),
    '80550': (
        ('80550-protein-power-scoop', 'Банка Protein Power і мірна ложка з порошком'),
    ),
    '81140': (
        ('81140-beauty-elixir-img-1584', 'Упаковка і флакони жіночого еліксиру краси 5 в 1'),
    ),
    '81330': (
        ('81330-liver-support-111943', 'Баночки капсул Liver Support на зелені'),
    ),
    '20915': (
        ('20915-fermented-cream-gel-img-9219', 'Крем-гель Aloe Vera Fermented у тубі 30 мл'),
    ),
    '20905': (
        ('20905-fermented-special-care-img-9233', 'Чотири продукти набору Aloe Vera Fermented'),
        ('20905-fermented-special-care-img-7181', 'Набір Aloe Vera Fermented з косметичкою'),
    ),
}


RETIRED_CATEGORY_SLUGS = {'perfumes'}


LEGACY_GROUP_SLUGS = {
    'lr-aloe-via-special-care',
    'lr-zeitgard-racine-q10',
    'lr-zeitgard-face',
    'lr-lifetakt-aloe-drinking-gel',
    'lr-lifetakt-pro-balance',
    'lr-lifetakt-probalance',
    'lr-lifetakt-mind-master-gold',
    'lr-lifetakt-mind-master',
    'lr-lifetakt-super-omega',
    'lr-lifetakt-5in1-beauty-elixir',
    'lr-lifetakt-beauty-elixir',
    'lr-figuactiv-body-mission',
    'lr-aloe-via-concentrated-gel',
    'lr-aloe-via-propolis-cream',
    'lr-aloe-via-emergency-spray',
}


def _parse_decimal(value):
    value = (value or '').strip()
    if not value:
        return None
    try:
        amount = Decimal(value)
    except InvalidOperation:
        raise ValueError('ціна має бути числом') from None
    if not amount.is_finite() or not 0 < amount < 100_000_000:
        raise ValueError('ціна має бути додатною та меншою за 100 000 000')
    if amount != amount.quantize(Decimal('0.01')):
        raise ValueError('ціна має містити щонайбільше два десяткові знаки')
    return amount


def _parse_date(value):
    value = (value or '').strip()
    if not value:
        return None
    try:
        return date.fromisoformat(value)
    except ValueError:
        raise ValueError('дата завершення акції має бути у форматі РРРР-ММ-ДД') from None


def _parse_bool(value, default=False):
    value = (value or '').strip().lower()
    if value in ('1', 'true', 'yes', 'y'):
        return True
    if value in ('0', 'false', 'no', 'n'):
        return False
    if not value:
        return default
    raise ValueError('логічне поле має значення true або false')


def _parse_pricing(row):
    price = _parse_decimal(row.get('price'))
    promo_price = _parse_decimal(row.get('promo_price'))
    promo_ends_at = _parse_date(row.get('promo_ends_at'))
    promo_gift = (row.get('promo_gift') or '').strip()
    if promo_price is not None and (price is None or promo_price >= price or promo_ends_at is None):
        raise ValueError('для акційної ціни потрібна вища звичайна ціна та дата завершення')
    if promo_gift and promo_price is None:
        raise ValueError('для подарунка потрібна акційна ціна')
    return price, promo_price, promo_ends_at, promo_gift


def _add_verified_photos():
    products = Product.objects.filter(sku__in=VERIFIED_PRODUCT_PHOTOS, is_active=True).prefetch_related('gallery_images')
    for product in products:
        images = list(product.gallery_images.all())
        existing = {item.image.public_id for item in images if item.image}
        if product.image:
            existing.add(product.image.public_id)
        next_order = max((item.order for item in images), default=0) + 1
        for name, alt in VERIFIED_PRODUCT_PHOTOS[product.sku]:
            photo = CloudinaryResource(public_id=f'eva_lr_shop/products/{name}', format='webp', resource_type='image')
            if photo.public_id in existing:
                continue
            if not product.image:
                product.image = photo
                product.save(update_fields=['image'])
            else:
                ProductImage.objects.create(product=product, image=photo, alt=alt, order=next_order)
                next_order += 1
            existing.add(photo.public_id)


class Command(BaseCommand):
    help = 'Ідемпотентний імпорт товарів LR із products.csv (оновлення за артикулом або назвою+об’ємом).'

    def add_arguments(self, parser):
        parser.add_argument(
            '--file',
            default=str(Path(settings.BASE_DIR) / 'products.csv'),
            help='Шлях до CSV файлу (за замовчуванням products.csv у корені проєкту).',
        )

    @transaction.atomic
    def handle(self, *args, **options):
        csv_path = Path(options['file'])
        if not csv_path.exists():
            raise CommandError(f'Файл не знайдено: {csv_path}')

        # 1. Ensure categories exist
        cat_map = {}
        for slug, (name, accent, order) in CATEGORY_DEFAULTS.items():
            cat, _ = Category.objects.get_or_create(
                slug=slug,
                defaults={
                    'name': name,
                    'accent': accent,
                    'order': order,
                    'is_active': slug not in RETIRED_CATEGORY_SLUGS,
                },
            )
            cat_map[slug] = cat

        Category.objects.filter(slug__in=RETIRED_CATEGORY_SLUGS, is_active=True).update(is_active=False)
        Product.objects.filter(category__slug__in=RETIRED_CATEGORY_SLUGS, is_active=True).update(is_active=False)

        # 2. Hide legacy group cards without deleting them
        hidden_legacy = Product.objects.filter(slug__in=LEGACY_GROUP_SLUGS, is_active=True).update(is_active=False)

        created_count = 0
        updated_count = 0
        published_count = 0
        review_count = 0
        seen = set()
        imported_skus = set()

        with csv_path.open('r', encoding='utf-8-sig', newline='') as f:
            reader = csv.DictReader(f)
            if not reader.fieldnames or 'name' not in reader.fieldnames:
                raise CommandError('CSV має містити стовпець name.')
            for idx, row in enumerate(reader, 1):
                sku = (row.get('sku') or '').strip()
                name = (row.get('name') or '').strip()
                volume = (row.get('volume') or '').strip()
                series = (row.get('series') or '').strip()
                cat_slug = (row.get('category_slug') or '').strip() or 'aloe-via'
                identity = (sku.casefold(),) if sku else (name.casefold(), volume.casefold())
                try:
                    if None in row or not name:
                        raise ValueError('перевірте назву й кількість стовпців')
                    if identity in seen:
                        raise ValueError('дублікат артикулу або назви й об’єму')
                    if cat_slug not in cat_map:
                        raise ValueError(f'невідома категорія {cat_slug}')
                    price, promo_price, promo_ends_at, promo_gift = _parse_pricing(row)
                    needs_review = _parse_bool(row.get('needs_review'))
                    is_active = _parse_bool(row.get('is_active'), default=not needs_review)
                except ValueError as exc:
                    raise CommandError(f'Рядок {reader.line_num} ({sku or name}): {exc}.') from None

                seen.add(identity)
                if sku:
                    imported_skus.add(sku)
                category = cat_map[cat_slug]
                short_description = (row.get('short_description') or '').strip()
                suitable_for = (row.get('suitable_for') or '').replace(' | ', '\n').strip()
                description = (row.get('description') or '').strip()
                ingredients = (row.get('ingredients') or '').strip()
                allergens = (row.get('allergens') or '').strip()
                usage = (row.get('usage') or '').strip()
                daily_dose = (row.get('daily_dose') or '').strip()
                warnings = (row.get('warnings') or '').strip()
                review_note = (row.get('review_note') or '').strip()

                if cat_slug in RETIRED_CATEGORY_SLUGS:
                    is_active = False
                if needs_review:
                    is_active = False
                    if not review_note:
                        review_note = 'перевірити'

                # Find existing product uniquely by SKU, or by (name, volume) when SKU is empty
                existing = None
                if sku:
                    matching = Product.objects.filter(sku__iexact=sku).exclude(slug__in=LEGACY_GROUP_SLUGS)
                    existing = matching.order_by('-is_active', 'pk').first()
                    if existing:
                        matching.exclude(pk=existing.pk).update(is_active=False)
                if existing is None and not sku:
                    existing = Product.objects.filter(sku='', name__iexact=name, volume__iexact=volume).first()

                if existing is None:
                    base_slug = f'lr-{sku.lower()}' if sku else slugify(f'{name}-{volume}', allow_unicode=False) or f'lr-item-{idx}'
                    slug = base_slug[:50]
                    suffix = 2
                    while Product.objects.filter(slug=slug).exists():
                        slug = f'{base_slug[:45]}-{suffix}'
                        suffix += 1

                    Product.objects.create(
                        slug=slug,
                        sku=sku,
                        name=name,
                        series=series,
                        category=category,
                        volume=volume,
                        price=price,
                        promo_price=promo_price,
                        promo_ends_at=promo_ends_at,
                        promo_gift=promo_gift,
                        country_of_origin='Німеччина',
                        short_description=short_description,
                        suitable_for=suitable_for,
                        description=description,
                        ingredients=ingredients,
                        allergens=allergens,
                        usage=usage,
                        daily_dose=daily_dose,
                        warnings=warnings,
                        needs_review=needs_review,
                        review_note=review_note,
                        is_active=is_active,
                        order=idx,
                    )
                    created_count += 1
                else:
                    existing.name = name
                    existing.sku = sku
                    existing.series = series
                    existing.category = category
                    existing.volume = volume
                    existing.price = price
                    existing.promo_price = promo_price
                    existing.promo_ends_at = promo_ends_at
                    existing.promo_gift = promo_gift
                    existing.ingredients = ingredients
                    existing.allergens = allergens
                    existing.usage = usage
                    existing.daily_dose = daily_dose
                    existing.warnings = warnings
                    existing.needs_review = needs_review
                    existing.review_note = review_note
                    existing.is_active = is_active
                    existing.order = idx
                    # Never overwrite manually edited descriptions!
                    if not existing.description_edited_manually:
                        existing.short_description = short_description
                        existing.suitable_for = suitable_for
                        existing.description = description
                    existing.save()
                    updated_count += 1

                if is_active:
                    published_count += 1
                elif needs_review:
                    review_count += 1

        _add_verified_photos()

        # 2. Permanently delete all hidden/inactive products or SKUs removed from products.csv
        deleted_count, _ = Product.objects.filter(is_active=False).delete()
        if imported_skus:
            extra_deleted, _ = Product.objects.exclude(sku__in=imported_skus).delete()
            deleted_count += extra_deleted

        # 3. Re-link Article #1 ("З чого почати знайомство з лінійкою Aloe Via") to the 3 SKU-backed Aloe Via products
        aloe_article = Article.objects.filter(title='З чого почати знайомство з лінійкою Aloe Via').first()
        if aloe_article:
            aloe_prods = list(Product.objects.filter(sku__in=['20601', '20602', '20600'], is_active=True))
            if aloe_prods:
                aloe_article.related_products.set(aloe_prods)

        self.stdout.write(
            self.style.SUCCESS(
                f'Імпорт завершено: створено={created_count}, оновлено={updated_count}, '
                f'опубліковано={published_count}, приховано_для_перевірки={review_count}, '
                f'приховано_старих_групових={hidden_legacy}, видалено_прихованих={deleted_count}.'
            )
        )
