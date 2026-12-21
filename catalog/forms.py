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
