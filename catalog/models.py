from cloudinary.models import CloudinaryField
from django.conf import settings
from django.db import models
from django.urls import reverse


class SiteSettings(models.Model):
    owner_short_name = models.CharField('Коротке ім’я', max_length=120, default='Єва Таран')
    owner_full_name = models.CharField('Повне ім’я', max_length=180, default='Єва Віталіївна Таран')
    partner_status = models.CharField(
        'Статус партнерства',
        max_length=255,
        default='Незалежна партнерка LR Health & Beauty в Україні за договором співпраці',
    )
    hero_portrait = CloudinaryField(
        'Портрет Єви (Hero)',
        folder='eva_lr_shop/brand',
        blank=True,
        null=True,
    )
    about_portrait = CloudinaryField(
        'Портрет Єви (Про мене)',
        folder='eva_lr_shop/brand',
        blank=True,
        null=True,
    )
    hero_background = CloudinaryField(
        'Фон Секції 1 (Hero)',
        folder='eva_lr_shop/backgrounds',
        blank=True,
        null=True,
    )
    partnership_background = CloudinaryField(
        'Фон секції Партнерство',
        folder='eva_lr_shop/backgrounds',
        blank=True,
        null=True,
    )
    footer_background = CloudinaryField(
        'Фон футера (бізнес-зустріч)',
        folder='eva_lr_shop/backgrounds',
        blank=True,
        null=True,
    )
    about_background = CloudinaryField(
        'Фон секції Про мене',
        folder='eva_lr_shop/backgrounds',
        blank=True,
        null=True,
    )
    blog_background = CloudinaryField(
        'Фон секції Блог',
        folder='eva_lr_shop/backgrounds',
        blank=True,
        null=True,
    )
    faq_background = CloudinaryField(
        'Фон секції FAQ',
        folder='eva_lr_shop/backgrounds',
        blank=True,
        null=True,
    )
    fop_registration_details = models.CharField('Реєстраційні реквізити ФОП', max_length=255, blank=True)
    fop_registration_address = models.CharField('Юридична адреса', max_length=255, blank=True)
    instagram_url = models.URLField('Instagram URL', blank=True)
    instagram_handle = models.CharField('Instagram нік', max_length=100, blank=True)
    tiktok_url = models.URLField('TikTok URL', blank=True)
    tiktok_handle = models.CharField('TikTok нік', max_length=100, blank=True)
    telegram_url = models.URLField('Telegram URL', blank=True)
    telegram_handle = models.CharField('Telegram нік', max_length=100, blank=True)
    email = models.EmailField('Email', blank=True)
    phone = models.CharField('Телефон', max_length=50, blank=True)

    class Meta:
        verbose_name = 'Налаштування сайту'
        verbose_name_plural = 'Налаштування сайту'

    def __str__(self):
        return self.owner_full_name


class Category(models.Model):
    slug = models.SlugField('Слаг', unique=True)
    name = models.CharField('Назва', max_length=160)
    description = models.TextField('Опис', blank=True)
    accent = models.CharField('Акцент оформлення', max_length=32, default='ivory')
    image = CloudinaryField('Зображення', folder='eva_lr_shop/categories', blank=True, null=True)
    order = models.PositiveIntegerField('Порядок', default=0)
    is_active = models.BooleanField('Активна', default=True)

    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Категорія'
        verbose_name_plural = 'Категорії'

    def __str__(self):
        return self.name


class PromoCampaign(models.Model):
    slug = models.SlugField('Слаг', unique=True)
    title = models.CharField('Назва акції', max_length=180)
    badge = models.CharField('Бейдж', max_length=80, blank=True)
    description = models.TextField('Опис', blank=True)
    is_active = models.BooleanField('Активна', default=True)

    class Meta:
        verbose_name = 'Акція'
        verbose_name_plural = 'Акції'

    def __str__(self):
        return self.title


