from django.contrib import messages
from django.contrib.auth import login, logout
from django.contrib.auth.forms import AuthenticationForm
from django.db import transaction
from django.http import Http404
from django.shortcuts import get_object_or_404, redirect
from django.urls import reverse
from django.views.decorators.cache import never_cache
from django.views.decorators.http import require_http_methods, require_POST

from .forms import ACCOUNT_INPUT_CLASS, CustomerAddressForm, CustomerProfileForm
from .models import CustomerAddress, CustomerProfile
from .services.security import is_rate_limited
from .views import _render_page


@never_cache
@require_http_methods(['GET', 'POST'])
def account(request):
    tab = request.GET.get('tab', 'profile')
    if tab == 'wishlist':
        return redirect('wishlist')
    if tab not in ('profile', 'orders', 'addresses'):
        tab = 'profile'

    context = {'tab': tab}
    if not request.user.is_authenticated:
        form = AuthenticationForm(request, data=request.POST if request.method == 'POST' else None)
        for field in form.fields.values():
            field.widget.attrs['class'] = ACCOUNT_INPUT_CLASS
        context['login_form'] = form
        if request.method == 'POST':
            if is_rate_limited(request, 'account-login', limit=10, window_seconds=600):
                context['login_error'] = 'Забагато спроб входу. Спробуйте пізніше.'
                response = _render_page(request, 'account.html', 'account', context)
                response.status_code = 429
                return response
            if form.is_valid():
                login(request, form.get_user())
                return redirect(f'{reverse("account")}?tab={tab}')
        return _render_page(request, 'account.html', 'account', context)

    user = request.user
    if tab == 'profile':
        profile = CustomerProfile.objects.filter(user=user).first()
        form = CustomerProfileForm(
            request.POST if request.method == 'POST' else None,
            initial={
                'first_name': user.first_name, 'last_name': user.last_name, 'email': user.email,
                'contact': profile.contact if profile else '',
            },
        )
        if request.method == 'POST' and form.is_valid():
            with transaction.atomic():
                for name in ('first_name', 'last_name', 'email'):
                    setattr(user, name, form.cleaned_data[name])
                user.save(update_fields=['first_name', 'last_name', 'email'])
                CustomerProfile.objects.update_or_create(user=user, defaults={'contact': form.cleaned_data['contact']})
            messages.success(request, 'Особисті дані збережено.')
            return redirect('account')
        context['profile_form'] = form
    elif tab == 'orders':
        context['orders'] = user.order_requests.filter(order_quote__isnull=False)[:30]
    elif tab == 'addresses':
        addresses = CustomerAddress.objects.filter(user=user)
        form = CustomerAddressForm(request.POST if request.method == 'POST' else None)
        if request.method == 'POST':
            if 'delete' in request.POST:
                address_id = request.POST['delete']
                if not address_id.isascii() or not address_id.isdigit() or len(address_id) > 19:
                    raise Http404
                get_object_or_404(addresses, pk=address_id).delete()
                return redirect(f'{reverse("account")}?tab=addresses')
            if form.is_valid():
                addresses.get_or_create(user=user, **form.cleaned_data)
                return redirect(f'{reverse("account")}?tab=addresses')
        context.update(addresses=addresses, address_form=form)
    return _render_page(request, 'account.html', 'account', context)


@never_cache
@require_POST
def account_logout(request):
    logout(request)
    return redirect('account')


def wishlist(request):
    return _render_page(request, 'wishlist.html', 'wishlist')
