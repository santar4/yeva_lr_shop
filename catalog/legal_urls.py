from django.urls import path

from .legal_views import analytics_preference, legal_page


urlpatterns = [
    path('seller/', legal_page, {'document': 'seller'}, name='legal_seller'),
    path('delivery/', legal_page, {'document': 'delivery'}, name='legal_delivery'),
    path('returns/', legal_page, {'document': 'returns'}, name='legal_returns'),
    path('privacy/', legal_page, {'document': 'privacy'}, name='legal_privacy'),
    path('privacy/analytics/', analytics_preference, name='analytics_preference'),
    path('terms/', legal_page, {'document': 'terms'}, name='legal_terms'),
]
