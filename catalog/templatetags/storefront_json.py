from django import template
from django.core.serializers.json import DjangoJSONEncoder
from django.utils.html import json_script

register = template.Library()


class StorefrontJSONEncoder(DjangoJSONEncoder):
    def __init__(self, **kwargs):
        kwargs.update(ensure_ascii=False, separators=(',', ':'))
        super().__init__(**kwargs)


@register.filter
def storefront_json(value, element_id):
    return json_script(value, element_id, encoder=StorefrontJSONEncoder)
