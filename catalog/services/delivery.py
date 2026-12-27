from uuid import UUID


METHOD_LABELS = {
    'branch': 'Нова пошта — відділення',
    'postomat': 'Нова пошта — поштомат',
    'ukrposhta': 'Укрпошта',
    'address': 'Адресна доставка',
}


def parse_delivery(data):
    if not isinstance(data, dict) or data.get('type') not in tuple(METHOD_LABELS):
        raise ValueError('Оберіть спосіб доставки.')

    method = data['type']
    city, point = data.get('city'), data.get('branch')
    if not all(isinstance(value, str) and value.strip() for value in (city, point)):
        raise ValueError('Вкажіть місто та пункт або адресу доставки.')
    if len(city.strip()) > 200 or len(point.strip()) > 300:
        raise ValueError('Скоротіть назву міста або адресу доставки.')

    city_ref = point_ref = ''
    if method in ('branch', 'postomat'):
        try:
            if data.get('cityRef'):
                city_ref = str(UUID(data['cityRef']))
            if data.get('pointRef'):
                point_ref = str(UUID(data['pointRef']))
        except (ValueError, AttributeError, TypeError) as exc:
            raise ValueError('Оберіть пункт доставки повторно або введіть адресу вручну.') from exc
        if not city_ref and point_ref:
            raise ValueError('Оберіть місто перед вибором пункту доставки.')
        if not (city_ref and point_ref) and data.get('manual') is not True:
            raise ValueError('Оберіть місто й пункт зі списку або перейдіть до ручного введення.')

    return {
        'type': method, 'city': city.strip(), 'branch': point.strip(),
        'cityRef': city_ref, 'pointRef': point_ref,
        'manual': not (city_ref and point_ref),
    }


def delivery_summary(delivery):
    label = METHOD_LABELS[delivery['type']]
    point_label = 'Адреса' if delivery['type'] == 'address' else 'Пункт доставки'
    parts = [
        f'Спосіб доставки: {label}',
        f'Місто: {delivery["city"]}',
        f'{point_label}: {delivery["branch"]}',
    ]
    if delivery['cityRef']:
        parts.append(f'Ref міста: {delivery["cityRef"]}')
    if delivery['pointRef']:
        parts.append(f'Ref пункту: {delivery["pointRef"]}')
    elif delivery['type'] in ('branch', 'postomat'):
        parts.append('Пункт введено вручну.')
    return '\n'.join(parts)
