import html
import json
import logging

from django.http import JsonResponse
from django.shortcuts import get_object_or_404, render
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_GET, require_POST

from .models import ConsultationRequest, CustomerAddress, Product, Review
from .seo import build_seo_context
from .services import novaposhta
from .services.delivery import delivery_summary, parse_delivery
from .services.pricing import UnavailableCartProducts, order_summary, price_cart
from .services.security import get_client_ip, is_rate_limited, verify_turnstile
from .services.telegram import send_manager_notification


logger = logging.getLogger(__name__)


def _render_page(request, template_name, initial_page, extra=None, product=None):
    context = {
        'initial_page': initial_page,
        'selected_product_id': '',
        'initial_category': request.GET.get('category', ''),
        'initial_tab': request.GET.get('tab', ''),
        'seo': build_seo_context(request, initial_page, product=product),
    }
    if extra:
        context.update(extra)
    return render(request, template_name, context)


def home(request):
    return _render_page(request, 'home.html', 'home')


def catalog_view(request):
    return _render_page(request, 'catalog.html', 'catalog')


def product_detail(request, slug):
    product_obj = get_object_or_404(
        Product.objects.select_related('category'), slug=slug, is_active=True, category__is_active=True,
    )
    return _render_page(
        request,
        'product_detail.html',
        'product',
        extra={'selected_product_id': slug},
        product=product_obj,
    )


def care_finder(request):
    return _render_page(request, 'care_finder.html', 'care-finder')


def about(request):
    return _render_page(request, 'about.html', 'about')


def partnership(request):
    return _render_page(request, 'partnership.html', 'partnership')


@never_cache
def checkout(request):
    user = request.user
    checkout_customer = None
    if user.is_authenticated:
        checkout_customer = {
            'firstName': user.first_name, 'lastName': user.last_name, 'email': user.email,
            'addresses': list(CustomerAddress.objects.filter(user=user).values('city', 'branch')[:10]),
        }
    return _render_page(request, 'checkout.html', 'checkout', {'checkout_customer': checkout_customer})


def design_system(request):
    return _render_page(request, 'design_system.html', 'design-system')


def _parse_json_body(request):
    try:
        return json.loads(request.body.decode('utf-8'))
    except (UnicodeDecodeError, json.JSONDecodeError):
        return None


NP_UNAVAILABLE_MESSAGE = 'Сервіс Нової пошти тимчасово недоступний. Введіть адресу вручну.'


def _np_response(what, func, *args):
    """Спільна обгортка для np_cities / np_warehouses.

    200 {"items": [...]}                      — успіх (у т.ч. із запасного кешу)
    503 {"error", "items": [], "manual": true} — НП недоступна, checkout.js вмикає npManual
    """
    try:
        items = func(*args)
    except novaposhta.NovaPoshtaUnavailable as exc:
        retry_after = exc.retry_after or 30
        logger.warning('Nova Poshta %s unavailable (%s)', what, type(exc).__name__)
    except novaposhta.NovaPoshtaError as exc:
        retry_after = 60
        logger.warning('Nova Poshta %s error (%s)', what, type(exc).__name__)
    except Exception:
        retry_after = 60
        logger.exception('Nova Poshta %s unexpected failure', what)
    else:
        response = JsonResponse({'items': items})
        # повторний той самий запит у межах сесії браузер віддасть сам
        response['Cache-Control'] = 'private, max-age=600'
        return response

    response = JsonResponse(
        {'error': NP_UNAVAILABLE_MESSAGE, 'items': [], 'manual': True, 'retry_after': retry_after},
        status=503,
    )
    response['Retry-After'] = str(retry_after)
    response['Cache-Control'] = 'no-store'
    return response


@require_GET
def np_cities(request):
    if is_rate_limited(request, 'np', limit=120, window_seconds=60):
        return JsonResponse({'error': 'Забагато запитів.', 'items': [], 'retry_after': 60}, status=429)
    return _np_response('cities', novaposhta.search_cities, request.GET.get('q', ''))


@require_GET
def np_warehouses(request):
    if is_rate_limited(request, 'np', limit=120, window_seconds=60):
        return JsonResponse({'error': 'Забагато запитів.', 'items': [], 'retry_after': 60}, status=429)
    kind = 'postomat' if request.GET.get('type') == 'postomat' else 'branch'
    return _np_response(
        'warehouses', novaposhta.search_warehouses,
        request.GET.get('settlement_ref', ''), request.GET.get('q', ''), kind,
    )


@require_POST
@never_cache
def api_cart_quote(request):
    data = _parse_json_body(request)
    try:
        quote = price_cart(data.get('items') if isinstance(data, dict) else None)
    except UnavailableCartProducts as exc:
        return JsonResponse({'ok': False, 'error': str(exc), 'unavailable': exc.slugs}, status=400)
    except ValueError as exc:
        return JsonResponse({'ok': False, 'error': str(exc)}, status=400)
    return JsonResponse({'ok': True, 'quote': quote})


