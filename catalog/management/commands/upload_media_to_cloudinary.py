from pathlib import Path

import cloudinary.uploader
from django.conf import settings
from django.core.management.base import BaseCommand, CommandError

from catalog.models import SiteSettings


UPLOAD_ASSETS = [
    ('eva-portrait-hero.webp', 'brand', 'hero_portrait'),
    ('eva-portrait-about.webp', 'brand', 'about_portrait'),
    ('hero-botanical-aloe.webp', 'backgrounds', 'hero_background'),
    ('lr-aloe-via-special-care.webp', 'products', None),
    ('lr-business-meeting.webp', 'backgrounds', 'partnership_background'),
    ('lr-business-meeting.webp', 'backgrounds', 'footer_background'),
    ('lr-mind-master-gold.webp', 'backgrounds', 'about_background'),
    ('lr-super-omega-tulips.webp', 'backgrounds', 'blog_background'),
    ('lr-aloe-vera-drinking-gel.webp', 'backgrounds', 'faq_background'),
    ('lr-aloe-via-christmas-box.webp', 'products', None),
    ('lr-zeitgard-racine-q10.webp', 'products', None),
    ('lr-5in1-beauty-elixir.webp', 'products', None),
    ('lr-figu-active.webp', 'products', None),
    ('lr-lifetakt-pro-balance.webp', 'products', None),
    ('lr-super-omega-roses.webp', 'products', None),
]


class Command(BaseCommand):
    help = 'Завантажує всі локальні WebP-зображення з catalog/static/img/ у Cloudinary та зберігає посилання в SiteSettings.'

    def handle(self, *args, **options):
        if not (settings.CLOUDINARY_CLOUD_NAME and settings.CLOUDINARY_API_KEY and settings.CLOUDINARY_API_SECRET):
            raise CommandError(
                'Задайте CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY та CLOUDINARY_API_SECRET у файлі .env перед запуском.'
            )

        img_dir = Path(settings.BASE_DIR) / 'catalog' / 'static' / 'img'
        base_folder = getattr(settings, 'CLOUDINARY_FOLDER', 'eva_lr_shop')
        site_settings, _ = SiteSettings.objects.get_or_create(pk=1)

        uploaded_cache = {}
        for filename, subfolder, settings_field in UPLOAD_ASSETS:
            file_path = img_dir / filename
            if not file_path.exists():
                self.stdout.write(self.style.WARNING(f'Пропущено (файл не знайдено): {filename}'))
                continue

            public_id = f'{base_folder}/{subfolder}/{file_path.stem}'
            if public_id not in uploaded_cache:
                result = cloudinary.uploader.upload(
                    str(file_path),
                    public_id=public_id,
                    overwrite=True,
                    resource_type='image',
                    format='webp',
                )
                uploaded_cache[public_id] = result
                self.stdout.write(self.style.SUCCESS(f'Завантажено: {filename} -> {result["secure_url"]}'))

            if settings_field:
                setattr(site_settings, settings_field, uploaded_cache[public_id]['public_id'])

        site_settings.save()
        self.stdout.write(self.style.SUCCESS('SiteSettings оновлено посиланнями Cloudinary.'))
