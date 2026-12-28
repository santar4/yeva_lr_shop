from django import forms

from .models import ConsultationRequest, Review


class ConsultationRequestForm(forms.ModelForm):
    class Meta:
        model = ConsultationRequest
        fields = ['topic', 'name', 'channel', 'contact_value', 'note', 'context']


class ReviewSubmitForm(forms.ModelForm):
    class Meta:
        model = Review
        fields = ['author', 'series', 'rating', 'text']


ACCOUNT_INPUT_CLASS = 'w-full px-3.5 py-2.5 rounded-xl bg-parchment/45 border border-hairline text-base'


class CustomerProfileForm(forms.Form):
    first_name = forms.CharField(
        label='Ім’я', max_length=150, required=False,
        widget=forms.TextInput(attrs={'class': ACCOUNT_INPUT_CLASS, 'autocomplete': 'given-name'}),
    )
    last_name = forms.CharField(
        label='Прізвище', max_length=150, required=False,
        widget=forms.TextInput(attrs={'class': ACCOUNT_INPUT_CLASS, 'autocomplete': 'family-name'}),
    )
    email = forms.EmailField(
        label='Email', max_length=254, required=False,
        widget=forms.EmailInput(attrs={'class': ACCOUNT_INPUT_CLASS, 'autocomplete': 'email'}),
    )
    contact = forms.CharField(
        label='Зручний месенджер або телефон', max_length=160, required=False,
        widget=forms.TextInput(attrs={'class': ACCOUNT_INPUT_CLASS}),
    )


class CustomerAddressForm(forms.Form):
    city = forms.CharField(label='Місто', max_length=200, widget=forms.TextInput(attrs={'class': ACCOUNT_INPUT_CLASS}))
    branch = forms.CharField(label='Відділення або адреса', max_length=300, widget=forms.TextInput(attrs={'class': ACCOUNT_INPUT_CLASS}))
