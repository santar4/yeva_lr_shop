from django.contrib.sitemaps.views import sitemap
from django.urls import path

from . import views
from .seo import robots_txt
from .sitemaps import sitemaps

urlpatterns = [
    path('', views.home, name='home'),
    path('catalog/', views.catalog_view, name='catalog'),
    path('product/<slug:slug>/', views.product_detail, name='product_detail'),
    path('care-finder/', views.care_finder, name='care_finder'),
    path('about/', views.about, name='about'),
    path('partnership/', views.partnership, name='partnership'),
    path('checkout/', views.checkout, name='checkout'),
    path('account/', views.account, name='account'),
    path('design-system/', views.design_system, name='design_system'),
    # API форм (CSRF + Turnstile + антиспам)
    path('api/np/cities/', views.np_cities, name='np_cities'),
    path('api/np/warehouses/', views.np_warehouses, name='np_warehouses'),
    path('api/cart/quote/', views.api_cart_quote, name='api_cart_quote'),
    path('api/consult/', views.api_consult_submit, name='api_consult_submit'),
    path('api/reviews/submit/', views.api_review_submit, name='api_review_submit'),
    # SEO
    path('sitemap.xml', sitemap, {'sitemaps': sitemaps}, name='django.contrib.sitemaps.views.sitemap'),
    path('robots.txt', robots_txt, name='robots_txt'),
]
