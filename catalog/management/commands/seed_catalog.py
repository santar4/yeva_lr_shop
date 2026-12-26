from django.conf import settings
from django.core.management.base import BaseCommand

from catalog.models import (
    Category,
    PartnerCountry,
    Product,
    ProductImage,
    PromoBanner,
    PromoCampaign,
    QualityCertificate,
    StarterSet,
)


class Command(BaseCommand):
    help = 'Наповнює БД початковими категоріями, акціями та 8 хітами LR із прив’язкою до Cloudinary.'

    def handle(self, *args, **options):
        folder = getattr(settings, 'CLOUDINARY_FOLDER', 'eva_lr_shop')

        categories_data = [
            {
                'slug': 'aloe-via',
                'name': 'LR Aloe Via - Догляд з Алое Вера',
                'description': '44 товари: серія Aloe Fermented, обличчя, тіло, волосся, діти, чоловіки, спецдогляд',
                'accent': 'sage',
                'image': f'{folder}/products/lr-aloe-via-special-care',
                'order': 1,
            },
            {
                'slug': 'zeitgard',
                'name': 'LR Zeitgard - Догляд за обличчям та Anti-Age',
                'description': '23 товари: Beauty Diamonds, Serox, Powerlift, сироватки, нічні маски',
                'accent': 'blush',
                'image': f'{folder}/products/lr-zeitgard-racine-q10',
                'order': 2,
            },
            {
                'slug': 'drinking-gels',
                'name': 'LR Lifetakt - Питні гелі Aloe Vera',
                'description': 'LR Health Mission: Honey, Peach, Immune Plus, Sivera, Active Freedom',
                'accent': 'sage',
                'image': f'{folder}/backgrounds/lr-aloe-vera-drinking-gel',
                'order': 3,
            },
            {
                'slug': 'vitamins-5in1',
                'name': 'LR Lifetakt - Вітаміни, мінерали та 5в1',
                'description': 'ProBalance, Mind Master, Super Omega, Vita Active, Colostrum, 5in1 Beauty Elixir',
                'accent': 'parchment',
                'image': f'{folder}/backgrounds/lr-super-omega-tulips',
                'order': 4,
            },
            {
                'slug': 'figuactiv',
                'name': 'LR Figuactiv - Програма Body Mission',
                'description': '13 товарів: коктейлі, супи, ягідний боул, набори на 1 і 3 місяці',
                'accent': 'ivory',
                'image': f'{folder}/products/lr-figu-active',
                'order': 5,
            },
            {
                'slug': 'microsilver-sets',
                'name': 'LR Microsilver Plus та сезонні набори',
                'description': 'Спецдогляд із мікросріблом + лімітовані колекції й акційні набори місяця',
                'accent': 'blush',
                'image': f'{folder}/products/lr-aloe-via-christmas-box',
                'order': 6,
            },
        ]

        cat_map = {}
        for item in categories_data:
            cat, _ = Category.objects.update_or_create(
                slug=item['slug'],
                defaults={
                    'name': item['name'],
                    'description': item['description'],
                    'accent': item['accent'],
                    'image': item['image'],
                    'order': item['order'],
                    'is_active': True,
                },
            )
            cat_map[cat.slug] = cat

        campaigns_data = [
            {
                'slug': 'new-year',
                'title': 'Новорічні товари',
                'badge': 'Новорічна акція',
                'description': 'Святкові ідеї догляду та сезонні пропозиції з асортименту LR - актуальну наявність і ціни уточнюємо при оформленні.',
            },
            {
                'slug': 'winter-sets',
                'title': 'Зимові набори догляду',
                'badge': 'Сезонна пропозиція',
                'description': 'Комплексні підбірки засобів для щоденного зимового догляду за шкірою обличчя й тіла.',
            },
        ]

        camp_map = {}
        for item in campaigns_data:
            camp, _ = PromoCampaign.objects.update_or_create(
                slug=item['slug'],
                defaults={
                    'title': item['title'],
                    'badge': item['badge'],
                    'description': item['description'],
                    'is_active': True,
                },
            )
            camp_map[camp.slug] = camp

        banners_data = [
            {
                'campaign': camp_map['new-year'],
                'after_section': 'catalogPreview',
                'tag': 'Новорічна акція',
                'title': 'Святкові пропозиції та подарунки з каталогу LR',
                'subtitle': 'Добірка засобів і наборів до зимових свят. Наявність і вартість уточнюємо під час замовлення.',
                'cta_label': 'Перейти до новорічних товарів →',
                'image': f'{folder}/products/lr-aloe-via-christmas-box',
                'order': 1,
            },
            {
                'campaign': camp_map['winter-sets'],
                'after_section': 'aboutHome',
                'tag': 'Сезонна добірка',
                'title': 'Зимові набори для обличчя та тіла',
                'subtitle': 'Продумані поєднання засобів для щоденного догляду в холодний сезон.',
                'cta_label': 'Дивитися акційні набори →',
                'image': f'{folder}/products/lr-super-omega-roses',
                'order': 2,
            },
        ]

        for b in banners_data:
            PromoBanner.objects.update_or_create(
                campaign=b['campaign'],
                after_section=b['after_section'],
                defaults={
                    'tag': b['tag'],
                    'title': b['title'],
                    'subtitle': b['subtitle'],
                    'cta_label': b['cta_label'],
                    'image': b['image'],
                    'is_enabled': True,
                    'order': b['order'],
                },
            )

        products_data = [
            {
                'slug': 'lr-aloe-via-special-care',
                'name': 'LR Aloe Via - Набір Aloe Vera Special Care / Fermented',
                'series': 'LR Aloe Via',
                'category': cat_map['aloe-via'],
                'purpose': 'Щоденний догляд',
                'badge': 'Хіт продажів',
                'image': f'{folder}/products/lr-aloe-via-special-care',
                'gallery': [],
                'campaigns': ['new-year', 'winter-sets'],
                'short_description': 'Базовий набір догляду за шкірою з лінійки LR Aloe Via. Точна комплектація, артикул та ціна уточнюються за актуальним каталогом LR.',
                'description': 'Комплексний набір засобів лінійки LR Aloe Via для щоденного догляду за шкірою. Повний склад (INCI) та спосіб застосування вказані на офіційній упаковці виробника.',
                'order': 1,
            },
            {
                'slug': 'lr-zeitgard-face',
                'name': 'LR Zeitgard - Догляд за обличчям (Beauty Diamonds / Serox / Powerlift / Racine Q10)',
                'series': 'LR Zeitgard',
                'category': cat_map['zeitgard'],
                'purpose': 'Живлення та догляд',
                'badge': 'Хіт продажів',
                'image': f'{folder}/products/lr-zeitgard-racine-q10',
                'gallery': [],
                'campaigns': ['new-year', 'winter-sets'],
                'short_description': 'Об’єднана категорія засобів догляду за шкірою обличчя LR Zeitgard (Beauty Diamonds, Serox, Powerlift, Racine Q10).',
                'description': 'Засоби для щоденного догляду за обличчям лінійки LR Zeitgard. Підбір конкретної серії, актуальні ціни та повний склад (INCI) уточнюються за офіційним каталогом LR.',
                'order': 2,
            },
            {
                'slug': 'lr-lifetakt-aloe-drinking-gel',
                'name': 'LR Lifetakt - Питний гель Aloe Vera (Immune Plus / Honey / Peach / Sivera / Freedom)',
                'series': 'LR Lifetakt',
                'category': cat_map['drinking-gels'],
                'purpose': 'Щоденний раціон',
                'badge': 'Хіт продажів',
                'image': f'{folder}/backgrounds/lr-aloe-vera-drinking-gel',
                'gallery': [],
                'campaigns': ['new-year'],
                'short_description': 'Питні гелі Aloe Vera серії LR Lifetakt для доповнення щоденного раціону. Не є лікарським засобом.',
                'description': 'Питні гелі LR Lifetakt у доступних варіантах лінійки. Не є лікарським засобом. Склад та рекомендації щодо споживання зазначені на офіційній етикетці виробника.',
                'order': 3,
            },
            {
                'slug': 'lr-lifetakt-probalance',
                'name': 'LR Lifetakt - ProBalance (мінеральний комплекс)',
                'series': 'LR Lifetakt',
                'category': cat_map['vitamins-5in1'],
                'purpose': 'Щоденний раціон',
                'badge': 'Хіт продажів',
                'image': f'{folder}/products/lr-lifetakt-pro-balance',
                'gallery': [],
                'campaigns': [],
                'short_description': 'Дієтична добавка з мінералами у таблетках для доповнення щоденного раціону. Не є лікарським засобом.',
                'description': 'LR Lifetakt ProBalance - мінеральний комплекс для щоденного раціону. Не є лікарським засобом. Повний склад та рекомендації щодо споживання вказані на офіційній етикетці.',
                'order': 4,
            },
            {
                'slug': 'lr-lifetakt-mind-master',
                'name': 'LR Lifetakt - Mind Master (Formula Green / Gold)',
                'series': 'LR Lifetakt',
                'category': cat_map['vitamins-5in1'],
                'purpose': 'Щоденний раціон',
                'badge': 'Хіт продажів',
                'image': f'{folder}/backgrounds/lr-mind-master-gold',
                'gallery': [],
                'campaigns': [],
                'short_description': 'Функціональний напій LR Lifetakt у варіантах Formula Green та Formula Gold для щоденного раціону. Не є лікарським засобом.',
                'description': 'LR Lifetakt Mind Master - напій для доповнення щоденного раціону у варіантах Formula Green та Formula Gold. Не є лікарським засобом. Склад наведено на етикетці виробника.',
                'order': 5,
            },
            {
                'slug': 'lr-lifetakt-super-omega',
                'name': 'LR Lifetakt - Super Omega (комплекс Омега-3)',
                'series': 'LR Lifetakt',
                'category': cat_map['vitamins-5in1'],
                'purpose': 'Щоденний раціон',
                'badge': 'Хіт продажів',
                'image': f'{folder}/backgrounds/lr-super-omega-tulips',
                'gallery': [f'{folder}/products/lr-super-omega-roses'],
                'campaigns': ['winter-sets'],
                'short_description': 'Комплекс Омега-3 у капсулах із серії LR Lifetakt для доповнення щоденного раціону. Не є лікарським засобом.',
                'description': 'LR Lifetakt Super Omega - дієтична добавка у капсулах. Не є лікарським засобом. Точний склад та рекомендації щодо споживання вказані на офіційній етикетці LR.',
                'order': 6,
            },
            {
                'slug': 'lr-lifetakt-beauty-elixir',
                'name': 'LR Lifetakt - 5in1 Beauty Elixir (Еліксир краси 5в1)',
                'series': 'LR Lifetakt',
                'category': cat_map['vitamins-5in1'],
                'purpose': 'Комплексний догляд',
                'badge': 'Акцент UA',
                'image': f'{folder}/products/lr-5in1-beauty-elixir',
                'gallery': [],
                'campaigns': ['new-year', 'winter-sets'],
                'short_description': 'Питні ампули серії LR Lifetakt для доповнення щоденного б’юті-раціону. Не є лікарським засобом.',
                'description': 'LR Lifetakt 5in1 Beauty Elixir - формат питних шотів для щоденного раціону. Не є лікарським засобом. Повний склад та рекомендації вказані на офіційній упаковці виробника.',
                'order': 7,
            },
            {
                'slug': 'lr-figuactiv-body-mission',
                'name': 'LR Figuactiv - Body Mission (коктейлі, супи та програма розумного харчування)',
                'series': 'LR Figuactiv',
                'category': cat_map['figuactiv'],
                'purpose': 'Щоденний раціон',
                'badge': 'Хіт продажів',
                'image': f'{folder}/products/lr-figu-active',
                'gallery': [],
                'campaigns': ['winter-sets'],
                'short_description': 'Коктейлі, супи, пластівці та набори LR Figuactiv для зручного контролю раціону. Не є лікарським засобом.',
                'description': 'LR Figuactiv - лінійка продуктів для заміни окремих прийомів їжі та зручного планування раціону. Не є лікарським засобом. Склад та харчова цінність вказані на офіційній упаковці.',
                'order': 8,
            },
        ]

        for item in products_data:
            prod, _ = Product.objects.update_or_create(
                slug=item['slug'],
                defaults={
                    'name': item['name'],
                    'series': item['series'],
                    'category': item['category'],
                    'purpose': item['purpose'],
                    'badge': item['badge'],
                    'image': item['image'],
                    'short_description': item['short_description'],
                    'description': item['description'],
                    'is_active': True,
                    'order': item['order'],
                },
            )
            prod.promo_campaigns.set([camp_map[c] for c in item['campaigns']])

            if item['gallery'] and not prod.gallery_images.exists():
                for idx, public_id in enumerate(item['gallery'], start=1):
                    ProductImage.objects.create(
                        product=prod,
                        image=public_id,
                        alt=prod.name,
                        order=idx,
                    )
            elif not item['gallery']:
                prod.gallery_images.filter(
                    image__icontains='lr-aloe-via-christmas-box'
                ).delete()

        countries_data = [
            ('Україна', '🇺🇦', '2 999 грн', True, 1),
            ('Албанія', '🇦🇱', '9 990 лек', False, 2),
            ('Австрія', '🇦🇹', '', False, 3),
            ('Бельгія', '🇧🇪', '139,90 €', False, 4),
            ('Болгарія', '🇧🇬', '79 € / 154,51 BGN', False, 5),
            ('Велика Британія', '🇬🇧', '200 £', False, 6),
            ('Греція', '🇬🇷', '', False, 7),
            ('Данія', '🇩🇰', '799 DKK', False, 8),
            ('Іспанія', '🇪🇸', '60 €', False, 9),
            ('Італія', '🇮🇹', '180 €', False, 10),
            ('Казахстан', '🇰🇿', '32 500 ₸', False, 11),
            ('Кіпр', '🇨🇾', '99 €', False, 12),
            ('Ліхтенштейн', '🇱🇮', '', False, 13),
            ('Люксембург', '🇱🇺', '139,90 €', False, 14),
            ('Нідерланди', '🇳🇱', '139,90 €', False, 15),
            ('Німеччина', '🇩🇪', '120 €', False, 16),
            ('Норвегія', '🇳🇴', '999 NOK', False, 17),
            ('Польща', '🇵🇱', '330 zł', False, 18),
            ('Португалія', '🇵🇹', '60 €', False, 19),
            ('Південна Корея', '🇰🇷', '', False, 20),
            ('Румунія', '🇷🇴', '350 RON', False, 21),
            ('Сенегал', '🇸🇳', '', False, 22),
            ('Словаччина', '🇸🇰', '109 €', False, 23),
            ('Туреччина', '🇹🇷', '1 799 TL', False, 24),
            ('Угорщина', '🇭🇺', '25 000 Ft', False, 25),
            ('Фінляндія', '🇫🇮', '', False, 26),
            ('Франція', '🇫🇷', '35 €', False, 27),
            ('Чехія', '🇨🇿', '2 200 Kč', False, 28),
            ('Швейцарія', '🇨🇭', '149,90 CHF', False, 29),
            ('Швеція', '🇸🇪', '999 kr', False, 30),
        ]
        for name, flag, min_order, is_default, order in countries_data:
            PartnerCountry.objects.update_or_create(
                name=name,
                defaults={
                    'flag': flag,
                    'min_order': min_order,
                    'is_default': is_default,
                    'is_active': True,
                    'order': order,
                },
            )

        starter_sets_data = [
            {
                'slug': 'anti-age-peach',
                'title': 'ANTI-AGE Персик',
                'price_label': '6 515 грн',
                'subtitle': '245 СП + 25 СП у подарунок',
                'items_text': '\n'.join([
                    'Алое вера з персиком - 3 x 1 000 мл',
                    'Mind Master Formula Gold - 5 x 500 мл',
                    'SuperOmega - 60 капсул',
                    'ProBalance - 360 таблеток',
                ]),
                'order': 1,
            },
            {
                'slug': 'immune-plus-set',
                'title': 'Набір Immune Plus',
                'price_label': '5 359 грн',
                'subtitle': '250 СП',
                'items_text': '\n'.join([
                    'Алое вера Immune Plus - 3 x 1 000 мл',
                    'Colostrum - 60 капсул',
                    'Cistus Incanus - 60 капсул',
                    'Vita Active - 150 мл',
                ]),
                'order': 2,
            },
            {
                'slug': 'detox-set',
                'title': 'DETOX',
                'price_label': '5 189 грн',
                'subtitle': 'Оновлений склад із протеїном',
                'items_text': '\n'.join([
                    'Алое вера з персиком - 3 x 1 000 мл',
                    'LR FIGUACTIVE - 2 продукти на вибір',
                    'Protein Power',
                    'Шейкер LR',
                ]),
                'order': 3,
            },
        ]
        for s in starter_sets_data:
            StarterSet.objects.get_or_create(
                slug=s['slug'],
                defaults={
                    'title': s['title'],
                    'price_label': s['price_label'],
                    'subtitle': s['subtitle'],
                    'items_text': s['items_text'],
                    'needs_verification': True,
                    'is_active': True,
                    'order': s['order'],
                },
            )

        certificates_data = [
            (
                'sgs-fssc-22000',
                'SGS FSSC 22000',
                'Міжнародно визнана система сертифікації менеджменту безпечності харчових продуктів (Food Safety System Certification). Підтверджує, що виробництво, переробка та контроль дієтичних добавок і харчових продуктів LR відповідають суворим міжнародним вимогам гігієни та безпеки.',
                1,
            ),
            (
                'sgs-institut-fresenius',
                'SGS Institut Fresenius',
                'Один із провідних незалежних європейських інститутів лабораторного контролю та аналітики. Проводить регулярні незалежні перевірки якості, чистоти сировини та стабільності виробничих процесів для окремих ключових лінійок LR (зокрема питних гелів Aloe Vera).',
                2,
            ),
            (
                'iasc',
                'IASC',
                'International Aloe Science Council (Міжнародна наукова рада з алое) - незалежна наукова організація, яка сертифікує продукцію з алое вера. Знак IASC на відповідних продуктах LR підтверджує контроль вмісту, чистоти та якості сировини алое вера у складі.',
                3,
            ),
            (
                'dermatest',
                'Dermatest',
                'Незалежний німецький інститут дерматологічних досліджень, який тестує косметичні засоби на сумісність зі шкірою та безпечність. Підтверджує дерматологічний контроль відповідних косметичних лінійок LR Health & Beauty.',
                4,
            ),
            (
                'friend-of-the-sea',
                'Friend of the Sea',
                'Міжнародний стандарт сертифікації продуктів, що підтримують відповідальне рибальство та збереження морських екосистем. Застосовується до відповідних продуктів LR із морською сировиною (зокрема джерел омега-3 жирних кислот).',
                5,
            ),
            (
                'zahnmaennchen',
                'Zahnmännchen',
                'Офіційний знак міжнародної асоціації Toothfriendly International («Дружній до зубів»). Присвоюється продуктам, які пройшли незалежні випробування та підтверджені як безпечні для зубної емалі.',
                6,
            ),
        ]
        for slug, code, official_text, order in certificates_data:
            cert, created = QualityCertificate.objects.get_or_create(
                slug=slug,
                defaults={
                    'code': code,
                    'official_text': official_text,
                    'is_active': True,
                    'order': order,
                },
            )
            if not created and not cert.official_text.strip():
                cert.official_text = official_text
                cert.save(update_fields=['official_text'])

        self.stdout.write(
            self.style.SUCCESS(
                f'Сидинг завершено: категорій={Category.objects.count()}, '
                f'товарів={Product.objects.count()}, акцій={PromoCampaign.objects.count()}, '
                f'країн={PartnerCountry.objects.count()}, наборів={StarterSet.objects.count()}, '
                f'сертифікатів={QualityCertificate.objects.count()}.'
            )
        )
