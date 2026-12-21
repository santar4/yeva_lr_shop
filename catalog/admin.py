from django.contrib import admin

from .models import (
    Category,
    ConsultationRequest,
    Product,
    ProductImage,
    PromoBanner,
    PromoCampaign,
    Review,
    SiteSettings,
)


@admin.register(SiteSettings)
class SiteSettingsAdmin(admin.ModelAdmin):
    list_display = ('owner_full_name', 'email', 'phone')
    fieldsets = (
        ('Профіль власниці', {
            'fields': ('owner_short_name', 'owner_full_name', 'partner_status'),
        }),
        ('Медіа (Cloudinary)', {
            'fields': (
                'hero_portrait',
                'about_portrait',
                'hero_background',
                'partnership_background',
                'footer_background',
                'about_background',
                'blog_background',
                'faq_background',
            ),
        }),
        ('Юридичні дані ФОП', {
            'fields': ('fop_registration_details', 'fop_registration_address'),
        }),
        ('Контакти та соцмережі', {
            'fields': (
                'instagram_url',
                'instagram_handle',
                'tiktok_url',
                'tiktok_handle',
                'telegram_url',
                'telegram_handle',
                'email',
                'phone',
            ),
        }),
    )


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'order', 'is_active')
    prepopulated_fields = {'slug': ('name',)}
    list_editable = ('order', 'is_active')


@admin.register(PromoCampaign)
class PromoCampaignAdmin(admin.ModelAdmin):
    list_display = ('title', 'slug', 'badge', 'is_active')
    prepopulated_fields = {'slug': ('title',)}


@admin.register(PromoBanner)
class PromoBannerAdmin(admin.ModelAdmin):
    list_display = ('title', 'campaign', 'after_section', 'is_enabled', 'order')
    list_filter = ('after_section', 'is_enabled')
    list_editable = ('is_enabled', 'order')


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'series', 'category', 'sku', 'price', 'is_active', 'order')
    list_filter = ('category', 'is_active')
    search_fields = ('name', 'series', 'sku')
    prepopulated_fields = {'slug': ('name',)}
    filter_horizontal = ('promo_campaigns',)
    inlines = [ProductImageInline]


@admin.register(ConsultationRequest)
class ConsultationRequestAdmin(admin.ModelAdmin):
    list_display = ('name', 'topic', 'channel', 'contact_value', 'is_processed', 'created_at')
    list_filter = ('topic', 'channel', 'is_processed')
    search_fields = ('name', 'contact_value', 'note')


@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('author', 'series', 'rating', 'is_published', 'created_at')
    list_filter = ('is_published', 'rating')
    list_editable = ('is_published',)
