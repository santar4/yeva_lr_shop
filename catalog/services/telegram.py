import logging
import requests
from django.conf import settings

logger = logging.getLogger(__name__)


def send_manager_notification(text):
    """Надсилає сповіщення менеджеру в Telegram, якщо налаштовані змінні оточення."""
    token = getattr(settings, 'TELEGRAM_BOT_TOKEN', '').strip()
    chat_id = getattr(settings, 'TELEGRAM_MANAGER_CHAT_ID', '').strip()
    if not (token and chat_id):
        return False

    try:
        resp = requests.post(
            f'https://api.telegram.org/bot{token}/sendMessage',
            json={
                'chat_id': chat_id,
                'text': text,
                'parse_mode': 'HTML',
                'disable_web_page_preview': True,
            },
            timeout=5,
        )
        if not resp.ok or resp.json().get('ok') is not True:
            logger.warning('Telegram notification failed: %s', resp.status_code)
            return False
        return True
    except Exception as exc:
        logger.warning('Telegram notification error: %s', type(exc).__name__)
        return False
