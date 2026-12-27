from django.db import migrations


INITIAL_ARTICLES = [
    {
        'title': 'З чого почати знайомство з лінійкою Aloe Via',
        'rubric': 'Огляд · LR Aloe Via',
        'image': 'image/upload/v1797703798/eva_lr_shop/products/lr-aloe-via-special-care.webp',
        'body': (
            'Почати можна з трьох засобів під різні потреби. '
            'Moisturising Concentrated Gel призначений для зволоження шкіри. '
            'Protecting Propolis Cream підійде, коли шкірі потрібен більш поживний догляд. '
            'Emergency Spray зручно тримати під рукою як швидкий засіб догляду. '
            'Перед першим використанням нанесіть трохи на невелику ділянку шкіри.'
        ),
        'related_slugs': ['lr-aloe-via-special-care'],
        'order': 1,
    },
    {
        'title': 'Як вибудувати базовий вечірній догляд',
        'rubric': 'Рутина · Вечірній догляд',
        'image': 'image/upload/v1797703802/eva_lr_shop/products/lr-zeitgard-racine-q10.webp',
        'body': (
            'Спочатку очистіть шкіру від макіяжу та забруднень. '
            'Потім легкими дотиками нанесіть Racine Q10 Energy Eye Cream на зону навколо очей. '
            'Завершіть нічним кремом Racine Q10 Energy Night Cream на обличчя та шию. '
            'Головне в догляді це регулярність.'
        ),
        'related_slugs': ['lr-zeitgard-racine-q10'],
        'order': 2,
    },
    {
        'title': 'Три прості щоденні звички для шкіри',
        'rubric': 'Lifestyle · Звички',
        'image': 'image/upload/v1797703803/eva_lr_shop/products/lr-5in1-beauty-elixir.webp',
        'body': (
            'Перша звичка: м’яко очищувати шкіру зранку та ввечері. '
            'Друга: зволожувати її щодня. '
            'Третя: вдень користуватися сонцезахисним засобом.'
        ),
        'related_slugs': [],
        'order': 3,
    },
    {
        'title': 'Як зорієнтуватися в основних категоріях LR',
        'rubric': 'Добірка · Каталог',
        'image': 'image/upload/v1797703800/eva_lr_shop/backgrounds/lr-super-omega-tulips.webp',
        'body': (
            'Aloe Via це догляд з алое вера, Zeitgard призначений для догляду за обличчям. '
            'У Lifetakt зібрані питні гелі та харчові добавки, а у Figuactiv коктейлі й супи. '
            'Якщо не знаєте, з чого почати, напишіть мені.'
        ),
        'related_slugs': [],
        'order': 4,
    },
    {
        'title': 'Як проходить особистий підбір засобів зі мною',
        'rubric': 'Консультація · Підбір',
        'image': 'image/upload/v1797703804/eva_lr_shop/products/lr-lifetakt-pro-balance.webp',
        'body': (
            'Ви залишаєте заявку на сайті. '
            'Я уточнюю, що вас цікавить і чим ви вже користуєтеся. '
            'Потім пропоную кілька варіантів, а ви вирішуєте, що замовляти.'
        ),
        'related_slugs': [],
        'order': 5,
    },
]


def seed_articles(apps, schema_editor):
    Article = apps.get_model('catalog', 'Article')
    Product = apps.get_model('catalog', 'Product')

    for item in INITIAL_ARTICLES:
        article, created = Article.objects.get_or_create(
            title=item['title'],
            defaults={
                'rubric': item['rubric'],
                'image': item['image'],
                'body': item['body'],
                'order': item['order'],
                'is_published': True,
            },
        )
        if created and item['related_slugs']:
            products = list(Product.objects.filter(slug__in=item['related_slugs']))
            if products:
                article.related_products.set(products)


def unseed_articles(apps, schema_editor):
    Article = apps.get_model('catalog', 'Article')
    titles = [item['title'] for item in INITIAL_ARTICLES]
    Article.objects.filter(title__in=titles).delete()


class Migration(migrations.Migration):

    dependencies = [
        ('catalog', '0005_article'),
    ]

    operations = [
        migrations.RunPython(seed_articles, unseed_articles),
    ]
