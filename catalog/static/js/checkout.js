// Checkout delivery controls and Nova Poshta autocomplete adapted from Kamik Shop.
const DELIVERY_METHOD_LABELS = {
  branch: 'Нова пошта — відділення',
  postomat: 'Нова пошта — поштомат',
  ukrposhta: 'Укрпошта',
  address: 'Адресна доставка'
};

function checkoutDeliveryLabel(delivery) {
  return [DELIVERY_METHOD_LABELS[delivery.type], delivery.city, delivery.branch].filter(Boolean).join(' · ');
}

function clearCheckoutDeliveryError() {
  const error = document.getElementById('err-chk-delivery');
  if (error) error.hidden = true;
}

function validateCheckoutDelivery(delivery) {
  const error = document.getElementById('err-chk-delivery');
  let message = '';
  const usesApi = delivery.type === 'branch' || delivery.type === 'postomat';
  if (!delivery.city.trim() || !delivery.branch.trim()) {
    message = 'Вкажіть місто та пункт або адресу доставки.';
  } else if (usesApi && !delivery.manual && !(delivery.cityRef && delivery.pointRef)) {
    message = 'Оберіть місто й пункт зі списку або введіть адресу вручну.';
  }
  error.textContent = message;
  error.hidden = !message;
  return !message;
}

const NP_PAUSE_MS = 60000;
const NP_DEBOUNCE_MS = 450;
const NP_TIMEOUT_MS = 12000;          // довше за очікування lock на бекенді (~6 с)
const NP_CLIENT_TTL_MS = 10 * 60000;
const NP_CLIENT_MAX = 150;

// Памʼять відповідей на час сторінки: повтор того самого запиту
// (стерли й набрали знову, повторний фокус, перемикання типу туди-назад) не йде в мережу
const npResponses = new Map();

function npCacheGet(url) {
    const hit = npResponses.get(url);
    if (!hit) return null;
    if (Date.now() - hit.at > NP_CLIENT_TTL_MS) { npResponses.delete(url); return null; }
    return hit.items;
}

function npCacheSet(url, items) {
    npResponses.delete(url);
    npResponses.set(url, { at: Date.now(), items: items });
    if (npResponses.size > NP_CLIENT_MAX) npResponses.delete(npResponses.keys().next().value);
}


let disposeDeliveryControls;
let npDownUntil = 0;

