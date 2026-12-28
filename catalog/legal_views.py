from django.shortcuts import render

from .seo import build_seo_context


LEGAL_PAGES = {
    'seller': ('Інформація про продавця', 'Відомості про продавця та канали зв’язку.'),
    'delivery': ('Доставка й оплата', 'Способи доставки, підтвердження вартості й погодження оплати.'),
    'returns': ('Повернення та обмін', 'Як звернутися щодо повернення, обміну або недоліків товару.'),
    'privacy': ('Політика конфіденційності', 'Які дані обробляє сайт, для чого та як реалізувати свої права.'),
    'terms': ('Умови користування та продажу', 'Порядок подання запиту та погодження умов замовлення.'),
}


def legal_page(request, document):
    title, description = LEGAL_PAGES[document]
    seo = build_seo_context(request, 'legal')
    seo.update(title=f'{title} – Єва Таран', description=description, robots='index, follow')
    return render(request, 'legal/page.html', {
        'initial_page': 'legal',
        'legal_title': title,
        'legal_content': f'legal/{document}.html',
        'seo': seo,
    })