@require_POST
def api_consult_submit(request):
    data = _parse_json_body(request)
    if not isinstance(data, dict):
        return JsonResponse({'ok': False, 'error': 'Некоректний формат запиту.'}, status=400)

    # Honeypot anti-spam
    if str(data.get('website', '')).strip():
        return JsonResponse({'ok': False, 'error': 'Запит відхилено.'}, status=400)

    # Rate limit
    if is_rate_limited(request, scope='consult', limit=6, window_seconds=600):
        return JsonResponse(
            {'ok': False, 'error': 'Занадто багато запитів. Спробуйте через кілька хвилин.'},
            status=429,
        )

    # Cloudflare Turnstile
    turnstile_ok, turnstile_err = verify_turnstile(
        str(data.get('cf_turnstile_response', '')).strip(),
        remote_ip=get_client_ip(request),
    )
    if not turnstile_ok:
        return JsonResponse({'ok': False, 'error': turnstile_err}, status=400)

    # Personal data consent
    if not data.get('privacy_consent'):
        return JsonResponse(
            {'ok': False, 'error': 'Необхідна згода на обробку персональних даних.'},
            status=400,
        )

    topic = str(data.get('topic', 'consultation')).strip()
    valid_topics = {choice[0] for choice in ConsultationRequest.TOPIC_CHOICES}
    if topic not in valid_topics:
        topic = 'consultation'

    channel = str(data.get('channel', 'instagram')).strip()
    valid_channels = {choice[0] for choice in ConsultationRequest.CHANNEL_CHOICES}
    if channel not in valid_channels:
        return JsonResponse({'ok': False, 'error': 'Оберіть коректний спосіб зв’язку.'}, status=400)

    name = str(data.get('name', '')).strip()[:120]
    contact_value = str(data.get('contact_value', '')).strip()[:160]
    note = str(data.get('note', '')).strip()[:1500]
    context = str(data.get('context', '')).strip()[:255]

    if not name or not contact_value:
        return JsonResponse(
            {'ok': False, 'error': 'Будь ласка, вкажіть ім’я та контакт для зворотного зв’язку.'},
            status=400,
        )

    quote = None
    delivery = None
    if topic == 'order' and 'items' in data:
        try:
            quote = price_cart(data['items'])
            if not quote['units']:
                raise ValueError('Кошик порожній.')
            delivery = parse_delivery(data.get('delivery'))
        except UnavailableCartProducts as exc:
            return JsonResponse({'ok': False, 'error': str(exc), 'unavailable': exc.slugs}, status=400)
        except ValueError as exc:
            return JsonResponse({'ok': False, 'error': str(exc)}, status=400)

    req_obj = ConsultationRequest.objects.create(
        topic=topic,
        name=name,
        channel=channel,
        contact_value=contact_value,
        note=note,
        context=context,
        customer=request.user if quote is not None and request.user.is_authenticated else None,
        order_quote=quote,
        order_delivery=delivery,
    )

    msg = (
        f'<b>Новий запит на сайті</b>\n'
        f'Тема: {html.escape(req_obj.get_topic_display())}\n'
        f'Ім’я: {html.escape(name)}\n'
        f'Канал: {html.escape(req_obj.get_channel_display())} ({html.escape(contact_value)})\n'
    )
    if context:
        msg += f'Контекст: {html.escape(context)}\n'
    if note:
        msg += f'Коментар: {html.escape(note)}\n'
    if quote is None:
        send_manager_notification(msg)
        return JsonResponse({'ok': True, 'id': req_obj.pk})

    summary = order_summary(quote)
    if delivery is not None:
        summary = delivery_summary(delivery) + '\n\n' + summary
    for line in summary.splitlines():
        escaped = html.escape(line)
        if len(msg) + len(escaped) >= 3800:
            send_manager_notification(msg)
            msg = f'<b>Розрахунок замовлення №{req_obj.pk}</b>\n'
        msg += escaped + '\n'
    send_manager_notification(msg)

    return JsonResponse({'ok': True, 'id': req_obj.pk, 'quote': quote, 'delivery': delivery})


@require_POST
def api_review_submit(request):
    data = _parse_json_body(request)
    if not isinstance(data, dict):
        return JsonResponse({'ok': False, 'error': 'Некоректний формат запиту.'}, status=400)

    if str(data.get('website', '')).strip():
        return JsonResponse({'ok': False, 'error': 'Запит відхилено.'}, status=400)

    if is_rate_limited(request, scope='review', limit=5, window_seconds=600):
        return JsonResponse(
            {'ok': False, 'error': 'Занадто багато запитів. Спробуйте пізніше.'},
            status=429,
        )

    turnstile_ok, turnstile_err = verify_turnstile(
        str(data.get('cf_turnstile_response', '')).strip(),
        remote_ip=get_client_ip(request),
    )
    if not turnstile_ok:
        return JsonResponse({'ok': False, 'error': turnstile_err}, status=400)

    if not data.get('consent'):
        return JsonResponse(
            {'ok': False, 'error': 'Необхідна згода на обробку та публікацію відгуку.'},
            status=400,
        )

    author = str(data.get('author', '')).strip()[:120]
    series = str(data.get('series', '')).strip()[:160]
    text = str(data.get('text', '')).strip()[:2000]
    try:
        rating = int(data.get('rating', 5))
    except (TypeError, ValueError):
        rating = 5
    rating = max(1, min(5, rating))

    if not author or not series or not text:
        return JsonResponse(
            {'ok': False, 'error': 'Заповніть ім’я, назву товару/серії та текст відгуку.'},
            status=400,
        )

    rev = Review.objects.create(
        author=author,
        series=series,
        rating=rating,
        text=text,
        is_published=False,
    )

    send_manager_notification(
        f'<b>Новий відгук на модерацію</b>\n'
        f'Автор: {html.escape(author)} ({rating}/5)\n'
        f'Серія: {html.escape(series)}\n'
        f'Текст: {html.escape(text[:400])}'
    )

    return JsonResponse({'ok': True, 'id': rev.pk})
