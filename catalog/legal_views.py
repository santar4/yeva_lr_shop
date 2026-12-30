from django.conf import settings
from django.http import HttpResponseBadRequest
from django.shortcuts import redirect, render
from django.views.decorators.http import require_POST

from .seo import build_seo_context


LEGAL_PAGES = {
    'seller': (
        'Інформація про продавця',
        'Відомості про незалежну партнерку LR Health & Beauty в Україні Єву Таран, реквізити продавця та канали зв’язку для звернень.',
    ),
    'delivery': (
        'Доставка й оплата',
        'Способи доставки замовлень LR по Україні (Нова пошта, Укрпошта, адресна доставка), підтвердження вартості та погодження оплати.',
    ),
    'returns': (
        'Повернення та обмін',
        'Порядок звернення щодо повернення, обміну або недоліків товарів LR відповідно до Закону України «Про захист прав споживачів».',
    ),
    'privacy': (
        'Політика конфіденційності',
        'Які персональні дані обробляє сайт Єви Таран, які зовнішні сервіси використовуються та як реалізувати ваші права на захист даних.',
    ),
    'terms': (
        'Умови користування та продажу',
        'Порядок подання запиту на замовлення продукції LR через сайт, підтвердження умов, вартості, доставки та оплати перед покупкою.',
    ),
}


def legal_page(request, document):
    title, description = LEGAL_PAGES[document]
    seo = build_seo_context(request, 'legal', legal_title=title)
    seo.update(title=f'{title} – Єва Таран', description=description, robots='index, follow')
    return render(request, 'legal/page.html', {
        'initial_page': 'legal',
        'legal_title': title,
        'legal_content': f'legal/{document}.html',
        'seo': seo,
    })


@require_POST
def analytics_preference(request):
    choice = request.POST.get('analytics')
    if choice not in {'allow', 'withdraw'}:
        return HttpResponseBadRequest('Оберіть налаштування аналітики.')
    response = redirect('legal_privacy')
    if choice == 'allow':
        response.set_cookie(
            settings.ANALYTICS_CONSENT_COOKIE, 'yes', max_age=180 * 24 * 60 * 60,
            secure=request.is_secure(), httponly=True, samesite='Lax',
        )
    else:
        response.delete_cookie(settings.ANALYTICS_CONSENT_COOKIE, samesite='Lax')
    return response
