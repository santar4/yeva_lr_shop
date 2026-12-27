from django.db import migrations


ALOE_INDIVIDUAL_PRODUCTS = [
    {
        'slug': 'lr-aloe-via-concentrated-gel',
        'name': 'LR Aloe Via Moisturising Concentrated Gel',
        'series': 'LR Aloe Via',
        'purpose': 'Зволоження шкіри',
        'volume': '100 мл',
        'country_of_origin': 'Німеччина',
        'image': 'image/upload/v1797703798/eva_lr_shop/products/lr-aloe-via-special-care.webp',
        'short_description': 'Зволожувальний гель-концентрат з алое вера для щоденного догляду за шкірою.',
        'description': 'Moisturising Concentrated Gel із лінійки LR Aloe Via призначений для зволоження шкіри.',
        'order': 10,
    },
    {
        'slug': 'lr-aloe-via-propolis-cream',
        'name': 'LR Aloe Via Protecting Propolis Cream',
        'series': 'LR Aloe Via',
        'purpose': 'Поживний догляд',
        'volume': '100 мл',
        'country_of_origin': 'Німеччина',
        'image': 'image/upload/v1797703798/eva_lr_shop/products/lr-aloe-via-special-care.webp',
        'short_description': 'Захисний крем із прополісом та алое вера для більш поживного догляду за шкірою.',
        'description': 'Protecting Propolis Cream із лінійки LR Aloe Via підійде, коли шкірі потрібен більш поживний догляд.',
        'order': 11,
    },
    {
        'slug': 'lr-aloe-via-emergency-spray',
        'name': 'LR Aloe Via Emergency Spray',
        'series': 'LR Aloe Via',
        'purpose': 'Швидкий догляд',
        'volume': '400 мл',
        'country_of_origin': 'Німеччина',
        'image': 'image/upload/v1797703798/eva_lr_shop/products/lr-aloe-via-special-care.webp',
        'short_description': 'Спрей з алое вера та рослинними екстрактами для швидкого щоденного догляду.',
        'description': 'Emergency Spray із лінійки LR Aloe Via зручно тримати під рукою як швидкий засіб догляду.',
        'order': 12,
    },
]

ARTICLE_1_BODY = (
    'Почати можна з трьох засобів під різні потреби.\n\n'
    'Moisturising Concentrated Gel призначений для зволоження шкіри.\n\n'
    'Protecting Propolis Cream підійде, коли шкірі потрібен більш поживний догляд.\n\n'
    'Emergency Spray зручно тримати під рукою як швидкий засіб догляду.\n\n'
    'Перед першим використанням нанесіть трохи на невелику ділянку шкіри.'
)

ARTICLE_2_BODY = (
    'Спочатку очистіть шкіру від макіяжу та забруднень.\n\n'
    'Потім легкими дотиками нанесіть Racine Q10 Energy Eye Cream на зону навколо очей.\n\n'
    'Завершіть нічним кремом Racine Q10 Energy Night Cream на обличчя та шию.\n\n'
    'Головне в догляді це регулярність.'
)


def update_articles_and_products(apps, schema_editor):
    Category = apps.get_model('catalog', 'Category')
    Product = apps.get_model('catalog', 'Product')
    Article = apps.get_model('catalog', 'Article')

    aloe_cat, _ = Category.objects.get_or_create(
        slug='aloe-via',
        defaults={
            'name': 'LR Aloe Via - Догляд з Алое Вера',
            'order': 1,
            'is_active': True,
        },
    )

    created_products = []
    for item in ALOE_INDIVIDUAL_PRODUCTS:
        prod, _ = Product.objects.get_or_create(
            slug=item['slug'],
            defaults={
                'name': item['name'],
                'series': item['series'],
                'category': aloe_cat,
                'purpose': item['purpose'],
                'volume': item['volume'],
                'country_of_origin': item['country_of_origin'],
                'image': item['image'],
                'short_description': item['short_description'],
                'description': item['description'],
                'order': item['order'],
                'is_active': True,
            },
        )
        created_products.append(prod)

    article_1 = Article.objects.filter(
        title='З чого почати знайомство з лінійкою Aloe Via'
    ).first()
    if article_1:
        article_1.body = ARTICLE_1_BODY
        article_1.save(update_fields=['body'])
        article_1.related_products.set(created_products)

    article_2 = Article.objects.filter(
        title='Як вибудувати базовий вечірній догляд'
    ).first()
    if article_2:
        article_2.body = ARTICLE_2_BODY
        article_2.save(update_fields=['body'])


def noop_reverse(apps, schema_editor):
    pass


class Migration(migrations.Migration):

    dependencies = [
        ('catalog', '0007_article_cover_image_alter_article_image'),
    ]

    operations = [
        migrations.RunPython(update_articles_and_products, noop_reverse),
    ]