function bindCheckoutDelivery(delivery) {
    disposeDeliveryControls?.();
    disposeDeliveryControls = null;
    const cityInput = document.getElementById('chk-city');
    if (!cityInput) return;
    const form = cityInput.closest('[data-np-cities]');
    const cityList = form.querySelector('#chk-city-options');
    const whInput = form.querySelector('#chk-branch');
    const whList = form.querySelector('#chk-point-options');
    const method = form.querySelector('#chk-delivery-method');
    const pointLabel = form.querySelector('#chk-point-label');
    const manualButton = form.querySelector('#chk-np-manual');
    const message = form.querySelector('#chk-np-status');
    let manualInput = Boolean(delivery.manual);

    method.value = delivery.type;
    cityInput.value = delivery.city;
    whInput.value = delivery.branch;

    function usesNpApi() {
        return usesNovaPoshta(method.value);
    }

    function refreshPointState() {
        const useApi = usesNpApi();
        whInput.disabled = useApi && !manualInput && !delivery.cityRef;
        pointLabel.textContent = {
            branch: 'Відділення Нової пошти *',
            postomat: 'Поштомат Нової пошти *',
            ukrposhta: 'Відділення або індекс Укрпошти *',
            address: 'Вулиця, будинок і квартира *'
        }[method.value];
        whInput.placeholder = whInput.disabled ? 'Спочатку оберіть місто' : {
            branch: 'Номер відділення або вулиця',
            postomat: 'Номер поштомата або вулиця',
            ukrposhta: 'Номер відділення, індекс або адреса',
            address: 'Наприклад, вул. Хрещатик, 12, кв. 4'
        }[method.value];
        manualButton.hidden = !useApi;
        manualButton.textContent = manualInput ? 'Знову шукати у списку' : 'Ввести адресу вручну';
        [[cityInput, cityList], [whInput, whList]].forEach(([input, list]) => {
            if (useApi && !manualInput) {
                input.setAttribute('role', 'combobox');
                input.setAttribute('aria-autocomplete', 'list');
                input.setAttribute('aria-controls', list.id);
                input.setAttribute('aria-expanded', String(!list.hidden));
            } else {
                ['role', 'aria-autocomplete', 'aria-controls', 'aria-expanded', 'aria-activedescendant']
                    .forEach(attr => input.removeAttribute(attr));
            }
        });
    }

    function setManual(enabled) {
        manualInput = delivery.manual = enabled;
        refreshPointState();
        saveCheckoutDraft();
    }

    function npFailed(retryAfterSec) {
        const pause = Math.max(NP_PAUSE_MS, (Number(retryAfterSec) || 0) * 1000);
        npDownUntil = Date.now() + Math.min(pause, 5 * 60000);
        setManual(true);
        message.textContent = 'Список Нової пошти недоступний. Введіть місто та пункт доставки вручну.';
        message.hidden = false;
    }

    function npRecovered() {
        message.hidden = true;
    }

    function itemRef(item) { return item.ref || item.Ref || item.settlement_ref || item.id || ''; }
    function itemLabel(item) {
        return item.name || item.label || item.present || item.Present || item.description || item.Description || '';
    }

    function debounce(fn, delay) {
        var timer;
        function debounced() {
            var args = arguments;
            clearTimeout(timer);
            timer = setTimeout(function () { fn.apply(null, args); }, delay);
        }
        debounced.cancel = function () { clearTimeout(timer); };
        return debounced;
    }

    function createAutocomplete(config) {
        var input = config.input;
        var list = config.list;
        var items = [];
        var active = -1;
        var requestId = 0;
        var controller = null;    // AbortController запиту, що ще в дорозі
        var pendingUrl = '';      // URL запиту, що ще в дорозі
        var shownUrl = '';        // URL, результат якого зараз показано у списку

        function abortPending() {
            requestId++;          // відповідь, що ще в дорозі, буде проігнорована
            if (controller) controller.abort();
            controller = null;
            pendingUrl = '';
        }

        function close() {
            list.hidden = true;
            input.setAttribute('aria-expanded', 'false');
            input.removeAttribute('aria-activedescendant');
            list.innerHTML = '';
            items = [];
            active = -1;
            shownUrl = '';
        }

        function status(text) {
            shownUrl = '';
            list.innerHTML = '';
            items = [];
            active = -1;
            var li = document.createElement('li');
            li.className = 'np-list__status';
            li.textContent = text;
            list.appendChild(li);
            list.hidden = false;
            input.setAttribute('aria-expanded', 'true');
        }

        function highlight(index) {
            var nodes = list.querySelectorAll('li[data-index]');
            nodes.forEach(function (node, i) { node.setAttribute('aria-selected', String(i === index)); });
            active = index;
            if (nodes[index]) {
                input.setAttribute('aria-activedescendant', nodes[index].id);
                nodes[index].scrollIntoView({ block: 'nearest' });
            }
        }

        function choose(item) {
            input.value = itemLabel(item);
            config.onSelect(item);
            clearCheckoutDeliveryError();
            close();
        }

        function render(data) {
            list.innerHTML = '';
            items = data;
            active = -1;
            if (!data.length) { status('Нічого не знайдено'); return; }

            data.forEach(function (item, index) {
                var li = document.createElement('li');
                li.setAttribute('role', 'option');
                li.dataset.index = String(index);
                li.textContent = itemLabel(item);
                li.id = list.id + '-' + index;
                li.setAttribute('aria-selected', 'false');
                li.addEventListener('mousedown', event => event.preventDefault());
                li.addEventListener('click', () => choose(item));
                list.appendChild(li);
            });
            list.hidden = false;
            input.setAttribute('aria-expanded', 'true');
        }

        function run() {
            // поле вже не у фокусі (blur до спрацювання debounce): нічого не показуємо
            if (!input.isConnected || document.activeElement !== input || input.disabled) return;

            // для Укрпошти та самовивозу автодоповнення не потрібне
            if (!usesNpApi() || manualInput) { abortPending(); close(); return; }

            // API нещодавно не відповіло: не б'ємо по ньому, поле працює як звичайне
            if (Date.now() < npDownUntil) { abortPending(); close(); return; }

            // нормалізуємо пробіли, щоб «Київ» і «Київ » не були різними запитами
            var query = input.value.replace(/\s+/g, ' ').trim();
            var params = config.params(query);
            if (params === null) { abortPending(); close(); return; }

            var url = config.url + '?' + new URLSearchParams(params).toString();
            if (url === shownUrl && !list.hidden) return;   // той самий список уже відкритий
            if (url === pendingUrl) return;                 // той самий запит уже в дорозі

            var cached = npCacheGet(url);
            if (cached) {
                abortPending();
                render(cached);
                shownUrl = url;
                return;
            }

            abortPending();
            var current = requestId;
            var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
            controller = ctrl;
            pendingUrl = url;
            status('Шукаємо…');

            // без таймауту «Шукаємо…» могло висіти, поки браузер не здасться сам
            var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, NP_TIMEOUT_MS);

            fetch(url, {
                headers: { 'X-Requested-With': 'XMLHttpRequest', 'Accept': 'application/json' },
                credentials: 'same-origin',
                signal: ctrl ? ctrl.signal : undefined
            })
                .then(function (response) {
                    return response.json()
                        .catch(function () { return {}; })
                        .then(function (json) { return { ok: response.ok, json: json || {} }; });
                })
                .then(function (result) {
                    if (current !== requestId) return;   // застарілий або скасований запит
                    controller = null;
                    pendingUrl = '';
                    if (!result.ok) {
                        npFailed(result.json.retry_after);
                        status('Список тимчасово недоступний. Введіть значення вручну');
                        return;
                    }
                    var data = Array.isArray(result.json.items) ? result.json.items : [];
                    npCacheSet(url, data);
                    npRecovered();
                    render(data);
                    shownUrl = url;
                })
                .catch(function () {
                    if (current !== requestId) return;   // скасовано нами (новий запит / blur)
                    controller = null;
                    pendingUrl = '';
                    npFailed();
                    status('Немає зв’язку зі списком. Введіть значення вручну');
                })
                .then(function () { clearTimeout(timer); });
        }

        var search = debounce(run, NP_DEBOUNCE_MS);

        input.addEventListener('input', function () {
            abortPending();   // скасовуємо відповіді, що ще в дорозі
            config.onType();
            clearCheckoutDeliveryError();
            search();
        });

        input.addEventListener('focus', function () {
            // Відновлюємо підказки після повторного фокусу, навіть якщо запит уже введено.
            if (!input.disabled && (config.openOnFocus || input.value)) run();
        });

        input.addEventListener('blur', function () {
            search.cancel();
            abortPending();
            setTimeout(() => { if (document.activeElement !== input) close(); }, 120);
        });

        input.addEventListener('keydown', function (event) {
            if (event.key === 'Escape' && !list.hidden) {
                event.preventDefault();
                abortPending();
                close();
                return;
            }
            if (list.hidden || !items.length) return;

            if (event.key === 'ArrowDown') {
                event.preventDefault();
                highlight(Math.min(items.length - 1, active + 1));
            } else if (event.key === 'ArrowUp') {
                event.preventDefault();
                highlight(Math.max(0, active - 1));
            } else if (event.key === 'Enter' && active >= 0) {
                event.preventDefault();
                choose(items[active]);
            }
        });
        return function reset() {
            search.cancel();
            abortPending();
            close();
        };
    }

    function clearWarehouse() {
        resetWarehouse();
        whInput.value = delivery.branch = '';
        delivery.pointRef = '';
    }

    const resetCity = createAutocomplete({
        input: cityInput,
        list: cityList,
        url: form.dataset.npCities,
        params: query => query.length >= 2 ? { q: query } : null,
        onType() {
            delivery.city = cityInput.value.trim();
            delivery.cityRef = '';
            clearWarehouse();
            refreshPointState();
            saveCheckoutDraft();
        },
        onSelect(item) {
            delivery.city = cityInput.value.trim();
            delivery.cityRef = itemRef(item);
            clearWarehouse();
            refreshPointState();
            saveCheckoutDraft();
            whInput.focus();
        }
    });

    const resetWarehouse = createAutocomplete({
        input: whInput,
        list: whList,
        url: form.dataset.npWarehouses,
        openOnFocus: true,
        params(query) {
            if (!delivery.cityRef) return null;
            return { settlement_ref: delivery.cityRef, q: query, type: method.value };
        },
        onType() {
            delivery.branch = whInput.value.trim();
            delivery.pointRef = '';
            saveCheckoutDraft();
        },
        onSelect(item) {
            delivery.branch = whInput.value.trim();
            delivery.pointRef = itemRef(item);
            saveCheckoutDraft();
        }
    });

    method.addEventListener('change', () => {
        const previousUsedApi = usesNovaPoshta(delivery.type);
        delivery.type = method.value;
        resetCity();
        clearWarehouse();
        if (!previousUsedApi || !usesNpApi()) delivery.cityRef = '';
        setManual(usesNpApi() && Date.now() < npDownUntil);
        message.hidden = !manualInput;
        if (manualInput) message.textContent = 'Список Нової пошти недоступний. Введіть пункт вручну.';
        clearCheckoutDeliveryError();
    });

    manualButton.addEventListener('click', () => {
        resetCity();
        resetWarehouse();
        message.hidden = true;
        if (manualInput && Date.now() < npDownUntil) {
            message.textContent = 'Список Нової пошти ще недоступний. Можна продовжити з ручним введенням.';
            message.hidden = false;
            return;
        }
        setManual(!manualInput);
        clearCheckoutDeliveryError();
        if (!manualInput) {
            cityInput.focus();
            if (!delivery.cityRef && cityInput.value) cityInput.dispatchEvent(new Event('input'));
        }
    });

    refreshPointState();
    disposeDeliveryControls = () => {
        resetCity();
        resetWarehouse();
    };
}