class PromoBanner(models.Model):
    AFTER_SECTION_CHOICES = [
        ('hero', 'Після Hero'),
        ('catalogPreview', 'Після вітрини каталогу'),
        ('categories', 'Після категорій'),
        ('aboutHome', 'Після блоку Про мене'),
        ('reviews', 'Після відгуків'),
        ('partnershipHome', 'Після блоку Партнерство'),
        ('blog', 'Після блогу'),
        ('faq', 'Після FAQ'),
    ]

    campaign = models.ForeignKey(
        PromoCampaign,
        on_delete=models.CASCADE,
        related_name='banners',
        verbose_name='Акція',
    )
    after_section = models.CharField('Після секції', max_length=40, choices=AFTER_SECTION_CHOICES)
    tag = models.CharField('Мітка', max_length=80)
    title = models.CharField('Заголовок', max_length=200)
    subtitle = models.TextField('Підзаголовок', blank=True)
    cta_label = models.CharField('Текст кнопки', max_length=120, default='Переглянути →')
    image = CloudinaryField('Фонове фото', folder='eva_lr_shop/banners', blank=True, null=True)
    is_enabled = models.BooleanField('Увімкнено', default=True)
    order = models.PositiveIntegerField('Порядок', default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Акційний банер'
        verbose_name_plural = 'Акційні банери'

    def __str__(self):
        return self.title


class Product(models.Model):
    slug = models.SlugField('Слаг', unique=True)
    name = models.CharField('Назва', max_length=220)
    series = models.CharField('Серія LR', max_length=120, blank=True)
    category = models.ForeignKey(
        Category,
        on_delete=models.PROTECT,
        related_name='products',
        verbose_name='Категорія',
    )
    promo_campaigns = models.ManyToManyField(
        PromoCampaign,
        blank=True,
        related_name='products',
        verbose_name='Акції',
    )
    purpose = models.CharField('Призначення', max_length=120, blank=True)
    badge = models.CharField('Бейдж', max_length=60, blank=True)
    sku = models.CharField('Артикул', max_length=60, blank=True, db_index=True)
    price = models.DecimalField('Ціна', max_digits=10, decimal_places=2, null=True, blank=True)
    promo_price = models.DecimalField('Акційна ціна', max_digits=10, decimal_places=2, null=True, blank=True)
    promo_gift = models.CharField('Подарунок за акцією', max_length=255, blank=True)
    promo_ends_at = models.DateField('Дата завершення акції', null=True, blank=True)
    volume = models.CharField('Об’єм / комплектація', max_length=80, blank=True)
    country_of_origin = models.CharField('Країна виробництва', max_length=80, blank=True)
    image = CloudinaryField('Основне фото', folder='eva_lr_shop/products', blank=True, null=True)
    video = CloudinaryField(
        'Відео товару (hover-прев’ю)',
        resource_type='video',
        folder='eva_lr_shop/products/videos',
        blank=True,
        null=True,
        help_text='Коротке відео без звуку (оптимізується Cloudinary автоматично). Показується при наведенні на картку.',
    )
    short_description = models.TextField('Короткий опис', blank=True)
    suitable_for = models.TextField(
        'Вам підійде, якщо (по пункту на рядок)',
        blank=True,
        help_text='До 3 коротких пунктів. Відображається на сторінці товару одразу під ціною.',
    )
    description = models.TextField('Повний опис', blank=True)
    description_edited_manually = models.BooleanField(
        'Опис відредаговано вручну',
        default=False,
        help_text='Якщо увімкнено, повторний імпорт із products.csv не перезаписує опис.',
    )
    ingredients = models.TextField('Склад (INCI / складники)', blank=True)
    allergens = models.TextField('Алергени', blank=True)
    usage = models.TextField('Спосіб застосування', blank=True)
    daily_dose = models.TextField('Добова доза', blank=True)
    warnings = models.TextField('Застереження', blank=True)
    needs_review = models.BooleanField('Потребує перевірки', default=False)
    review_note = models.CharField(
        'Примітка перевірки',
        max_length=255,
        blank=True,
        help_text='Наприклад: «перевірити» або «перевірити склад».',
    )
    is_active = models.BooleanField('Активний', default=True)
    order = models.PositiveIntegerField('Порядок', default=0)
    created_at = models.DateTimeField('Створено', auto_now_add=True)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Товар'
        verbose_name_plural = 'Товари'

    def __str__(self):
        return self.name

    def get_absolute_url(self):
        return reverse('product_detail', kwargs={'slug': self.slug})


class ProductImage(models.Model):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='gallery_images',
        verbose_name='Товар',
    )
    image = CloudinaryField('Фото галереї', folder='eva_lr_shop/products')
    alt = models.CharField('Alt-текст', max_length=200, blank=True)
    order = models.PositiveIntegerField('Порядок', default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Фото товару'
        verbose_name_plural = 'Галерея товару'

    def __str__(self):
        return self.alt or f'{self.product.name} #{self.pk}'


class ConsultationRequest(models.Model):
    TOPIC_CHOICES = [
        ('selection', 'Підбір продукції LR'),
        ('product', 'Питання щодо товару'),
        ('consultation', 'Персональна консультація'),
        ('order', 'Питання щодо замовлення'),
        ('partnership', 'Консультація щодо партнерства'),
        ('other', 'Інший запит'),
    ]
    CHANNEL_CHOICES = [
        ('instagram', 'Instagram Direct'),
        ('telegram', 'Telegram'),
        ('phone', 'Телефон'),
    ]

    topic = models.CharField('Тема', max_length=32, choices=TOPIC_CHOICES, default='consultation')
    name = models.CharField('Ім’я', max_length=120)
    channel = models.CharField('Спосіб зв’язку', max_length=20, choices=CHANNEL_CHOICES, default='instagram')
    contact_value = models.CharField('Контакт', max_length=160)
    note = models.TextField('Опис запиту', blank=True)
    context = models.CharField('Контекст звернення', max_length=255, blank=True)
    customer = models.ForeignKey(
        settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True,
        related_name='order_requests', verbose_name='Покупець',
    )
    order_quote = models.JSONField('Розрахунок замовлення', null=True, blank=True)
    order_delivery = models.JSONField('Доставка замовлення', null=True, blank=True)
    submission_id = models.UUIDField(null=True, unique=True, editable=False)
    submission_digest = models.CharField(max_length=64, blank=True, editable=False)
    notification_status = models.CharField(
        'Сповіщення в Telegram', max_length=12, blank=True, editable=False,
        choices=[('pending', 'Очікує'), ('sent', 'Надіслано'), ('failed', 'Не надіслано')],
    )
    created_at = models.DateTimeField('Створено', auto_now_add=True)
    is_processed = models.BooleanField('Опрацьовано', default=False)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Запит на консультацію'
        verbose_name_plural = 'Запити на консультацію'

    def __str__(self):
        return f'{self.name} ({self.get_topic_display()})'


class CustomerProfile(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    contact = models.CharField('Зручний месенджер або телефон', max_length=160, blank=True)


class CustomerAddress(models.Model):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    city = models.CharField('Місто', max_length=200)
    branch = models.CharField('Відділення або адреса', max_length=300)

    class Meta:
        ordering = ['-pk']
        constraints = [
            models.UniqueConstraint(fields=['user', 'city', 'branch'], name='unique_customer_address'),
        ]


class Review(models.Model):
    SOURCE_CHOICES = [
        ('site', 'Відгук на сайті'),
        ('instagram', 'Instagram'),
        ('telegram', 'Telegram'),
    ]

    author = models.CharField('Автор', max_length=120)
    series = models.CharField('Серія або товар', max_length=160, blank=True)
    review_type = models.CharField('Формат', max_length=60, default='Текст')
    source = models.CharField('Джерело', max_length=24, choices=SOURCE_CHOICES, default='site')
    source_url = models.URLField(
        'Посилання на оригінал (опційно)',
        blank=True,
        help_text='Необов’язкове посилання (наприклад, на Instagram). Якщо порожньо - кнопка не показується.',
    )
    rating = models.PositiveSmallIntegerField('Оцінка', default=5)
    text = models.TextField('Текст відгуку')
    photo = CloudinaryField('Фото відгуку', folder='eva_lr_shop/reviews', blank=True, null=True)
    video = CloudinaryField(
        'Відео відгуку',
        resource_type='video',
        folder='eva_lr_shop/reviews',
        blank=True,
        null=True,
    )
    submission_id = models.UUIDField(null=True, unique=True, editable=False)
    submission_digest = models.CharField(max_length=64, blank=True, editable=False)
    is_published = models.BooleanField('Опубліковано', default=False)
    created_at = models.DateTimeField('Створено', auto_now_add=True)

    class Meta:
        ordering = ['-created_at']
        verbose_name = 'Відгук'
        verbose_name_plural = 'Відгуки'

    def __str__(self):
        return f'{self.author} - {self.series or "Відгук"}'


class PartnerCountry(models.Model):
    name = models.CharField('Країна', max_length=120, unique=True)
    flag = models.CharField('Прапор (емодзі)', max_length=16, blank=True)
    min_order = models.CharField(
        'Мінімальне замовлення',
        max_length=80,
        blank=True,
        help_text='Залиште порожнім, якщо сума уточнюється індивідуально у Єви.',
    )
    is_default = models.BooleanField('Обрана за замовчуванням', default=False)
    is_active = models.BooleanField('Активна', default=True)
    order = models.PositiveIntegerField('Порядок', default=0)

    class Meta:
        ordering = ['order', 'name']
        verbose_name = 'Країна присутності LR'
        verbose_name_plural = 'Країни присутності LR'

    def __str__(self):
        return f'{self.flag} {self.name}'.strip()


class StarterSet(models.Model):
    slug = models.SlugField('Слаг', unique=True)
    title = models.CharField('Назва набору', max_length=180)
    price_label = models.CharField('Орієнтовна вартість', max_length=80, blank=True)
    subtitle = models.CharField('Підзаголовок / СП', max_length=160, blank=True)
    items_text = models.TextField(
        'Склад набору (кожен пункт з нового рядка)',
        blank=True,
    )
    image = CloudinaryField(
        'Офіційне фото LR (опційно)',
        folder='eva_lr_shop/starter_sets',
        blank=True,
        null=True,
        help_text='Додавайте лише офіційні фото LR. Якщо поле порожнє - картка відображається без фото.',
    )
    needs_verification = models.BooleanField(
        'Потребує перевірки складу/ціни перед публікацією',
        default=True,
    )
    is_active = models.BooleanField('Активний', default=True)
    order = models.PositiveIntegerField('Порядок', default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Стартовий набір'
        verbose_name_plural = 'Стартові набори'

    def __str__(self):
        return self.title


class QualityCertificate(models.Model):
    slug = models.SlugField('Слаг', unique=True)
    code = models.CharField('Назва сертифіката / перевірки', max_length=120)
    official_text = models.TextField(
        'Офіційний опис LR',
        blank=True,
        help_text='Вносьте лише текст із офіційних матеріалів LR. Якщо порожньо - відображається позначка для заповнення.',
    )
    is_active = models.BooleanField('Активний', default=True)
    order = models.PositiveIntegerField('Порядок', default=0)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Сертифікат якості LR'
        verbose_name_plural = 'Сертифікати якості LR'

    def __str__(self):
        return self.code


class Article(models.Model):
    title = models.CharField('Заголовок', max_length=220)
    rubric = models.CharField('Рубрика', max_length=120)
    image = CloudinaryField('Фото (картка в списку)', folder='eva_lr_shop/articles', blank=True, null=True)
    cover_image = CloudinaryField(
        'Обкладинка у вікні статті (горизонтальне фото)',
        folder='eva_lr_shop/articles',
        blank=True,
        null=True,
        help_text='Опційно: горизонтальне фото для шапки модального вікна. Якщо порожньо, використовується основне фото.',
    )
    body = models.TextField('Текст статті')
    related_products = models.ManyToManyField(
        Product,
        blank=True,
        related_name='articles',
        verbose_name='Пов’язані товари',
    )
    order = models.PositiveIntegerField('Порядок', default=0)
    is_published = models.BooleanField('Опубліковано', default=True)

    class Meta:
        ordering = ['order', 'id']
        verbose_name = 'Стаття (Нотатки Єви)'
        verbose_name_plural = 'Статті (Нотатки Єви)'

    def get_absolute_url(self):
        return reverse('article_detail', kwargs={'pk': self.pk})

    def __str__(self):
        return self.title
