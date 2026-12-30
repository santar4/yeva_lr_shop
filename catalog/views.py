import html
import json
import logging
from uuid import UUID

from django.http import JsonResponse
from django.shortcuts import get_object_or_404, render
from django.utils.crypto import constant_time_compare, salted_hmac
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_GET, require_POST

from .models import Article, ConsultationRequest, CustomerAddress, Product, Review
from .seo import build_seo_context
from .services import novaposhta
from .services.delivery import delivery_summary, parse_delivery
from .services.pricing import UnavailableCartProducts, order_summary, price_cart
from .services.security import get_client_ip, is_rate_limited, verify_turnstile
from .services.telegram import send_manager_notification


logger = logging.getLogger(__name__)


def _render_page(request, template_name, initial_page, extra=None, product=None, article=None):
    context = {
        'initial_page': initial_page,
        'selected_product_id': '',
        'initial_category': request.GET.get('category', ''),
        'initial_tab': request.GET.get('tab', ''),
        'seo': build_seo_context(request, initial_page, product=product, article=article),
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


def article_detail(request, pk):
    article_obj = get_object_or_404(
        Article.objects.prefetch_related('related_products'),
        pk=pk,
        is_published=True,
    )
    img_url = ''
    for field in (article_obj.cover_image, article_obj.image):
        if field:
            try:
                img_url = str(field.url)
                break
            except Exception:
                pass
    related_products = [
        p for p in article_obj.related_products.all() if p.is_active
    ]
    return _render_page(
        request,
        'article_detail.html',
        'article',
        extra={
            'article': article_obj,
            'article_image_url': img_url,
            'article_related_products': related_products,
        },
        article=article_obj,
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
    except (UnicodeDecodeError, json.JSONDecodeError, RecursionError):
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


def _submission_key(request, data):
    key = request.headers.get('Idempotency-Key')
    if key is None:
        return None, ''
    if len(key) != 36:
        raise ValueError('Некоректний ідентифікатор запиту.')
    try:
        submission_id = UUID(key)
    except ValueError as exc:
        raise ValueError('Некоректний ідентифікатор запиту.') from exc
    if submission_id.version != 4:
        raise ValueError('Некоректний ідентифікатор запиту.')
    fields = {name: value for name, value in data.items() if name not in ('cf_turnstile_response', 'website')}
    canonical = json.dumps([request.user.pk, fields], sort_keys=True, ensure_ascii=True)
    return submission_id, salted_hmac('catalog.form_submission', canonical, algorithm='sha256').hexdigest()


def _save_submission(model, submission_id, digest, values):
    if submission_id is None:
        return model.objects.create(**values), True
    return model.objects.get_or_create(
        submission_id=submission_id,
        defaults={**values, 'submission_digest': digest},
    )


def _submission_response(submission, digest):
    if not constant_time_compare(submission.submission_digest, digest):
        return JsonResponse({
            'ok': False, 'error': 'Цей ідентифікатор вже використано для іншого запиту.',
        }, status=409)
    response = {'ok': True, 'id': submission.pk}
    if isinstance(submission, ConsultationRequest) and submission.order_quote is not None:
        response.update(quote=submission.order_quote, delivery=submission.order_delivery)
    return JsonResponse(response)


def _protected_submission(request, data, model, scope, limit, consent_field, consent_error):
    if data.get(consent_field) is not True:
        return JsonResponse({'ok': False, 'error': consent_error}, status=400)
    try:
        submission_id, digest = _submission_key(request, data)
    except ValueError as exc:
        return JsonResponse({'ok': False, 'error': str(exc)}, status=400)
    if submission_id is not None:
        previous = model.objects.filter(submission_id=submission_id).first()
        if previous is not None:
            return _submission_response(previous, digest)

    if is_rate_limited(request, scope=scope, limit=limit, window_seconds=600):
        return JsonResponse(
            {'ok': False, 'error': 'Занадто багато запитів. Спробуйте через кілька хвилин.'},
            status=429,
        )
    token = data.get('cf_turnstile_response', '')
    if not isinstance(token, str) or len(token) > 2048:
        return JsonResponse({'ok': False, 'error': 'Некоректна перевірка безпеки.'}, status=400)
    turnstile_ok, error = verify_turnstile(token.strip(), remote_ip=get_client_ip(request))
    if not turnstile_ok:
        return JsonResponse({'ok': False, 'error': error}, status=400)
    return submission_id, digest


def _text_field(data, field, max_length, *, required=False):
    value = data.get(field, '')
    value = value.strip() if isinstance(value, str) else None
    if value is None or len(value) > max_length or (required and not value) or '\x00' in value:
        raise ValueError('Перевірте обов’язкові поля та довжину тексту.')
    try:
        value.encode('utf-8')
    except UnicodeError as exc:
        raise ValueError('У тексті є неприпустимі символи.') from exc
    return value


@require_POST
@never_cache
def api_consult_submit(request):
    data = _parse_json_body(request)
    if not isinstance(data, dict):
        return JsonResponse({'ok': False, 'error': 'Некоректний формат запиту.'}, status=400)

    # Honeypot anti-spam
    if str(data.get('website', '')).strip():
        return JsonResponse({'ok': False, 'error': 'Запит відхилено.'}, status=400)

    try:
        topic = _text_field(data, 'topic', 32) or 'consultation'
        channel = _text_field(data, 'channel', 20) or 'instagram'
        name = _text_field(data, 'name', 120, required=True)
        contact_value = _text_field(data, 'contact_value', 160, required=True)
        note = _text_field(data, 'note', 1500)
        context = _text_field(data, 'context', 255)
    except ValueError as exc:
        return JsonResponse({'ok': False, 'error': str(exc)}, status=400)
    if topic not in dict(ConsultationRequest.TOPIC_CHOICES):
        return JsonResponse({'ok': False, 'error': 'Оберіть коректну тему звернення.'}, status=400)
    if channel not in dict(ConsultationRequest.CHANNEL_CHOICES):
        return JsonResponse({'ok': False, 'error': 'Оберіть коректний спосіб зв’язку.'}, status=400)

    verification = _protected_submission(
        request, data, ConsultationRequest, 'consult', 6, 'privacy_consent',
        'Необхідна згода на обробку персональних даних.',
    )
    if isinstance(verification, JsonResponse):
        return verification
    submission_id, digest = verification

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

    req_obj, created = _save_submission(ConsultationRequest, submission_id, digest, {
        'topic': topic,
        'name': name,
        'channel': channel,
        'contact_value': contact_value,
        'note': note,
        'context': context,
        'customer': request.user if quote is not None and request.user.is_authenticated else None,
        'order_quote': quote,
        'order_delivery': delivery,
        'notification_status': 'pending',
    })
    if created:
        _notify_consultation(req_obj)
    return _submission_response(req_obj, digest)


def _notify_consultation(req_obj):
    quote = req_obj.order_quote
    delivery = req_obj.order_delivery
    msg = (
        f'<b>Новий запит №{req_obj.pk} на сайті</b>\n'
        f'Тема: {html.escape(req_obj.get_topic_display())}\n'
        f'Ім’я: {html.escape(req_obj.name)}\n'
        f'Канал: {html.escape(req_obj.get_channel_display())} ({html.escape(req_obj.contact_value)})\n'
    )
    if req_obj.context:
        msg += f'Контекст: {html.escape(req_obj.context)}\n'
    if req_obj.note:
        msg += f'Коментар: {html.escape(req_obj.note)}\n'
    messages = []
    if quote is not None:
        summary = order_summary(quote)
        if delivery is not None:
            summary = delivery_summary(delivery) + '\n\n' + summary
        for line in summary.splitlines():
            escaped = html.escape(line)
            if len(msg) + len(escaped) >= 3800:
                messages.append(msg)
                msg = f'<b>Розрахунок замовлення №{req_obj.pk}</b>\n'
            msg += escaped + '\n'
    messages.append(msg)
    delivered = [send_manager_notification(message) for message in messages]
    req_obj.notification_status = 'sent' if all(delivered) else 'failed'
    req_obj.save(update_fields=['notification_status'])


@require_POST
@never_cache
def api_review_submit(request):
    data = _parse_json_body(request)
    if not isinstance(data, dict):
        return JsonResponse({'ok': False, 'error': 'Некоректний формат запиту.'}, status=400)
    if str(data.get('website', '')).strip():
        return JsonResponse({'ok': False, 'error': 'Запит відхилено.'}, status=400)

    try:
        author = _text_field(data, 'author', 120, required=True)
        series = _text_field(data, 'series', 160, required=True)
        text = _text_field(data, 'text', 2000, required=True)
    except ValueError as exc:
        return JsonResponse({'ok': False, 'error': str(exc)}, status=400)
    rating = data.get('rating', 5)
    if type(rating) is not int or not 1 <= rating <= 5:
        return JsonResponse({'ok': False, 'error': 'Оберіть оцінку від 1 до 5.'}, status=400)

    verification = _protected_submission(
        request, data, Review, 'review', 5, 'consent',
        'Необхідна згода на обробку та публікацію відгуку.',
    )
    if isinstance(verification, JsonResponse):
        return verification
    submission_id, digest = verification
    rev, created = _save_submission(Review, submission_id, digest, {
        'author': author, 'series': series, 'rating': rating, 'text': text, 'is_published': False,
    })
    if not created:
        return _submission_response(rev, digest)

    send_manager_notification(
        f'<b>Новий відгук на модерацію</b>\n'
        f'Автор: {html.escape(author)} ({rating}/5)\n'
        f'Серія: {html.escape(series)}\n'
        f'Текст: {html.escape(text[:400])}'
    )

    return _submission_response(rev, digest)