function usesNovaPoshta(method) {
    return method === 'branch' || method === 'postomat';
}

const CHECKOUT_DRAFT_KEY = 'eva_lr_checkout_draft_v1';
const CHECKOUT_CONTACT_FIELDS = {
    'chk-fname': 'firstName',
    'chk-lname': 'lastName',
    'chk-channel-value': 'channelValue',
    'chk-email': 'email'
};

function saveCheckoutDraft() {
    const { contact, contactByChannel, delivery, step, orderCompleted } = state.checkout;
    if (orderCompleted) return;
    try {
        localStorage.setItem(CHECKOUT_DRAFT_KEY, JSON.stringify({ contact, contactByChannel, delivery, step }));
    } catch (error) { /* Storage can be disabled; the current form still works. */ }
}

function loadCheckoutDraft() {
    try {
        const draft = JSON.parse(localStorage.getItem(CHECKOUT_DRAFT_KEY));
        if (!draft || typeof draft !== 'object') return;
        const copyStrings = (target, source) => {
            for (const key of Object.keys(target)) {
                if (typeof source?.[key] === 'string') target[key] = source[key];
            }
        };
        const checkout = state.checkout;
        copyStrings(checkout.contact, draft.contact);
        copyStrings(checkout.contactByChannel, draft.contactByChannel);
        if (!Object.hasOwn(CHECKOUT_CHANNEL_META, checkout.contact.channel)) checkout.contact.channel = 'instagram';
        copyStrings(checkout.delivery, draft.delivery);
        if (!Object.hasOwn(DELIVERY_METHOD_LABELS, checkout.delivery.type)) checkout.delivery.type = 'branch';
        checkout.delivery.manual = draft.delivery?.manual === true;
        if ([1, 2, 3].includes(draft.step)) checkout.step = draft.step;
    } catch (error) { /* Keep the in-memory defaults if storage is unavailable. */ }
}

function clearCheckoutDraft() {
    try {
        localStorage.removeItem(CHECKOUT_DRAFT_KEY);
    } catch (error) { /* Storage can be disabled. */ }
}

function captureCheckoutContact() {
    const contact = state.checkout.contact;
    for (const [id, field] of Object.entries(CHECKOUT_CONTACT_FIELDS)) {
        const input = document.getElementById(id);
        if (input) contact[field] = input.value;
    }
    state.checkout.contactByChannel[contact.channel] = contact.channelValue;
}

document.addEventListener('input', event => {
    if (Object.hasOwn(CHECKOUT_CONTACT_FIELDS, event.target.id)) {
        captureCheckoutContact();
        saveCheckoutDraft();
    }
});

window.addEventListener('pagehide', () => {
    if (state.currentPage !== 'checkout') return;
    captureCheckoutContact();
    saveCheckoutDraft();
});
