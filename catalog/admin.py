from django.contrib import admin
from django.utils.html import format_html

from .models import (
    Article,
    Category,
    ConsultationRequest,
    PartnerCountry,
    Product,
    ProductImage,
    PromoBanner,
    PromoCampaign,
    QualityCertificate,
    Review,
    SiteSettings,
    StarterSet,
)
from .services.delivery import delivery_summary
from .services.pricing import order_summary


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
    list_display = (
        'sku',
        'name',
        'series',
        'category',
        'volume',
        'price',
        'promo_price',
        'promo_ends_at',
        'needs_review',
        'is_active',
        'order',
    )
    list_filter = ('category', 'series', 'is_active', 'needs_review', 'description_edited_manually')
    search_fields = ('name', 'series', 'sku', 'review_note')
    prepopulated_fields = {'slug': ('name',)}
    filter_horizontal = ('promo_campaigns',)
    inlines = [ProductImageInline]

    def save_model(self, request, obj, form, change):
        if change and ('description' in form.changed_data or 'short_description' in form.changed_data):
            obj.description_edited_manually = True
        super().save_model(request, obj, form, change)


@admin.register(ConsultationRequest)
class ConsultationRequestAdmin(admin.ModelAdmin):
    list_display = ('name', 'topic', 'channel', 'contact_value', 'is_processed', 'created_at')
    list_filter = ('topic', 'channel', 'is_processed', 'notification_status')
    search_fields = ('name', 'contact_value', 'note')
    exclude = ('order_quote', 'order_delivery')
    readonly_fields = ('delivery_details', 'order_details', 'notification_status')

    @admin.display(description='Доставка замовлення')
    def delivery_details(self, obj):
        if not obj or not obj.order_delivery:
            return '—'
        return format_html('<div style="white-space: pre-wrap">{}</div>', delivery_summary(obj.order_delivery))

    @admin.display(description='Розрахунок замовлення')
    def order_details(self, obj):
        if not obj or not obj.order_quote:
            return '—'
        return format_html('<div style="white-space: pre-wrap">{}</div>', order_summary(obj.order_quote))



@admin.register(Review)
class ReviewAdmin(admin.ModelAdmin):
    list_display = ('author', 'series', 'source', 'rating', 'is_published', 'created_at')
    list_filter = ('is_published', 'source', 'rating')
    list_editable = ('is_published',)
    fields = ('author', 'series', 'source', 'source_url', 'rating', 'text', 'is_published')


@admin.register(PartnerCountry)
class PartnerCountryAdmin(admin.ModelAdmin):
    list_display = ('flag', 'name', 'min_order', 'is_default', 'is_active', 'order')
    list_editable = ('min_order', 'is_default', 'is_active', 'order')
    search_fields = ('name', 'min_order')


@admin.register(StarterSet)
class StarterSetAdmin(admin.ModelAdmin):
    list_display = ('title', 'price_label', 'subtitle', 'needs_verification', 'is_active', 'order')
    list_editable = ('price_label', 'needs_verification', 'is_active', 'order')
    prepopulated_fields = {'slug': ('title',)}


@admin.register(QualityCertificate)
class QualityCertificateAdmin(admin.ModelAdmin):
    list_display = ('code', 'is_active', 'order')
    list_editable = ('is_active', 'order')
    prepopulated_fields = {'slug': ('code',)}


@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ('title', 'rubric', 'order', 'is_published')
    list_editable = ('order', 'is_published')
    list_filter = ('is_published', 'rubric')
    search_fields = ('title', 'rubric', 'body')
    filter_horizontal = ('related_products',)
