"""Notification message catalogs and language metadata for RUBISE Home Alarm.

Keep this registry in sync with www/home_alarm/i18n/registry.js.
The frontend JS registry is the UI source of truth; this Python mirror exists
because backend notifications cannot import JS modules.

Panel UI language is stored separately at ui.language. Notification device
language remains per device at notifications.devices[*].settings.language.
"""

from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
from zoneinfo import ZoneInfo, ZoneInfoNotFoundError

DEFAULT_NOTIFICATION_LANGUAGE = "en"
FALLBACK_NOTIFICATION_LANGUAGE = "en"

LANGUAGE_REGISTRY: list[dict] = [{'id': 'en',
  'category': 'official',
  'label': 'English',
  'nativeLabel': 'English',
  'description': 'Standard English interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'fr',
  'category': 'official',
  'label': 'French',
  'nativeLabel': 'Français',
  'description': 'French interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'es',
  'category': 'official',
  'label': 'Spanish',
  'nativeLabel': 'Español',
  'description': 'Spanish interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'pt-PT',
  'category': 'official',
  'label': 'Portuguese (Portugal)',
  'nativeLabel': 'Português (Portugal)',
  'description': 'European Portuguese interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': ['pt']},
 {'id': 'pt-BR',
  'category': 'official',
  'label': 'Portuguese (Brazil)',
  'nativeLabel': 'Português (Brasil)',
  'description': 'Brazilian Portuguese interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': ['pt_br']},
 {'id': 'it',
  'category': 'official',
  'label': 'Italian',
  'nativeLabel': 'Italiano',
  'description': 'Italian interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'de',
  'category': 'official',
  'label': 'German',
  'nativeLabel': 'Deutsch',
  'description': 'German interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'nl',
  'category': 'official',
  'label': 'Dutch',
  'nativeLabel': 'Nederlands',
  'description': 'Dutch interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'ru',
  'category': 'official',
  'label': 'Russian',
  'nativeLabel': 'Русский',
  'description': 'Russian interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'ja',
  'category': 'official',
  'label': 'Japanese',
  'nativeLabel': '日本語',
  'description': 'Japanese interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'pl',
  'category': 'official',
  'label': 'Polish',
  'nativeLabel': 'Polski',
  'description': 'Polish interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'cs',
  'category': 'official',
  'label': 'Czech',
  'nativeLabel': 'Čeština',
  'description': 'Czech interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'ro',
  'category': 'official',
  'label': 'Romanian',
  'nativeLabel': 'Română',
  'description': 'Romanian interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'uk',
  'category': 'official',
  'label': 'Ukrainian',
  'nativeLabel': 'Українська',
  'description': 'Ukrainian interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'tr',
  'category': 'official',
  'label': 'Turkish',
  'nativeLabel': 'Türkçe',
  'description': 'Turkish interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'el',
  'category': 'official',
  'label': 'Greek',
  'nativeLabel': 'Ελληνικά',
  'description': 'Greek interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'sv',
  'category': 'official',
  'label': 'Swedish',
  'nativeLabel': 'Svenska',
  'description': 'Swedish interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'nb',
  'category': 'official',
  'label': 'Norwegian Bokmål',
  'nativeLabel': 'Norsk bokmål',
  'description': 'Norwegian Bokmål interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'da',
  'category': 'official',
  'label': 'Danish',
  'nativeLabel': 'Dansk',
  'description': 'Danish interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'fi',
  'category': 'official',
  'label': 'Finnish',
  'nativeLabel': 'Suomi',
  'description': 'Finnish interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'hu',
  'category': 'official',
  'label': 'Hungarian',
  'nativeLabel': 'Magyar',
  'description': 'Hungarian interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'sk',
  'category': 'official',
  'label': 'Slovak',
  'nativeLabel': 'Slovenčina',
  'description': 'Slovak interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'sl',
  'category': 'official',
  'label': 'Slovenian',
  'nativeLabel': 'Slovenščina',
  'description': 'Slovenian interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'hr',
  'category': 'official',
  'label': 'Croatian',
  'nativeLabel': 'Hrvatski',
  'description': 'Croatian interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'sr',
  'category': 'official',
  'label': 'Serbian',
  'nativeLabel': 'Српски',
  'description': 'Serbian interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'zh-Hans',
  'category': 'official',
  'label': 'Chinese (Simplified)',
  'nativeLabel': '简体中文',
  'description': 'Simplified Chinese interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'zh-Hant',
  'category': 'official',
  'label': 'Chinese (Traditional)',
  'nativeLabel': '繁體中文',
  'description': 'Traditional Chinese interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'ko',
  'category': 'official',
  'label': 'Korean',
  'nativeLabel': '한국어',
  'description': 'Korean interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'id',
  'category': 'official',
  'label': 'Indonesian',
  'nativeLabel': 'Bahasa Indonesia',
  'description': 'Indonesian interface text.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': []},
 {'id': 'x-orcish',
  'category': 'fun',
  'label': 'Orcish',
  'nativeLabel': 'Orcish',
  'description': "Orc talk written by hand: loud, blunt and comic, with da mob's own names for things.",
  'styleGuide': "Loud, blunt comic orc in short lines: da, dis, dat, yer, an', gubbinz, krump and dropped g's, with a "
                'Bah! or Oi! only now and then. Keep every negation, condition and order of steps. Alarm, SOS, smoke '
                'and gas warnings say plainly what happened, Help pages stay English, and names, placeholders, numbers '
                'and technical words stay exact.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': [],
  'examples': [{'source': 'Save', 'output': 'Nail It Down'},
               {'source': 'Arm Away', 'output': "Guard, Mob's Out"},
               {'source': 'Some settings could not be saved.', 'output': "Bah! Some knobs didn't stick."},
               {'source': 'Alarm triggered', 'output': 'ALARM TRIGGERED!'}]},
 {'id': 'x-uwu',
  'category': 'fun',
  'label': 'uwu-speak',
  'nativeLabel': 'uwu-speak',
  'description': 'super cute n silly texting: haii, pls, smol, lil, hihi, owo, uwu :3',
  'styleGuide': 'everything is smol n cute, like texting ur bestie hihi. Help stays in normal English, n alarm, SOS n '
                'duress msgs always say clearly whats going on',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': [],
  'examples': [{'source': 'System ready', 'output': 'ready uwu'},
               {'source': 'Alarm triggered', 'output': 'nuuu alarm triggered!!'},
               {'source': 'Save settings', 'output': 'save it pls'},
               {'source': 'View alarm history', 'output': 'peek at da old alarm stories'}]},
 {'id': 'x-medieval-peasant',
  'category': 'fun',
  'label': 'Medieval Peasant Speak',
  'nativeLabel': 'Medieval Peasant Speak',
  'description': 'Village peasant talk written by hand: humble, worried and comic, with homely names for things.',
  'styleGuide': "A humble, worried villager in short lines: me lord, 'tis, naught, afeared, afore, betwixt, ye and "
                'yer, with a little mud and market for comedy. Keep every negation, condition and order of steps. '
                'Alarm, SOS, smoke and gas warnings say plainly what happened, Help pages stay English, and names, '
                'placeholders, numbers and technical words stay exact.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': [],
  'examples': [{'source': 'Save', 'output': 'Scratch It Down'},
               {'source': 'Arm Away', 'output': 'Guard, All Gone to Market'},
               {'source': 'Some settings could not be saved.', 'output': 'Alas, some choosings were not kept.'},
               {'source': 'Alarm triggered', 'output': 'Alarm triggered!'}]},
 {'id': 'x-galactic-wise',
  'category': 'fun',
  'label': 'Yoda',
  'nativeLabel': 'Yoda',
  'description': "Yoda's inverted English, written by hand: predicates, objects and actions first, alarm meaning still "
                 'immediate.',
  'styleGuide': "Put the object, predicate or action first: 'Saved, it is', 'A valid severity, choose'. Keep every "
                'negation, condition, number and order of steps, and leave normal order where inversion would blur the '
                'meaning. Help pages stay English. Add no character lore, quotations or repetitive filler.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': [],
  'examples': [{'source': 'You should be wise.', 'output': 'Wise, you should be.'},
               {'source': 'The wall is white.', 'output': 'White is the wall.'},
               {'source': 'You must review the settings.', 'output': 'Review the settings, you must.'},
               {'source': 'Alarm triggered', 'output': 'Triggered, the alarm is'}]},
 {'id': 'x-shakespearean',
  'category': 'fun',
  'label': 'Shakespearean-ish',
  'nativeLabel': 'Shakespearean-ish',
  'description': 'A grand security playhouse of watchmen, heralds, players and grave counsellors, written by hand in '
                 'Early Modern English.',
  'styleGuide': "Write the whole thought as a player upon Shakespeare's stage would speak it, with sound thou/thee "
                'grammar and hath/doth forms. Sensors are watchmen, notifications are heralds. Alarm, SOS, smoke and '
                'gas messages say plainly what happened. Help pages stay English. Keep every negation, condition, '
                'number, placeholder and product name, and add no decorative openers.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': [],
  'examples': [{'source': 'Arm alarm', 'output': 'Set thy household watch'},
               {'source': 'Disarm alarm', 'output': 'Dismiss these watchful walls'},
               {'source': 'View alarm history', 'output': 'Reveal the house’s chronicle'}]},
 {'id': 'x-pirate',
  'category': 'fun',
  'label': 'Pirate Speak',
  'nativeLabel': 'Pirate Speak',
  'description': 'A comic pirate crew runs yer alarm: short, salty lines, snitches for sensors and parrots for '
                 'notifications.',
  'styleGuide': 'Short comic pirate talk, about as long as the English. Sensors are snitches, notifications parrots, '
                'zones decks, modes watches. Help stays in normal English, and alarm, SOS and duress messages always '
                'say plainly what happened.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': [],
  'examples': [{'source': 'The system is ready', 'output': 'The ship be ready, arr'},
               {'source': 'Alarm triggered', 'output': 'ALARM TRIGGERED!'},
               {'source': 'Review your notification history', 'output': 'Squint at yer parrot log'}]},
 {'id': 'x-caveman',
  'category': 'fun',
  'label': 'Caveman English',
  'nativeLabel': 'Caveman English',
  'description': 'Cave talk written by hand: short broken sentences, cave names for things and the odd ugh.',
  'styleGuide': 'Short, broken cave grammar with few articles or helper words. Cave names for things: tribe, chief, '
                'watch rocks, smoke signals. An ugh or oof now and then, not on every line. Keep no, not and never. '
                'Alarm, SOS, smoke and gas warnings say plainly what happened, Help pages stay English, and names, '
                'placeholders, numbers and technical words stay exact.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': [],
  'examples': [{'source': 'Save', 'output': 'Keep'},
               {'source': 'Arm Away', 'output': 'Guard, tribe gone'},
               {'source': 'Some settings could not be saved.', 'output': 'Ugh, some choices not kept.'},
               {'source': 'Alarm triggered', 'output': 'ALARM TRIGGERED!'}]},
 {'id': 'x-pig-latin',
  'category': 'fun',
  'label': 'Pig Latin',
  'nativeLabel': 'Ig-pay Atin-lay',
  'description': 'Deterministic build-time Pig Latin with placeholders, product names, and technical identifiers '
                 'protected.',
  'styleGuide': 'Transform canonical static English only. Never transform runtime user data, placeholders, '
                'identifiers, topics, paths, acronyms, or custom templates.',
  'notificationSupported': True,
  'panelSupported': True,
  'historySupported': True,
  'aliases': [],
  'examples': [{'source': 'System ready', 'output': 'Ystemsay eadyray'},
               {'source': 'Alarm triggered', 'output': 'Alarmway iggeredtray'},
               {'source': 'Save settings', 'output': 'Ave-say ettings-say.'}]}]
_LANGUAGE_BY_ID = {item["id"]: item for item in LANGUAGE_REGISTRY}
_ALIASES = {
    alias: item["id"]
    for item in LANGUAGE_REGISTRY
    for alias in item.get("aliases", [])
}

SUPPORTED_NOTIFICATION_LANGUAGES: dict[str, dict] = {
    item["id"]: item
    for item in LANGUAGE_REGISTRY
    if item.get("notificationSupported", False)
}


def _load_mobile_locale_manifest() -> dict:
    try:
        value = json.loads(
            Path(__file__).with_name("mobile_locale_manifest.json").read_text(
                encoding="utf-8"
            )
        )
    except (OSError, ValueError):
        return {}
    return value if isinstance(value, dict) and value.get("schema_version") == 1 else {}


_MOBILE_LOCALE_MANIFEST = _load_mobile_locale_manifest()
_MOBILE_OFFICIAL_IDS = frozenset(
    item.get("id")
    for item in _MOBILE_LOCALE_MANIFEST.get("locales", [])
    if isinstance(item, dict) and isinstance(item.get("id"), str)
) or frozenset(
    item["id"] for item in LANGUAGE_REGISTRY if item.get("category") == "official"
)
_MOBILE_LOCALE_ALIASES = {
    str(alias).replace("_", "-").lower(): item["id"]
    for item in _MOBILE_LOCALE_MANIFEST.get("locales", [])
    if isinstance(item, dict) and item.get("id") in _MOBILE_OFFICIAL_IDS
    for alias in [item.get("id"), *item.get("aliases", [])]
    if isinstance(alias, str)
}


def resolve_mobile_device_language(locale_tag: str | None) -> str:
    """Resolve an observed BCP-47 device locale to an official mobile catalog."""
    raw = str(locale_tag or "").strip().replace("_", "-")
    if not raw or len(raw) > 40 or any(ord(char) < 32 for char in raw):
        return DEFAULT_NOTIFICATION_LANGUAGE
    exact = _MOBILE_LOCALE_ALIASES.get(raw.lower())
    if exact:
        return exact
    parts = [part for part in raw.split("-") if part]
    language = parts[0].lower() if parts else ""
    script = next((part.lower() for part in parts[1:] if len(part) == 4), "")
    region = next(
        (part.upper() for part in parts[1:] if len(part) in {2, 3}), ""
    )
    if language == "zh":
        return "zh-Hant" if script == "hant" or region in {"TW", "HK", "MO"} else "zh-Hans"
    if language == "pt":
        return "pt-BR" if region == "BR" else "pt-PT"
    if language == "in":
        language = "id"
    return language if language in _MOBILE_OFFICIAL_IDS else DEFAULT_NOTIFICATION_LANGUAGE


def get_mobile_language_options() -> list[dict]:
    """Return only official catalogs supported by the native application."""
    return [
        item for item in get_language_metadata()
        if item.get("id") in _MOBILE_OFFICIAL_IDS
    ]


def normalize_language(lang: str | None) -> str:
    """Return the canonical supported language/style id, honoring aliases."""
    value = str(lang or "").strip()
    if value in _LANGUAGE_BY_ID:
        return value
    return _ALIASES.get(value, DEFAULT_NOTIFICATION_LANGUAGE)


def is_panel_language_supported(lang: str | None) -> bool:
    """Return True when a canonical/alias id is valid for native panels."""
    value = str(lang or "").strip()
    if not value:
        return False
    if value in _LANGUAGE_BY_ID:
        normalized = value
    elif value in _ALIASES:
        normalized = _ALIASES[value]
    else:
        return False
    meta = _LANGUAGE_BY_ID.get(normalized) or {}
    return bool(meta.get("panelSupported"))


def get_supported_language_ids() -> set[str]:
    """Return canonical language/style ids supported by backend notifications."""
    return set(SUPPORTED_NOTIFICATION_LANGUAGES)


def get_language_metadata() -> list[dict]:
    """Return language/style metadata for API dropdowns."""
    allowed = get_supported_language_ids()
    result = []
    for item in LANGUAGE_REGISTRY:
        if item["id"] not in allowed:
            continue
        exposed = {
            "id": item["id"],
            "label": item.get("label", item["id"]),
            "nativeLabel": item.get("nativeLabel", item.get("label", item["id"])),
            "category": item.get("category", "official"),
            "description": item.get("description", ""),
            "aliases": list(item.get("aliases", [])),
        }
        if item.get("styleGuide"):
            exposed["styleGuide"] = item["styleGuide"]
        if item.get("examples"):
            exposed["examples"] = list(item["examples"])
        result.append(exposed)
    return result


def get_notification_language(lang: str | None) -> str:
    """Return a canonical notification language id, falling back to English."""
    normalized = normalize_language(lang)
    return normalized if normalized in SUPPORTED_NOTIFICATION_LANGUAGES else DEFAULT_NOTIFICATION_LANGUAGE


def get_notification_language_options() -> list[dict]:
    """Backward-compatible metadata helper used by /api/home_alarm/config."""
    return get_language_metadata()


def get_notification_message(
    lang: str | None,
    event_type: str,
    key: str,
    fallback_lang: str = FALLBACK_NOTIFICATION_LANGUAGE,
) -> str:
    """Return one notification template field with safe English fallback."""
    selected = get_notification_language(lang)
    fallback = get_notification_language(fallback_lang)
    template = MESSAGES.get(selected, {}).get(event_type, {})
    fallback_template = MESSAGES.get(fallback, {}).get(event_type, {})
    english_template = MESSAGES.get(FALLBACK_NOTIFICATION_LANGUAGE, {}).get(event_type, {})
    return (
        template.get(key)
        or fallback_template.get(key)
        or english_template.get(key)
        or (event_type if key == "title" else "")
    )


def _humanize_notification_enum(value: str | None) -> str:
    """Return a readable fallback for unknown enum-ish notification values."""
    text = str(value or "").strip()
    if not text:
        return ""
    if " " in text and "_" not in text and "-" not in text:
        return text
    text = text.replace("-", " ").replace("_", " ")
    return text[:1].upper() + text[1:]


def get_notification_label(
    lang: str | None,
    category: str,
    value: str | None,
    fallback: str | None = None,
) -> str:
    """Return a localized display label for notification template enum values.

    Raw template placeholders such as ``{mode}`` remain backward compatible.
    New ``*_label`` placeholders call this helper so notification text follows
    the target device language instead of leaking raw ids like ``armed_home``.
    """
    key = str(value or "").strip()
    if not key:
        return _humanize_notification_enum(fallback)
    normalized = get_notification_language(lang)
    category_key = str(category or "").strip()
    if category_key == "reasons":
        structured_reason_labels = {
            "en": {
                "alarm_action_failed": "Alarm action failed",
                "transition_expired": "The arming transition expired",
                "transition_completion_failed": "The arming transition could not be completed",
                "alarm_state_recovered": "The alarm returned safely to Disarmed",
                "storage_audit_degraded": "The action completed, but its audit record could not be saved",
                "storage_schema_invalid": "Alarm storage requires attention",
                "device_unavailable": "A connected device is unavailable",
            },
            "pt-PT": {
                "alarm_action_failed": "A ação do alarme falhou",
                "transition_expired": "A transição de armar expirou",
                "transition_completion_failed": "Não foi possível concluir a transição de armar",
                "alarm_state_recovered": "O alarme regressou em segurança ao estado Desarmado",
                "storage_audit_degraded": "A ação foi concluída, mas não foi possível guardar o registo de auditoria",
                "storage_schema_invalid": "O armazenamento do alarme requer atenção",
                "device_unavailable": "Um dispositivo ligado não está disponível",
            },
            "pt-BR": {
                "alarm_action_failed": "A ação do alarme falhou",
                "transition_expired": "A transição de armar expirou",
                "transition_completion_failed": "Não foi possível concluir a transição de armar",
                "alarm_state_recovered": "O alarme voltou com segurança ao estado Desarmado",
                "storage_audit_degraded": "A ação foi concluída, mas não foi possível salvar o registro de auditoria",
                "storage_schema_invalid": "O armazenamento do alarme requer atenção",
                "device_unavailable": "Um dispositivo conectado não está disponível",
            },
        }
        override = (structured_reason_labels.get(normalized) or {}).get(key)
        if override:
            return override
    search_categories = [category_key]
    if category_key == "states":
        search_categories.extend(["mode_states", "results"])
    elif category_key == "modes":
        search_categories.append("mode_states")

    for language in (normalized, FALLBACK_NOTIFICATION_LANGUAGE):
        catalog = _NOTIFICATION_ENUM_LABELS.get(language) or {}
        for item_category in search_categories:
            labels = catalog.get(item_category) if isinstance(catalog.get(item_category), dict) else {}
            label = labels.get(key)
            if isinstance(label, str) and label.strip():
                return label

    fallback_text = str(fallback or "").strip()
    if fallback_text and fallback_text != key:
        return _humanize_notification_enum(fallback_text)
    return _humanize_notification_enum(key)


def resolve_mode_label(lang: str | None, context: dict | None) -> str:
    """Return the mode name for ``{mode_label}`` in the device language.

    ``mode`` carries the configured display label for ``{mode}`` templates and
    ``armed_mode`` the mode key. A custom label stays verbatim; a default label
    is translated from the key so non-English devices do not receive "Home".
    """
    context = context or {}
    display = str(context.get("mode") or "").strip()
    key = str(context.get("armed_mode") or context.get("mode") or "").strip()
    if context.get("mode_label_source") == "custom" and display:
        return display
    return get_notification_label(lang, "modes", key, display or key)


_DURATION_FORMATS: dict[str, dict[str, str]] = {
    "en": {"lt_minute": "less than 1 minute", "minute": "1 minute", "minutes": "{count} minutes", "hour": "1 hour", "hours": "{count} hours", "join": " "},
    "fr": {"lt_minute": "moins d'une minute", "minute": "1 minute", "minutes": "{count} minutes", "hour": "1 heure", "hours": "{count} heures", "join": " et "},
    "es": {"lt_minute": "menos de 1 minuto", "minute": "1 minuto", "minutes": "{count} minutos", "hour": "1 hora", "hours": "{count} horas", "join": " y "},
    "pt-PT": {"lt_minute": "menos de 1 minuto", "minute": "1 minuto", "minutes": "{count} minutos", "hour": "1 hora", "hours": "{count} horas", "join": " e "},
    "pt-BR": {"lt_minute": "menos de 1 minuto", "minute": "1 minuto", "minutes": "{count} minutos", "hour": "1 hora", "hours": "{count} horas", "join": " e "},
    "it": {"lt_minute": "meno di 1 minuto", "minute": "1 minuto", "minutes": "{count} minuti", "hour": "1 ora", "hours": "{count} ore", "join": " e "},
    "de": {"lt_minute": "weniger als 1 Minute", "minute": "1 Minute", "minutes": "{count} Minuten", "hour": "1 Stunde", "hours": "{count} Stunden", "join": " "},
    "nl": {"lt_minute": "minder dan 1 minuut", "minute": "1 minuut", "minutes": "{count} minuten", "hour": "1 uur", "hours": "{count} uur", "join": " en "},
    "ru": {"lt_minute": "менее 1 минуты", "minute": "1 минута", "minutes": "{count} минут", "hour": "1 час", "hours": "{count} часов", "join": " ", "minutes_one": "{count} минута", "minutes_few": "{count} минуты", "minutes_many": "{count} минут", "hours_one": "{count} час", "hours_few": "{count} часа", "hours_many": "{count} часов"},
    "ja": {"lt_minute": "1分未満", "minute": "1分", "minutes": "{count}分", "hour": "1時間", "hours": "{count}時間", "join": ""},
    "pl": {"lt_minute": "mniej niż 1 minuta", "minute": "1 minuta", "minutes": "{count} minut", "hour": "1 godzina", "hours": "{count} godzin", "join": " i ", "minutes_few": "{count} minuty", "minutes_many": "{count} minut", "hours_few": "{count} godziny", "hours_many": "{count} godzin"},
    "cs": {"lt_minute": "méně než 1 minuta", "minute": "1 minuta", "minutes": "{count} minut", "hour": "1 hodina", "hours": "{count} hodin", "join": " a ", "minutes_few": "{count} minuty", "hours_few": "{count} hodiny"},
    "ro": {"lt_minute": "mai puțin de 1 minut", "minute": "1 minut", "minutes": "{count} minute", "hour": "1 oră", "hours": "{count} ore", "join": " și ", "minutes_other": "{count} de minute", "hours_other": "{count} de ore"},
    "uk": {"lt_minute": "менше ніж 1 хвилина", "minute": "1 хвилина", "minutes": "{count} хвилин", "hour": "1 година", "hours": "{count} годин", "join": " і ", "minutes_one": "{count} хвилина", "minutes_few": "{count} хвилини", "minutes_many": "{count} хвилин", "hours_one": "{count} година", "hours_few": "{count} години", "hours_many": "{count} годин"},
    "tr": {"lt_minute": "1 dakikadan az", "minute": "1 dakika", "minutes": "{count} dakika", "hour": "1 saat", "hours": "{count} saat", "join": " "},
    "el": {"lt_minute": "λιγότερο από 1 λεπτό", "minute": "1 λεπτό", "minutes": "{count} λεπτά", "hour": "1 ώρα", "hours": "{count} ώρες", "join": " και "},
    "sv": {"lt_minute": "mindre än 1 minut", "minute": "1 minut", "minutes": "{count} minuter", "hour": "1 timme", "hours": "{count} timmar", "join": " och "},
    "nb": {"lt_minute": "mindre enn 1 minutt", "minute": "1 minutt", "minutes": "{count} minutter", "hour": "1 time", "hours": "{count} timer", "join": " og "},
    "da": {"lt_minute": "mindre end 1 minut", "minute": "1 minut", "minutes": "{count} minutter", "hour": "1 time", "hours": "{count} timer", "join": " og "},
    "fi": {"lt_minute": "alle 1 minuutti", "minute": "1 minuutti", "minutes": "{count} minuuttia", "hour": "1 tunti", "hours": "{count} tuntia", "join": " "},
    "hu": {"lt_minute": "kevesebb mint 1 perc", "minute": "1 perc", "minutes": "{count} perc", "hour": "1 óra", "hours": "{count} óra", "join": " "},
    "sk": {"lt_minute": "menej ako 1 minúta", "minute": "1 minúta", "minutes": "{count} minút", "hour": "1 hodina", "hours": "{count} hodín", "join": " a ", "minutes_few": "{count} minúty", "hours_few": "{count} hodiny"},
    "sl": {"lt_minute": "manj kot 1 minuta", "minute": "1 minuta", "minutes": "{count} minut", "hour": "1 ura", "hours": "{count} ur", "join": " in ", "minutes_one": "{count} minuta", "minutes_two": "{count} minuti", "minutes_few": "{count} minute", "hours_one": "{count} ura", "hours_two": "{count} uri", "hours_few": "{count} ure"},
    "hr": {"lt_minute": "manje od 1 minute", "minute": "1 minuta", "minutes": "{count} minuta", "hour": "1 sat", "hours": "{count} sati", "join": " i ", "minutes_one": "{count} minuta", "minutes_few": "{count} minute", "hours_one": "{count} sat", "hours_few": "{count} sata"},
    "sr": {"lt_minute": "мање од 1 минута", "minute": "1 минут", "minutes": "{count} минута", "hour": "1 сат", "hours": "{count} сати", "join": " и ", "minutes_one": "{count} минут", "minutes_few": "{count} минута", "hours_one": "{count} сат", "hours_few": "{count} сата"},
    "zh-Hans": {"lt_minute": "不到 1 分钟", "minute": "1 分钟", "minutes": "{count} 分钟", "hour": "1 小时", "hours": "{count} 小时", "join": ""},
    "zh-Hant": {"lt_minute": "不到 1 分鐘", "minute": "1 分鐘", "minutes": "{count} 分鐘", "hour": "1 小時", "hours": "{count} 小時", "join": ""},
    "ko": {"lt_minute": "1분 미만", "minute": "1분", "minutes": "{count}분", "hour": "1시간", "hours": "{count}시간", "join": ""},
    "id": {"lt_minute": "kurang dari 1 menit", "minute": "1 menit", "minutes": "{count} menit", "hour": "1 jam", "hours": "{count} jam", "join": " "},
}


def _duration_seconds(value) -> int | None:
    if value is None or value == "":
        return None
    try:
        return max(0, int(float(value)))
    except (TypeError, ValueError):
        return None


def _plural_category(language: str, count: int) -> str:
    """Return the CLDR plural category of a whole number for a language.

    Covers the official notification languages; the panel gets the same
    categories from Intl.PluralRules.
    """
    n = abs(int(count))
    last, last_two = n % 10, n % 100
    if language in {"ja", "zh-Hans", "zh-Hant", "ko", "id"}:
        return "other"
    if language in {"ru", "uk", "pl", "hr", "sr"}:
        if language == "pl":
            if n == 1:
                return "one"
        elif last == 1 and last_two != 11:
            return "one"
        if 2 <= last <= 4 and not 12 <= last_two <= 14:
            return "few"
        return "many" if language in {"ru", "uk", "pl"} else "other"
    if language in {"cs", "sk"}:
        return "one" if n == 1 else "few" if 2 <= n <= 4 else "other"
    if language == "ro":
        if n == 1:
            return "one"
        return "few" if n == 0 or 1 <= last_two <= 19 else "other"
    if language == "sl":
        return {1: "one", 2: "two", 3: "few", 4: "few"}.get(last_two, "other")
    if language in {"fr", "pt-BR"}:
        return "one" if n in (0, 1) else "other"
    return "one" if n == 1 else "other"


def format_notification_duration(seconds, language: str | None = None) -> str:
    """Return a short localized human duration for notification templates."""
    total_seconds = _duration_seconds(seconds)
    if total_seconds is None:
        return str(seconds or "")
    lang = get_notification_language(language)
    fmt = _DURATION_FORMATS.get(lang) or _DURATION_FORMATS[FALLBACK_NOTIFICATION_LANGUAGE]
    if total_seconds < 60:
        return fmt["lt_minute"]
    total_minutes = total_seconds // 60
    hours = total_minutes // 60
    minutes = total_minutes % 60

    def unit(count: int, singular_key: str, plural_key: str) -> str:
        if count == 1:
            return fmt[singular_key]
        # Languages with more plural forms add e.g. "minutes_few"; a missing
        # form falls back to the plain plural.
        variant = fmt.get(f"{plural_key}_{_plural_category(lang, count)}")
        return (variant or fmt[plural_key]).format(count=count)

    if hours <= 0:
        return unit(total_minutes, "minute", "minutes")
    hour_text = unit(hours, "hour", "hours")
    if minutes <= 0:
        return hour_text
    return f"{hour_text}{fmt['join']}{unit(minutes, 'minute', 'minutes')}"


# How {absence_until_text} reads in each language. The phrase carries its own
# "until" so a date and an open-ended absence both fit the same sentence:
# "until {when}" when the absence has an end, "open" when someone must end it.
_ABSENCE_UNTIL_FORMATS: dict[str, dict[str, str]] = {
    "en": {"until": "until {when}", "open": "until someone ends your absence"},
    "fr": {"until": "jusqu'à {when}", "open": "jusqu'à ce que quelqu'un mette fin à votre absence"},
    "es": {"until": "hasta {when}", "open": "hasta que alguien finalice tu ausencia"},
    "pt-PT": {"until": "até {when}", "open": "até alguém terminar a sua ausência"},
    "pt-BR": {"until": "até {when}", "open": "até alguém encerrar sua ausência"},
    "it": {"until": "fino a {when}", "open": "finché qualcuno non termina la tua assenza"},
    "de": {"until": "bis {when}", "open": "bis auf Weiteres"},
    "nl": {"until": "tot {when}", "open": "tot nader order"},
    "ru": {"until": "до {when}", "open": "до тех пор, пока кто-нибудь не завершит ваше отсутствие"},
    "ja": {"until": "{when}まで", "open": "不在が解除されるまで"},
    "pl": {"until": "do {when}", "open": "do odwołania"},
    "cs": {"until": "do {when}", "open": "až do odvolání"},
    "ro": {"until": "până la {when}", "open": "până când cineva îți încheie absența"},
    "uk": {"until": "до {when}", "open": "доки хтось не завершить вашу відсутність"},
    "tr": {"until": "{when} saatine kadar", "open": "biri uzakta durumunuzu sonlandırana kadar"},
    "el": {"until": "έως {when}", "open": "μέχρι κάποιος να τερματίσει την απουσία σας"},
    "sv": {"until": "till {when}", "open": "tills någon avslutar din frånvaro"},
    "nb": {"until": "til {when}", "open": "til noen avslutter fraværet ditt"},
    "da": {"until": "til {when}", "open": "indtil nogen afslutter dit fravær"},
    "fi": {"until": "{when} asti", "open": "kunnes joku päättää poissaolosi"},
    "hu": {"until": "{when}-ig", "open": "visszavonásig"},
    "sk": {"until": "do {when}", "open": "až do odvolania"},
    "sl": {"until": "do {when}", "open": "do preklica"},
    "hr": {"until": "do {when}", "open": "do opoziva"},
    "sr": {"until": "до {when}", "open": "док неко не заврши ваше одсуство"},
    "zh-Hans": {"until": "在 {when} 之前", "open": "在有人结束您的离开状态之前"},
    "zh-Hant": {"until": "在 {when} 之前", "open": "在有人結束您的離開狀態之前"},
    "ko": {"until": "{when}까지", "open": "누군가 부재를 해제할 때까지"},
    "id": {"until": "hingga {when}", "open": "hingga seseorang mengakhiri ketidakhadiran Anda"},
}


def format_absence_until(
    value,
    language: str | None = None,
    *,
    time_zone: str | None = None,
    clock_format: str | None = None,
    now: datetime | None = None,
) -> str:
    """When an absence ends, as a phrase for {absence_until_text}.

    ``value`` is the stored ISO end time (UTC) or empty for an absence that
    lasts until someone ends it. The time is shown in the household time zone
    and clock format; the date is left out when the absence ends today.
    """
    lang = get_notification_language(language)
    fmt = _ABSENCE_UNTIL_FORMATS.get(lang) or _ABSENCE_UNTIL_FORMATS[FALLBACK_NOTIFICATION_LANGUAGE]
    raw = str(value or "").strip()
    if not raw:
        return fmt["open"]
    try:
        local_zone = ZoneInfo(str(time_zone or "UTC").strip() or "UTC")
    except (ZoneInfoNotFoundError, ValueError):
        local_zone = timezone.utc
    try:
        end = datetime.fromisoformat(raw.replace("Z", "+00:00"))
    except ValueError:
        # Never claim an open-ended absence for an end we could not read.
        return fmt["until"].replace("{when}", raw[:40])
    if end.tzinfo is None:
        end = end.replace(tzinfo=timezone.utc)
    end = end.astimezone(local_zone)
    today = (now or datetime.now(timezone.utc)).astimezone(local_zone).date()
    clock = (
        end.strftime("%I:%M %p").lstrip("0")
        if str(clock_format or "").strip().lower() == "12h"
        else end.strftime("%H:%M")
    )
    when = clock if end.date() == today else f"{end.strftime('%Y-%m-%d')} {clock}"
    return fmt["until"].replace("{when}", when)


# Each entry: { "title": "...", "message": "..." }
# Placeholders use Python format strings: {sensor}, {mode_label}, {days}, {duration_text}.
# This mirrors existing backend notification behavior; frontend JS catalogs use {{sensor}} style.
MESSAGES: dict[str, dict[str, dict[str, str]]] = {}

# Generated mirror of frontend notification catalog strings.
# Keep JS catalogs as the content source; backend notifications use Python format placeholders.
_NOTIFICATION_MESSAGE_OVERRIDES = {
  "en": {
    "alarm_triggered": {
      "title": "🚨 Alarm Triggered",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm Triggered",
      "message": "{sensor} • {mode_label}"
    },
    "entry_delay_started": {
      "title": "Entry delay started",
      "message": "{sensor_name} opened while {alarm_state_label}. Disarm within {remaining_text} to prevent the alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Entry delay started",
      "message": "{sensor_name} opened while {alarm_state_label}. Disarm within {remaining_text} to prevent the alarm."
    },
    "alarm_armed": {
      "title": "🔒 Alarm Armed",
      "message": "Mode: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm Armed",
      "message": "{user_name} armed the alarm · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Disarmed",
      "message": "System disarmed"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Disarmed",
      "message": "{user_name} disarmed the alarm"
    },
    "failed_pin": {
      "title": "⚠️ Failed PIN Attempt",
      "message": "Possible unauthorized access"
    },
    "locked_out": {
      "title": "🔒 System Locked",
      "message": "Too many attempts. Locked for {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Duress Alert",
      "message": "{trigger} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS emergency active",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS emergency active",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Disarm accepted",
      "message": "The alarm was disarmed from the notification action."
    },
    "alarm_action_disarm_rejected": {
      "title": "Disarm rejected",
      "message": "The alarm could not be disarmed from the notification action."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Entry delay disarmed",
      "message": "The entry-delay warning was disarmed."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Entry delay disarm rejected",
      "message": "The entry-delay warning could not be disarmed from the notification action."
    },
    "sos_action_clear_accepted": {
      "title": "SOS cleared",
      "message": "The SOS incident was cleared."
    },
    "sos_action_clear_rejected": {
      "title": "SOS clear rejected",
      "message": "The SOS incident could not be cleared."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS acknowledged",
      "message": "The SOS incident was acknowledged. Clear it when the emergency is resolved."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS acknowledge rejected",
      "message": "The SOS incident could not be acknowledged."
    },
    "notification_action_expired": {
      "title": "Action expired",
      "message": "This no-PIN notification action has expired. Open RUBISE Home Alarm for the current status."
    },
    "notification_action_no_longer_applies": {
      "title": "Action no longer applies",
      "message": "This notification action no longer matches the current alarm or incident state."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Quick Arm available",
      "message": "{departure_entity_name} left Home. Tap to arm the alarm in {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Arm the alarm?",
      "message": "{rule_name} asks to arm the alarm in {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm armed {mode_label}",
      "message": "Alarm armed by phone departure at {time} after {departure_subjects} left."
    },
    "phone_departure_arm_blocked": {
      "title": "Arm request not applied",
      "message": "The alarm is already armed in {current_mode}. Disarm and re-arm to change mode."
    },
    "phone_departure_arm_failed": {
      "title": "Departure arm failed",
      "message": "{mode_label} could not be requested after departure. Reason: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Departure arm skipped",
      "message": "{profile_name} did not request arming. Reason: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Arm request not applied",
      "message": "The alarm is already armed in {current_mode}. Disarm and re-arm to change mode."
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor Silent",
      "message": "{sensor} inactive for {days} days"
    },
    "sensor_offline": {
      "title": "📴 Sensor Offline",
      "message": "{sensor} stopped reporting"
    },
    "sensor_battery_low": {
      "title": "🪫 Low Battery",
      "message": "{sensor} battery is low"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensor Tamper",
      "message": "{sensor} reports tampering"
    },
    "sensor_alert": {
      "title": "⚠️ Sensor Alert",
      "message": "{sensor} detected activity"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensor Alert",
      "message": "{sensor_name} was opened"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensor Alert",
      "message": "{sensor_name} detected motion"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensor Alert",
      "message": "{sensor_name} detected water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensor Alert",
      "message": "{sensor_name} detected smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensor Alert",
      "message": "{sensor_name} detected gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Test alert",
      "message": "Test of {rule_name}. The alarm was not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Still Active",
      "message": "The alarm has been active for {duration_text}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm still triggered",
      "message": "The alarm has been triggered for {duration_text}. Latest sensor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm still triggered",
      "message": "The alarm has been triggered for {duration_text}. Latest sensor: {sensor}."
    },
    "alarm_escalation": {
      "title": "Alarm escalation",
      "message": "The alarm is still active after {duration_text}."
    },
    "sos_still_active_reminder": {
      "title": "SOS incident still active",
      "message": "Incident {incident_id} has been active for {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS incident still active",
      "message": "Incident {incident_id} has been active for {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS incident still active",
      "message": "Incident {incident_id} has been active for {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS incident still active",
      "message": "Incident {incident_id} has been active for {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS escalation",
      "message": "An SOS / Duress incident is still active after {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS escalation",
      "message": "An SOS / Duress incident is still active after {duration_text}."
    },
    "alarm_action_silence_accepted": {
      "title": "Siren silenced",
      "message": "The siren was silenced. The alarm is still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren not silenced",
      "message": "The siren could not be silenced from the notification action."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armed with sensors open",
      "message": "{sensor} • {mode_label}"
    }
  },
  "fr": {
    "alarm_triggered": {
      "title": "🚨 Alarme déclenchée",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarme armée",
      "message": "Mode : {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarme armée",
      "message": "{user_name} a armé l'alarme · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarme désarmée",
      "message": "Système désarmé"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarme désarmée",
      "message": "{user_name} a désarmé l'alarme"
    },
    "failed_pin": {
      "title": "⚠️ Tentative de code PIN échouée",
      "message": "Accès non autorisé possible"
    },
    "locked_out": {
      "title": "🔒 Système verrouillé",
      "message": "Trop de tentatives. Verrouillé pendant {lockout_text}"
    },
    "sos_triggered": {
      "title": "Alerte SOS / Contrainte",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Capteur muet",
      "message": "{sensor} : aucune activité depuis {days} jours"
    },
    "sensor_alert": {
      "title": "⚠️ Alerte de capteur",
      "message": "{sensor} a détecté une activité"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alerte de capteur",
      "message": "Ouverture détectée : {sensor_name}"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alerte de capteur",
      "message": "{sensor_name} a détecté un mouvement"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alerte de capteur",
      "message": "{sensor_name} a détecté de l'eau"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alerte de capteur",
      "message": "{sensor_name} a détecté de la fumée"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alerte de capteur",
      "message": "{sensor_name} a détecté du gaz"
    },
    "sensor_alert_test": {
      "title": "🧪 Alerte de test",
      "message": "Test de {rule_name}. L'alarme ne s'est pas déclenchée."
    },
    "alarm_still_active": {
      "title": "🚨 Alarme toujours active",
      "message": "L'alarme est active depuis {duration_text}."
    },
    "alarm_escalation": {
      "title": "Escalade de l'alarme",
      "message": "L'alarme est toujours active au bout de {duration_text}."
    },
    "sos_escalation": {
      "title": "Escalade du SOS",
      "message": "Un incident SOS / Contrainte est toujours en cours au bout de {duration_text}."
    },
    "duress_escalation": {
      "title": "Escalade du SOS",
      "message": "Un incident SOS / Contrainte est toujours en cours au bout de {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarme déclenchée",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Urgence SOS en cours",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Urgence SOS en cours",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Désarmement accepté",
      "message": "L'alarme a été désarmée depuis l'action de la notification."
    },
    "alarm_action_disarm_rejected": {
      "title": "Désarmement refusé",
      "message": "L'alarme n'a pas pu être désarmée depuis l'action de la notification."
    },
    "sos_action_clear_accepted": {
      "title": "SOS clôturé",
      "message": "L'incident SOS a été clôturé."
    },
    "sos_action_clear_rejected": {
      "title": "Clôture du SOS refusée",
      "message": "L'incident SOS n'a pas pu être clôturé."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS acquitté",
      "message": "L'incident SOS a été acquitté. Clôturez-le une fois l'urgence résolue."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Acquittement du SOS refusé",
      "message": "L'incident SOS n'a pas pu être acquitté."
    },
    "notification_action_expired": {
      "title": "Action expirée",
      "message": "Cette action de notification sans code PIN a expiré. Ouvrez RUBISE Home Alarm pour connaître l'état actuel."
    },
    "notification_action_no_longer_applies": {
      "title": "Action devenue sans objet",
      "message": "Cette action de notification ne correspond plus à l'état actuel de l'alarme ou de l'incident."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarme toujours déclenchée",
      "message": "L'alarme est déclenchée depuis {duration_text}. Dernier capteur : {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarme toujours déclenchée",
      "message": "L'alarme est déclenchée depuis {duration_text}. Dernier capteur : {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Incident SOS toujours en cours",
      "message": "L'incident {incident_id} est en cours depuis {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incident SOS toujours en cours",
      "message": "L'incident {incident_id} est en cours depuis {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Incident SOS toujours en cours",
      "message": "L'incident {incident_id} est en cours depuis {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incident SOS toujours en cours",
      "message": "L'incident {incident_id} est en cours depuis {duration_text}."
    },
    "entry_delay_started": {
      "title": "Délai d'entrée lancé",
      "message": "Ouverture détectée sur {sensor_name} — état : {alarm_state_label}. Désarmez d'ici {remaining_text} pour éviter l'alarme."
    },
    "entry_delay_started_actionable": {
      "title": "Délai d'entrée lancé",
      "message": "Ouverture détectée sur {sensor_name} — état : {alarm_state_label}. Désarmez d'ici {remaining_text} pour éviter l'alarme."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Délai d'entrée désarmé",
      "message": "L'alarme a été désarmée pendant le délai d'entrée."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Désarmement pendant le délai d'entrée refusé",
      "message": "L'alarme n'a pas pu être désarmée pendant le délai d'entrée depuis l'action de la notification."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Armement rapide disponible",
      "message": "{departure_entity_name} a quitté la maison. Touchez pour armer l'alarme en mode {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Armer l'alarme ?",
      "message": "{rule_name} demande d'armer l'alarme en mode {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarme armée : {mode_label}",
      "message": "Alarme armée à {time} par le départ du téléphone ({departure_subjects})."
    },
    "phone_departure_arm_blocked": {
      "title": "Demande d'armement non appliquée",
      "message": "L'alarme est déjà armée en mode {current_mode}. Désarmez puis réarmez pour changer de mode."
    },
    "phone_departure_arm_failed": {
      "title": "Échec de l'armement au départ",
      "message": "Le mode {mode_label} n'a pas pu être demandé après le départ. Motif : {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Armement au départ ignoré",
      "message": "{profile_name} n'a pas demandé l'armement. Motif : {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Demande d'armement non appliquée",
      "message": "L'alarme est déjà armée en mode {current_mode}. Désarmez puis réarmez pour changer de mode."
    },
    "sensor_battery_low": {
      "title": "🪫 Pile faible",
      "message": "La pile de {sensor} est faible"
    },
    "sensor_offline": {
      "title": "📴 Capteur hors ligne",
      "message": "{sensor} ne communique plus"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotage d'un capteur",
      "message": "{sensor} signale un sabotage"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirène coupée",
      "message": "La sirène a été coupée. L'alarme reste déclenchée."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirène non coupée",
      "message": "La sirène n'a pas pu être coupée depuis l'action de la notification."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armée avec des capteurs ouverts",
      "message": "{sensor} • {mode_label}"
    }
  },
  "es": {
    "alarm_triggered": {
      "title": "🚨 Alarma disparada",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarma armada",
      "message": "Modo: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarma armada",
      "message": "{user_name} armó la alarma · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarma desarmada",
      "message": "Sistema desarmado"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarma desarmada",
      "message": "{user_name} desarmó la alarma"
    },
    "failed_pin": {
      "title": "⚠️ Intento de PIN fallido",
      "message": "Posible acceso no autorizado"
    },
    "locked_out": {
      "title": "🔒 Sistema bloqueado",
      "message": "Demasiados intentos. Bloqueado durante {lockout_text}"
    },
    "sos_triggered": {
      "title": "Alerta de SOS / Coacción",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor silencioso",
      "message": "{sensor} inactivo desde hace {days} días"
    },
    "sensor_alert": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor} detectó actividad"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} se abrió"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detectó movimiento"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detectó agua"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detectó humo"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detectó gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Alerta de prueba",
      "message": "Prueba de {rule_name}. La alarma no se disparó."
    },
    "alarm_still_active": {
      "title": "🚨 La alarma sigue activa",
      "message": "La alarma lleva activa {duration_text}."
    },
    "alarm_escalation": {
      "title": "Escalado de alarma",
      "message": "La alarma sigue activa tras {duration_text}."
    },
    "sos_escalation": {
      "title": "Escalado de SOS",
      "message": "Un incidente de SOS / Coacción sigue activo tras {duration_text}."
    },
    "duress_escalation": {
      "title": "Escalado de SOS",
      "message": "Un incidente de SOS / Coacción sigue activo tras {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarma disparada",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Emergencia SOS activa",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Emergencia SOS activa",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Desarmado aceptado",
      "message": "La alarma se desarmó desde la acción de la notificación."
    },
    "alarm_action_disarm_rejected": {
      "title": "Desarmado rechazado",
      "message": "No se pudo desarmar la alarma desde la acción de la notificación."
    },
    "sos_action_clear_accepted": {
      "title": "SOS cerrado",
      "message": "Se cerró el incidente de SOS."
    },
    "sos_action_clear_rejected": {
      "title": "Cierre de SOS rechazado",
      "message": "No se pudo cerrar el incidente de SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS reconocido",
      "message": "Se reconoció el incidente de SOS. Ciérralo cuando se resuelva la emergencia."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Reconocimiento de SOS rechazado",
      "message": "No se pudo reconocer el incidente de SOS."
    },
    "notification_action_expired": {
      "title": "Acción caducada",
      "message": "Esta acción de notificación sin PIN ha caducado. Abre RUBISE Home Alarm para ver el estado actual."
    },
    "notification_action_no_longer_applies": {
      "title": "La acción ya no se aplica",
      "message": "Esta acción de notificación ya no coincide con el estado actual de la alarma o del incidente."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarma aún disparada",
      "message": "La alarma lleva disparada {duration_text}. Último sensor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarma aún disparada",
      "message": "La alarma lleva disparada {duration_text}. Último sensor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Incidente de SOS aún activo",
      "message": "El incidente {incident_id} lleva activo {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidente de SOS aún activo",
      "message": "El incidente {incident_id} lleva activo {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Incidente de SOS aún activo",
      "message": "El incidente {incident_id} lleva activo {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidente de SOS aún activo",
      "message": "El incidente {incident_id} lleva activo {duration_text}."
    },
    "entry_delay_started": {
      "title": "Retardo de entrada iniciado",
      "message": "{sensor_name} se abrió con la alarma {alarm_state_label}. Desarma en {remaining_text} para evitar que suene la alarma."
    },
    "entry_delay_started_actionable": {
      "title": "Retardo de entrada iniciado",
      "message": "{sensor_name} se abrió con la alarma {alarm_state_label}. Desarma en {remaining_text} para evitar que suene la alarma."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Retardo de entrada desarmado",
      "message": "Se desarmó el aviso del retardo de entrada."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Desarmado del retardo de entrada rechazado",
      "message": "No se pudo desarmar el aviso del retardo de entrada desde la acción de la notificación."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Armado rápido disponible",
      "message": "{departure_entity_name} ha salido de casa. Toca para armar la alarma en modo {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "¿Armar la alarma?",
      "message": "{rule_name} pide armar la alarma en modo {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarma armada: {mode_label}",
      "message": "Alarma armada por la salida del teléfono a las {time}, tras la salida de {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Solicitud de armado no aplicada",
      "message": "La alarma ya está armada en modo {current_mode}. Desarma y vuelve a armar para cambiar de modo."
    },
    "phone_departure_arm_failed": {
      "title": "Falló el armado por salida",
      "message": "No se pudo solicitar {mode_label} tras la salida. Motivo: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Armado por salida omitido",
      "message": "{profile_name} no solicitó el armado. Motivo: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Solicitud de armado no aplicada",
      "message": "La alarma ya está armada en modo {current_mode}. Desarma y vuelve a armar para cambiar de modo."
    },
    "sensor_battery_low": {
      "title": "🪫 Batería baja",
      "message": "La batería de {sensor} está baja"
    },
    "sensor_offline": {
      "title": "📴 Sensor sin conexión",
      "message": "{sensor} dejó de informar"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaje de sensor",
      "message": "{sensor} informa de un sabotaje"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena silenciada",
      "message": "Se silenció la sirena. La alarma sigue disparada."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena sin silenciar",
      "message": "No se pudo silenciar la sirena desde la acción de la notificación."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armada con sensores abiertos",
      "message": "{sensor} • {mode_label}"
    }
  },
  "pt-PT": {
    "alarm_triggered": {
      "title": "🚨 Alarme disparado",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarme armado",
      "message": "Modo: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarme armado",
      "message": "{user_name} armou o alarme · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarme desarmado",
      "message": "Sistema desarmado"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarme desarmado",
      "message": "{user_name} desarmou o alarme"
    },
    "failed_pin": {
      "title": "⚠️ Tentativa de PIN falhada",
      "message": "Possível acesso não autorizado"
    },
    "locked_out": {
      "title": "🔒 Sistema bloqueado",
      "message": "Demasiadas tentativas. Bloqueado durante {lockout_text}"
    },
    "sos_triggered": {
      "title": "Alerta SOS / Coação",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor em silêncio",
      "message": "{sensor} inativo há {days} dias"
    },
    "sensor_alert": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor} detetou atividade"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} foi aberto"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detetou movimento"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detetou água"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detetou fumo"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detetou gás"
    },
    "sensor_alert_test": {
      "title": "🧪 Alerta de teste",
      "message": "Teste de {rule_name}. O alarme não foi disparado."
    },
    "alarm_still_active": {
      "title": "🚨 Alarme ainda ativo",
      "message": "O alarme está ativo há {duration_text}."
    },
    "alarm_escalation": {
      "title": "Escalonamento do alarme",
      "message": "O alarme continua ativo após {duration_text}."
    },
    "sos_escalation": {
      "title": "Escalonamento de SOS",
      "message": "Um incidente de SOS / Coação continua ativo após {duration_text}."
    },
    "duress_escalation": {
      "title": "Escalonamento de SOS",
      "message": "Um incidente de SOS / Coação continua ativo após {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarme disparado",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Emergência SOS ativa",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Emergência SOS ativa",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Desarme aceite",
      "message": "O alarme foi desarmado a partir da ação da notificação."
    },
    "alarm_action_disarm_rejected": {
      "title": "Desarme rejeitado",
      "message": "Não foi possível desarmar o alarme a partir da ação da notificação."
    },
    "sos_action_clear_accepted": {
      "title": "SOS encerrado",
      "message": "O incidente SOS foi encerrado."
    },
    "sos_action_clear_rejected": {
      "title": "Encerramento do SOS rejeitado",
      "message": "Não foi possível encerrar o incidente SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS recebido",
      "message": "A receção do incidente SOS foi confirmada. Encerre-o quando a emergência estiver resolvida."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Confirmação de receção do SOS rejeitada",
      "message": "Não foi possível confirmar a receção do incidente SOS."
    },
    "notification_action_expired": {
      "title": "Ação expirada",
      "message": "Esta ação de notificação sem PIN expirou. Abra o RUBISE Home Alarm para ver o estado atual."
    },
    "notification_action_no_longer_applies": {
      "title": "A ação já não se aplica",
      "message": "Esta ação de notificação já não corresponde ao estado atual do alarme ou do incidente."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarme ainda disparado",
      "message": "O alarme está disparado há {duration_text}. Sensor mais recente: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarme ainda disparado",
      "message": "O alarme está disparado há {duration_text}. Sensor mais recente: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Incidente SOS ainda ativo",
      "message": "O incidente {incident_id} está ativo há {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidente SOS ainda ativo",
      "message": "O incidente {incident_id} está ativo há {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Incidente SOS ainda ativo",
      "message": "O incidente {incident_id} está ativo há {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidente SOS ainda ativo",
      "message": "O incidente {incident_id} está ativo há {duration_text}."
    },
    "entry_delay_started": {
      "title": "Atraso de entrada iniciado",
      "message": "{sensor_name} foi aberto com o alarme {alarm_state_label}. Desarme em {remaining_text} para evitar o alarme."
    },
    "entry_delay_started_actionable": {
      "title": "Atraso de entrada iniciado",
      "message": "{sensor_name} foi aberto com o alarme {alarm_state_label}. Desarme em {remaining_text} para evitar o alarme."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Atraso de entrada desarmado",
      "message": "O aviso de atraso de entrada foi desarmado."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Desarme no atraso de entrada rejeitado",
      "message": "Não foi possível desarmar o aviso de atraso de entrada a partir da ação da notificação."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Armar rápido disponível",
      "message": "{departure_entity_name} saiu de casa. Toque para armar o alarme em {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Armar o alarme?",
      "message": "{rule_name} pede para armar o alarme em {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarme armado {mode_label}",
      "message": "Alarme armado por saída do telemóvel às {time}, depois de {departure_subjects} sair."
    },
    "phone_departure_arm_blocked": {
      "title": "Pedido de armar não aplicado",
      "message": "O alarme já está armado em {current_mode}. Desarme e volte a armar para mudar de modo."
    },
    "phone_departure_arm_failed": {
      "title": "O armar por saída falhou",
      "message": "Não foi possível pedir {mode_label} após a saída. Motivo: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Armar por saída ignorado",
      "message": "{profile_name} não pediu o armar. Motivo: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Pedido de armar não aplicado",
      "message": "O alarme já está armado em {current_mode}. Desarme e volte a armar para mudar de modo."
    },
    "sensor_battery_low": {
      "title": "🪫 Bateria fraca",
      "message": "A bateria de {sensor} está fraca"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{sensor} deixou de comunicar"
    },
    "sensor_tamper": {
      "title": "⚠️ Antissabotagem do sensor",
      "message": "{sensor} comunica sabotagem"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene silenciada",
      "message": "A sirene foi silenciada. O alarme continua disparado."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene não silenciada",
      "message": "Não foi possível silenciar a sirene a partir da ação da notificação."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armado com sensores abertos",
      "message": "{sensor} • {mode_label}"
    }
  },
  "pt-BR": {
    "alarm_triggered": {
      "title": "🚨 Alarme disparado",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarme armado",
      "message": "Modo: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarme armado",
      "message": "{user_name} armou o alarme · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarme desarmado",
      "message": "Sistema desarmado"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarme desarmado",
      "message": "{user_name} desarmou o alarme"
    },
    "failed_pin": {
      "title": "⚠️ Tentativa de PIN malsucedida",
      "message": "Possível acesso não autorizado"
    },
    "locked_out": {
      "title": "🔒 Sistema bloqueado",
      "message": "Muitas tentativas. Bloqueado por {lockout_text}"
    },
    "sos_triggered": {
      "title": "Alerta de SOS / Coação",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor em silêncio",
      "message": "{sensor} inativo há {days} dias"
    },
    "sensor_alert": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor} detectou atividade"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} foi aberto"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detectou movimento"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detectou água"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detectou fumaça"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alerta de sensor",
      "message": "{sensor_name} detectou gás"
    },
    "sensor_alert_test": {
      "title": "🧪 Alerta de teste",
      "message": "Teste de {rule_name}. O alarme não foi disparado."
    },
    "alarm_still_active": {
      "title": "🚨 Alarme ainda ativo",
      "message": "O alarme está ativo há {duration_text}."
    },
    "alarm_escalation": {
      "title": "Escalonamento do alarme",
      "message": "O alarme continua ativo após {duration_text}."
    },
    "sos_escalation": {
      "title": "Escalonamento de SOS",
      "message": "Um incidente de SOS / Coação continua ativo após {duration_text}."
    },
    "duress_escalation": {
      "title": "Escalonamento de SOS",
      "message": "Um incidente de SOS / Coação continua ativo após {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarme disparado",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Emergência SOS ativa",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Emergência SOS ativa",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Desarme aceito",
      "message": "O alarme foi desarmado pela ação da notificação."
    },
    "alarm_action_disarm_rejected": {
      "title": "Desarme rejeitado",
      "message": "Não foi possível desarmar o alarme pela ação da notificação."
    },
    "sos_action_clear_accepted": {
      "title": "SOS encerrado",
      "message": "O incidente de SOS foi encerrado."
    },
    "sos_action_clear_rejected": {
      "title": "Encerramento do SOS rejeitado",
      "message": "Não foi possível encerrar o incidente de SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS reconhecido",
      "message": "O incidente de SOS foi reconhecido. Encerre-o quando a emergência estiver resolvida."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Reconhecimento do SOS rejeitado",
      "message": "Não foi possível reconhecer o incidente de SOS."
    },
    "notification_action_expired": {
      "title": "Ação expirada",
      "message": "Esta ação de notificação sem PIN expirou. Abra o RUBISE Home Alarm para ver o estado atual."
    },
    "notification_action_no_longer_applies": {
      "title": "A ação não se aplica mais",
      "message": "Esta ação de notificação não corresponde mais ao estado atual do alarme ou do incidente."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarme ainda disparado",
      "message": "O alarme está disparado há {duration_text}. Último sensor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarme ainda disparado",
      "message": "O alarme está disparado há {duration_text}. Último sensor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Incidente de SOS ainda ativo",
      "message": "O incidente {incident_id} está ativo há {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidente de SOS ainda ativo",
      "message": "O incidente {incident_id} está ativo há {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Incidente de SOS ainda ativo",
      "message": "O incidente {incident_id} está ativo há {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidente de SOS ainda ativo",
      "message": "O incidente {incident_id} está ativo há {duration_text}."
    },
    "entry_delay_started": {
      "title": "Atraso de entrada iniciado",
      "message": "{sensor_name} foi aberto com o alarme em {alarm_state_label}. Desarme em até {remaining_text} para evitar o alarme."
    },
    "entry_delay_started_actionable": {
      "title": "Atraso de entrada iniciado",
      "message": "{sensor_name} foi aberto com o alarme em {alarm_state_label}. Desarme em até {remaining_text} para evitar o alarme."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Atraso de entrada desarmado",
      "message": "O aviso do atraso de entrada foi desarmado."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Desarme do atraso de entrada rejeitado",
      "message": "Não foi possível desarmar o aviso do atraso de entrada pela ação da notificação."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Armação rápida disponível",
      "message": "{departure_entity_name} saiu de casa. Toque para armar o alarme no modo {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Armar o alarme?",
      "message": "{rule_name} pede para armar o alarme no modo {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarme armado: {mode_label}",
      "message": "Alarme armado pela saída do celular às {time}, depois que {departure_subjects} saiu."
    },
    "phone_departure_arm_blocked": {
      "title": "Pedido de armação não aplicado",
      "message": "O alarme já está armado no modo {current_mode}. Desarme e arme de novo para mudar o modo."
    },
    "phone_departure_arm_failed": {
      "title": "Falha ao armar na saída",
      "message": "Não foi possível solicitar o modo {mode_label} após a saída. Motivo: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Armação na saída ignorada",
      "message": "{profile_name} não solicitou a armação. Motivo: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Pedido de armação não aplicado",
      "message": "O alarme já está armado no modo {current_mode}. Desarme e arme de novo para mudar o modo."
    },
    "sensor_battery_low": {
      "title": "🪫 Bateria fraca",
      "message": "A bateria de {sensor} está fraca"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{sensor} parou de informar"
    },
    "sensor_tamper": {
      "title": "⚠️ Violação de sensor",
      "message": "{sensor} informa violação"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene silenciada",
      "message": "A sirene foi silenciada. O alarme continua disparado."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene não silenciada",
      "message": "Não foi possível silenciar a sirene pela ação da notificação."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armado com sensores abertos",
      "message": "{sensor} • {mode_label}"
    }
  },
  "it": {
    "alarm_triggered": {
      "title": "🚨 Allarme scattato",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Allarme inserito",
      "message": "Modalità: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Allarme inserito",
      "message": "{user_name} ha inserito l'allarme · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Allarme disinserito",
      "message": "Sistema disinserito"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Allarme disinserito",
      "message": "{user_name} ha disinserito l'allarme"
    },
    "failed_pin": {
      "title": "⚠️ Tentativo di PIN errato",
      "message": "Possibile accesso non autorizzato"
    },
    "locked_out": {
      "title": "🔒 Sistema bloccato",
      "message": "Troppi tentativi. Bloccato per {lockout_text}"
    },
    "sos_triggered": {
      "title": "Avviso SOS / Coercizione",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensore silenzioso",
      "message": "{sensor} inattivo da {days} giorni"
    },
    "sensor_alert": {
      "title": "⚠️ Avviso del sensore",
      "message": "{sensor} ha rilevato attività"
    },
    "sensor_alert_open": {
      "title": "⚠️ Avviso del sensore",
      "message": "{sensor_name} è stato aperto"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Avviso del sensore",
      "message": "{sensor_name} ha rilevato movimento"
    },
    "sensor_alert_water": {
      "title": "⚠️ Avviso del sensore",
      "message": "{sensor_name} ha rilevato acqua"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Avviso del sensore",
      "message": "{sensor_name} ha rilevato fumo"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Avviso del sensore",
      "message": "{sensor_name} ha rilevato gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Avviso di prova",
      "message": "Prova di {rule_name}. L'allarme non è scattato."
    },
    "alarm_still_active": {
      "title": "🚨 Allarme ancora attivo",
      "message": "L'allarme è attivo da {duration_text}."
    },
    "alarm_escalation": {
      "title": "Escalation dell'allarme",
      "message": "L'allarme è ancora attivo dopo {duration_text}."
    },
    "sos_escalation": {
      "title": "Escalation SOS",
      "message": "Un incidente SOS / Coercizione è ancora attivo dopo {duration_text}."
    },
    "duress_escalation": {
      "title": "Escalation SOS",
      "message": "Un incidente SOS / Coercizione è ancora attivo dopo {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Allarme scattato",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Emergenza SOS in corso",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Emergenza SOS in corso",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Disinserimento accettato",
      "message": "L'allarme è stato disinserito dall'azione della notifica."
    },
    "alarm_action_disarm_rejected": {
      "title": "Disinserimento rifiutato",
      "message": "Non è stato possibile disinserire l'allarme dall'azione della notifica."
    },
    "sos_action_clear_accepted": {
      "title": "SOS chiuso",
      "message": "L'incidente SOS è stato chiuso."
    },
    "sos_action_clear_rejected": {
      "title": "Chiusura SOS rifiutata",
      "message": "Non è stato possibile chiudere l'incidente SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS preso in carico",
      "message": "L'incidente SOS è stato preso in carico. Chiudilo quando l'emergenza è risolta."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Presa in carico dell'SOS rifiutata",
      "message": "Non è stato possibile prendere in carico l'incidente SOS."
    },
    "notification_action_expired": {
      "title": "Azione scaduta",
      "message": "Questa azione di notifica senza PIN è scaduta. Apri RUBISE Home Alarm per lo stato attuale."
    },
    "notification_action_no_longer_applies": {
      "title": "Azione non più valida",
      "message": "Questa azione di notifica non corrisponde più allo stato attuale dell'allarme o dell'incidente."
    },
    "alarm_still_triggered_reminder": {
      "title": "Allarme ancora in corso",
      "message": "L'allarme è in corso da {duration_text}. Ultimo sensore: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Allarme ancora in corso",
      "message": "L'allarme è in corso da {duration_text}. Ultimo sensore: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Incidente SOS ancora attivo",
      "message": "L'incidente {incident_id} è attivo da {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidente SOS ancora attivo",
      "message": "L'incidente {incident_id} è attivo da {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Incidente SOS ancora attivo",
      "message": "L'incidente {incident_id} è attivo da {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidente SOS ancora attivo",
      "message": "L'incidente {incident_id} è attivo da {duration_text}."
    },
    "entry_delay_started": {
      "title": "Ritardo di ingresso avviato",
      "message": "{sensor_name} è stato aperto con l'allarme {alarm_state_label}. Disinserisci entro {remaining_text} per evitare l'allarme."
    },
    "entry_delay_started_actionable": {
      "title": "Ritardo di ingresso avviato",
      "message": "{sensor_name} è stato aperto con l'allarme {alarm_state_label}. Disinserisci entro {remaining_text} per evitare l'allarme."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Ritardo di ingresso disinserito",
      "message": "L'avviso del ritardo di ingresso è stato disinserito."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Disinserimento del ritardo di ingresso rifiutato",
      "message": "Non è stato possibile disinserire l'avviso del ritardo di ingresso dall'azione della notifica."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Inserimento rapido disponibile",
      "message": "{departure_entity_name} ha lasciato casa. Tocca per inserire l'allarme in modalità {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Inserire l'allarme?",
      "message": "{rule_name} chiede di inserire l'allarme in modalità {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Allarme inserito {mode_label}",
      "message": "Allarme inserito dall'uscita del telefono alle {time}, dopo l'uscita di {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Richiesta di inserimento non applicata",
      "message": "L'allarme è già inserito in modalità {current_mode}. Disinserisci e inserisci di nuovo per cambiare modalità."
    },
    "phone_departure_arm_failed": {
      "title": "Inserimento all'uscita non riuscito",
      "message": "Non è stato possibile richiedere {mode_label} dopo l'uscita. Motivo: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Inserimento all'uscita saltato",
      "message": "{profile_name} non ha richiesto l'inserimento. Motivo: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Richiesta di inserimento non applicata",
      "message": "L'allarme è già inserito in modalità {current_mode}. Disinserisci e inserisci di nuovo per cambiare modalità."
    },
    "sensor_battery_low": {
      "title": "🪫 Batteria scarica",
      "message": "La batteria di {sensor} è scarica"
    },
    "sensor_offline": {
      "title": "📴 Sensore offline",
      "message": "{sensor} ha smesso di riportare"
    },
    "sensor_tamper": {
      "title": "⚠️ Manomissione del sensore",
      "message": "{sensor} segnala una manomissione"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena silenziata",
      "message": "La sirena è stata silenziata. L'allarme è ancora in corso."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena non silenziata",
      "message": "Non è stato possibile silenziare la sirena dall'azione della notifica."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Inserito con sensori aperti",
      "message": "{sensor} • {mode_label}"
    }
  },
  "de": {
    "alarm_triggered": {
      "title": "🚨 Alarm ausgelöst",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm scharf",
      "message": "Modus: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm scharf",
      "message": "{user_name} hat den Alarm scharf geschaltet · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm unscharf",
      "message": "System unscharf geschaltet"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm unscharf",
      "message": "{user_name} hat den Alarm unscharf geschaltet"
    },
    "failed_pin": {
      "title": "⚠️ Falscher PIN-Versuch",
      "message": "Möglicher unbefugter Zugriff"
    },
    "locked_out": {
      "title": "🔒 System gesperrt",
      "message": "Zu viele Versuche. Gesperrt für {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS- / Nötigungsalarm",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor still",
      "message": "{sensor} seit {days} Tagen inaktiv"
    },
    "sensor_alert": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{sensor} hat Aktivität erkannt"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{sensor_name} wurde geöffnet"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{sensor_name} hat Bewegung erkannt"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{sensor_name} hat Wasser erkannt"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{sensor_name} hat Rauch erkannt"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensor-Meldung",
      "message": "{sensor_name} hat Gas erkannt"
    },
    "sensor_alert_test": {
      "title": "🧪 Testmeldung",
      "message": "Test von {rule_name}. Der Alarm wurde nicht ausgelöst."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm weiterhin aktiv",
      "message": "Der Alarm ist seit {duration_text} aktiv."
    },
    "alarm_escalation": {
      "title": "Alarm-Eskalation",
      "message": "Der Alarm ist nach {duration_text} weiterhin aktiv."
    },
    "sos_escalation": {
      "title": "SOS-Eskalation",
      "message": "Ein SOS- / Nötigungsvorfall ist nach {duration_text} weiterhin aktiv."
    },
    "duress_escalation": {
      "title": "SOS-Eskalation",
      "message": "Ein SOS- / Nötigungsvorfall ist nach {duration_text} weiterhin aktiv."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm ausgelöst",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-Notfall aktiv",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-Notfall aktiv",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Unscharfschalten akzeptiert",
      "message": "Der Alarm wurde über die Benachrichtigungsaktion unscharf geschaltet."
    },
    "alarm_action_disarm_rejected": {
      "title": "Unscharfschalten abgelehnt",
      "message": "Der Alarm konnte über die Benachrichtigungsaktion nicht unscharf geschaltet werden."
    },
    "sos_action_clear_accepted": {
      "title": "SOS abgeschlossen",
      "message": "Der SOS-Vorfall wurde abgeschlossen."
    },
    "sos_action_clear_rejected": {
      "title": "Abschließen des SOS abgelehnt",
      "message": "Der SOS-Vorfall konnte nicht abgeschlossen werden."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS bestätigt",
      "message": "Der SOS-Vorfall wurde bestätigt. Schließe ihn ab, wenn der Notfall behoben ist."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Bestätigen des SOS abgelehnt",
      "message": "Der SOS-Vorfall konnte nicht bestätigt werden."
    },
    "notification_action_expired": {
      "title": "Aktion abgelaufen",
      "message": "Diese Benachrichtigungsaktion ohne PIN ist abgelaufen. Öffne RUBISE Home Alarm für den aktuellen Status."
    },
    "notification_action_no_longer_applies": {
      "title": "Aktion trifft nicht mehr zu",
      "message": "Diese Benachrichtigungsaktion passt nicht mehr zum aktuellen Alarm- oder Vorfallzustand."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm weiterhin ausgelöst",
      "message": "Der Alarm ist seit {duration_text} ausgelöst. Letzter Sensor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm weiterhin ausgelöst",
      "message": "Der Alarm ist seit {duration_text} ausgelöst. Letzter Sensor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-Vorfall weiterhin aktiv",
      "message": "Vorfall {incident_id} ist seit {duration_text} aktiv."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-Vorfall weiterhin aktiv",
      "message": "Vorfall {incident_id} ist seit {duration_text} aktiv."
    },
    "duress_still_active_reminder": {
      "title": "SOS-Vorfall weiterhin aktiv",
      "message": "Vorfall {incident_id} ist seit {duration_text} aktiv."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-Vorfall weiterhin aktiv",
      "message": "Vorfall {incident_id} ist seit {duration_text} aktiv."
    },
    "entry_delay_started": {
      "title": "Eingangsverzögerung gestartet",
      "message": "{sensor_name} wurde geöffnet (Status: {alarm_state_label}). Schalte innerhalb von {remaining_text} unscharf, um den Alarm zu verhindern."
    },
    "entry_delay_started_actionable": {
      "title": "Eingangsverzögerung gestartet",
      "message": "{sensor_name} wurde geöffnet (Status: {alarm_state_label}). Schalte innerhalb von {remaining_text} unscharf, um den Alarm zu verhindern."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Eingangsverzögerung unscharf geschaltet",
      "message": "Die Warnung der Eingangsverzögerung wurde unscharf geschaltet."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Unscharfschalten der Eingangsverzögerung abgelehnt",
      "message": "Die Warnung der Eingangsverzögerung konnte über die Benachrichtigungsaktion nicht unscharf geschaltet werden."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Schnell-Scharfschalten verfügbar",
      "message": "{departure_entity_name} hat Zuhause verlassen. Tippe, um den Alarm im Modus {mode_label} scharf zu schalten."
    },
    "smart_arm_confirmation": {
      "title": "Alarm scharf schalten?",
      "message": "{rule_name} möchte den Alarm im Modus {mode_label} scharf schalten."
    },
    "phone_departure_arm_success": {
      "title": "Alarm scharf: {mode_label}",
      "message": "Alarm um {time} per Abgang des Telefons scharf geschaltet, nachdem {departure_subjects} gegangen waren."
    },
    "phone_departure_arm_blocked": {
      "title": "Scharfschaltung nicht angewendet",
      "message": "Der Alarm ist bereits im Modus {current_mode} scharf. Schalte unscharf und erneut scharf, um den Modus zu ändern."
    },
    "phone_departure_arm_failed": {
      "title": "Scharfschalten beim Verlassen fehlgeschlagen",
      "message": "{mode_label} konnte nach dem Verlassen nicht angefordert werden. Grund: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Scharfschalten beim Verlassen übersprungen",
      "message": "{profile_name} hat kein Scharfschalten angefordert. Grund: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Scharfschaltung nicht angewendet",
      "message": "Der Alarm ist bereits im Modus {current_mode} scharf. Schalte unscharf und erneut scharf, um den Modus zu ändern."
    },
    "sensor_battery_low": {
      "title": "🪫 Batterie schwach",
      "message": "Die Batterie von {sensor} ist schwach"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{sensor} meldet sich nicht mehr"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensor-Sabotage",
      "message": "{sensor} meldet Sabotage"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene stummgeschaltet",
      "message": "Die Sirene wurde stummgeschaltet. Der Alarm ist weiterhin ausgelöst."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene nicht stummgeschaltet",
      "message": "Die Sirene konnte über die Benachrichtigungsaktion nicht stummgeschaltet werden."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Scharf bei offenen Sensoren",
      "message": "{sensor} • {mode_label}"
    }
  },
  "nl": {
    "alarm_triggered": {
      "title": "🚨 Alarm geactiveerd",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm ingeschakeld",
      "message": "Modus: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm ingeschakeld",
      "message": "{user_name} heeft het alarm ingeschakeld · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm uitgeschakeld",
      "message": "Systeem uitgeschakeld"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm uitgeschakeld",
      "message": "{user_name} heeft het alarm uitgeschakeld"
    },
    "failed_pin": {
      "title": "⚠️ Mislukte PIN-codepoging",
      "message": "Mogelijk onbevoegde toegang"
    },
    "locked_out": {
      "title": "🔒 Systeem vergrendeld",
      "message": "Te veel pogingen. Vergrendeld voor {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS- / dwangmelding",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor stil",
      "message": "{sensor} is {days} dagen inactief"
    },
    "sensor_alert": {
      "title": "⚠️ Sensormelding",
      "message": "{sensor} heeft activiteit gedetecteerd"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensormelding",
      "message": "{sensor_name} is geopend"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensormelding",
      "message": "{sensor_name} heeft beweging gedetecteerd"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensormelding",
      "message": "{sensor_name} heeft water gedetecteerd"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensormelding",
      "message": "{sensor_name} heeft rook gedetecteerd"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensormelding",
      "message": "{sensor_name} heeft gas gedetecteerd"
    },
    "sensor_alert_test": {
      "title": "🧪 Testmelding",
      "message": "Test van {rule_name}. Het alarm is niet geactiveerd."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm nog steeds actief",
      "message": "Het alarm is al {duration_text} actief."
    },
    "alarm_escalation": {
      "title": "Alarmescalatie",
      "message": "Het alarm is na {duration_text} nog steeds actief."
    },
    "sos_escalation": {
      "title": "SOS-escalatie",
      "message": "Een SOS- / dwangincident is na {duration_text} nog steeds actief."
    },
    "duress_escalation": {
      "title": "SOS-escalatie",
      "message": "Een SOS- / dwangincident is na {duration_text} nog steeds actief."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm geactiveerd",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-noodgeval actief",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-noodgeval actief",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Uitschakelen geaccepteerd",
      "message": "Het alarm is uitgeschakeld via de meldingsactie."
    },
    "alarm_action_disarm_rejected": {
      "title": "Uitschakelen geweigerd",
      "message": "Het alarm kon niet worden uitgeschakeld via de meldingsactie."
    },
    "sos_action_clear_accepted": {
      "title": "SOS afgesloten",
      "message": "Het SOS-incident is afgesloten."
    },
    "sos_action_clear_rejected": {
      "title": "SOS afsluiten geweigerd",
      "message": "Het SOS-incident kon niet worden afgesloten."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS bevestigd",
      "message": "Het SOS-incident is bevestigd. Sluit het af zodra het noodgeval is opgelost."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS bevestigen geweigerd",
      "message": "Het SOS-incident kon niet worden bevestigd."
    },
    "notification_action_expired": {
      "title": "Actie verlopen",
      "message": "Deze meldingsactie zonder PIN-code is verlopen. Open RUBISE Home Alarm voor de actuele status."
    },
    "notification_action_no_longer_applies": {
      "title": "Actie is niet meer van toepassing",
      "message": "Deze meldingsactie komt niet meer overeen met de huidige alarm- of incidentstatus."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm nog steeds geactiveerd",
      "message": "Het alarm is al {duration_text} geactiveerd. Laatste sensor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm nog steeds geactiveerd",
      "message": "Het alarm is al {duration_text} geactiveerd. Laatste sensor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-incident nog steeds actief",
      "message": "Incident {incident_id} is al {duration_text} actief."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-incident nog steeds actief",
      "message": "Incident {incident_id} is al {duration_text} actief."
    },
    "duress_still_active_reminder": {
      "title": "SOS-incident nog steeds actief",
      "message": "Incident {incident_id} is al {duration_text} actief."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-incident nog steeds actief",
      "message": "Incident {incident_id} is al {duration_text} actief."
    },
    "entry_delay_started": {
      "title": "Ingangsvertraging gestart",
      "message": "{sensor_name} is geopend terwijl {alarm_state_label}. Schakel uit binnen {remaining_text} om het alarm te voorkomen."
    },
    "entry_delay_started_actionable": {
      "title": "Ingangsvertraging gestart",
      "message": "{sensor_name} is geopend terwijl {alarm_state_label}. Schakel uit binnen {remaining_text} om het alarm te voorkomen."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Ingangsvertraging uitgeschakeld",
      "message": "De waarschuwing voor de ingangsvertraging is uitgeschakeld."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Uitschakelen tijdens ingangsvertraging geweigerd",
      "message": "De waarschuwing voor de ingangsvertraging kon niet worden uitgeschakeld via de meldingsactie."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Snel inschakelen beschikbaar",
      "message": "{departure_entity_name} heeft Thuis verlaten. Tik om het alarm in te schakelen in {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Het alarm inschakelen?",
      "message": "{rule_name} vraagt om het alarm in te schakelen in {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm ingeschakeld {mode_label}",
      "message": "Alarm ingeschakeld door vertrek van de telefoon om {time}, nadat {departure_subjects} was vertrokken."
    },
    "phone_departure_arm_blocked": {
      "title": "Inschakelverzoek niet toegepast",
      "message": "Het alarm is al ingeschakeld in {current_mode}. Schakel uit en schakel opnieuw in om de modus te wijzigen."
    },
    "phone_departure_arm_failed": {
      "title": "Inschakelen bij vertrek mislukt",
      "message": "{mode_label} kon na vertrek niet worden aangevraagd. Reden: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Inschakelen bij vertrek overgeslagen",
      "message": "{profile_name} heeft geen inschakeling aangevraagd. Reden: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Inschakelverzoek niet toegepast",
      "message": "Het alarm is al ingeschakeld in {current_mode}. Schakel uit en schakel opnieuw in om de modus te wijzigen."
    },
    "sensor_battery_low": {
      "title": "🪫 Batterij bijna leeg",
      "message": "De batterij van {sensor} is bijna leeg"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{sensor} meldt zich niet meer"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensorsabotage",
      "message": "{sensor} meldt sabotage"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene tot zwijgen gebracht",
      "message": "De sirene is tot zwijgen gebracht. Het alarm is nog steeds geactiveerd."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene niet tot zwijgen gebracht",
      "message": "De sirene kon niet via de meldingsactie tot zwijgen worden gebracht."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Ingeschakeld met open sensoren",
      "message": "{sensor} • {mode_label}"
    }
  },
  "ru": {
    "alarm_triggered": {
      "title": "🚨 Тревога",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Сигнализация на охране",
      "message": "Режим: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Сигнализация на охране",
      "message": "{user_name} поставил(а) сигнализацию на охрану · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Сигнализация снята с охраны",
      "message": "Система снята с охраны"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Сигнализация снята с охраны",
      "message": "{user_name} снял(а) сигнализацию с охраны"
    },
    "failed_pin": {
      "title": "⚠️ Неудачная попытка ввода PIN-кода",
      "message": "Возможен несанкционированный доступ"
    },
    "locked_out": {
      "title": "🔒 Система заблокирована",
      "message": "Слишком много попыток. Блокировка на {lockout_text}"
    },
    "sos_triggered": {
      "title": "Оповещение SOS / Принуждение",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Датчик молчит",
      "message": "{sensor} неактивен {days} дн."
    },
    "sensor_alert": {
      "title": "⚠️ Оповещение датчика",
      "message": "{sensor} обнаружил активность"
    },
    "sensor_alert_open": {
      "title": "⚠️ Оповещение датчика",
      "message": "{sensor_name} открыт"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Оповещение датчика",
      "message": "{sensor_name} обнаружил движение"
    },
    "sensor_alert_water": {
      "title": "⚠️ Оповещение датчика",
      "message": "{sensor_name} обнаружил воду"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Оповещение датчика",
      "message": "{sensor_name} обнаружил дым"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Оповещение датчика",
      "message": "{sensor_name} обнаружил газ"
    },
    "sensor_alert_test": {
      "title": "🧪 Тестовое оповещение",
      "message": "Проверка правила «{rule_name}». Тревога не была запущена."
    },
    "alarm_still_active": {
      "title": "🚨 Тревога продолжается",
      "message": "Тревога длится уже {duration_text}."
    },
    "alarm_escalation": {
      "title": "Эскалация тревоги",
      "message": "Тревога всё ещё активна через {duration_text}."
    },
    "sos_escalation": {
      "title": "Эскалация SOS",
      "message": "Инцидент SOS / принуждения всё ещё активен через {duration_text}."
    },
    "duress_escalation": {
      "title": "Эскалация SOS",
      "message": "Инцидент SOS / принуждения всё ещё активен через {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Тревога",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Активна экстренная ситуация SOS",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Активна экстренная ситуация SOS",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Снятие с охраны принято",
      "message": "Сигнализация снята с охраны действием из уведомления."
    },
    "alarm_action_disarm_rejected": {
      "title": "Снятие с охраны отклонено",
      "message": "Не удалось снять сигнализацию с охраны действием из уведомления."
    },
    "sos_action_clear_accepted": {
      "title": "SOS закрыт",
      "message": "Инцидент SOS закрыт."
    },
    "sos_action_clear_rejected": {
      "title": "Закрытие SOS отклонено",
      "message": "Не удалось закрыть инцидент SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS подтверждён",
      "message": "Инцидент SOS подтверждён. Закройте его, когда экстренная ситуация будет устранена."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Подтверждение SOS отклонено",
      "message": "Не удалось подтвердить инцидент SOS."
    },
    "notification_action_expired": {
      "title": "Действие истекло",
      "message": "Срок действия этого действия из уведомления без PIN-кода истёк. Откройте RUBISE Home Alarm, чтобы увидеть текущее состояние."
    },
    "notification_action_no_longer_applies": {
      "title": "Действие больше не актуально",
      "message": "Это действие из уведомления больше не соответствует текущему состоянию сигнализации или инцидента."
    },
    "alarm_still_triggered_reminder": {
      "title": "Тревога продолжается",
      "message": "Тревога длится уже {duration_text}. Последний датчик: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Тревога продолжается",
      "message": "Тревога длится уже {duration_text}. Последний датчик: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Инцидент SOS всё ещё активен",
      "message": "Инцидент {incident_id} активен уже {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Инцидент SOS всё ещё активен",
      "message": "Инцидент {incident_id} активен уже {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Инцидент SOS всё ещё активен",
      "message": "Инцидент {incident_id} активен уже {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Инцидент SOS всё ещё активен",
      "message": "Инцидент {incident_id} активен уже {duration_text}."
    },
    "entry_delay_started": {
      "title": "Началась задержка входа",
      "message": "{sensor_name} открыт, сигнализация: {alarm_state_label}. Снимите с охраны в течение {remaining_text}, чтобы предотвратить тревогу."
    },
    "entry_delay_started_actionable": {
      "title": "Началась задержка входа",
      "message": "{sensor_name} открыт, сигнализация: {alarm_state_label}. Снимите с охраны в течение {remaining_text}, чтобы предотвратить тревогу."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Задержка входа отменена снятием с охраны",
      "message": "Предупреждение о задержке входа отменено снятием с охраны."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Снятие с охраны при задержке входа отклонено",
      "message": "Не удалось отменить предупреждение о задержке входа снятием с охраны действием из уведомления."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Доступна быстрая постановка",
      "message": "{departure_entity_name} покинул(а) дом. Нажмите, чтобы поставить сигнализацию на охрану: {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Поставить на охрану?",
      "message": "{rule_name} запрашивает постановку на охрану: {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Сигнализация на охране: {mode_label}",
      "message": "Сигнализация поставлена на охрану из-за ухода телефона в {time}: {departure_subjects} ушли."
    },
    "phone_departure_arm_blocked": {
      "title": "Запрос постановки на охрану не применён",
      "message": "Сигнализация уже на охране: {current_mode}. Чтобы сменить режим, снимите её с охраны и поставьте снова."
    },
    "phone_departure_arm_failed": {
      "title": "Не удалось поставить на охрану при уходе",
      "message": "Не удалось запросить режим «{mode_label}» после ухода. Причина: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Постановка на охрану при уходе пропущена",
      "message": "{profile_name} не запросил постановку на охрану. Причина: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Запрос постановки на охрану не применён",
      "message": "Сигнализация уже на охране: {current_mode}. Чтобы сменить режим, снимите её с охраны и поставьте снова."
    },
    "sensor_battery_low": {
      "title": "🪫 Низкий заряд батареи",
      "message": "У датчика {sensor} низкий заряд батареи"
    },
    "sensor_offline": {
      "title": "📴 Датчик не в сети",
      "message": "{sensor} перестал передавать данные"
    },
    "sensor_tamper": {
      "title": "⚠️ Тампер датчика",
      "message": "{sensor} сообщает о вскрытии"
    },
    "alarm_action_silence_accepted": {
      "title": "Сирена отключена",
      "message": "Сирена отключена. Тревога продолжается."
    },
    "alarm_action_silence_rejected": {
      "title": "Сирена не отключена",
      "message": "Не удалось отключить сирену действием из уведомления."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ На охране при открытых датчиках",
      "message": "{sensor} • {mode_label}"
    }
  },
  "ja": {
    "alarm_triggered": {
      "title": "🚨 アラームが作動",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 アラームを警戒",
      "message": "モード: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 アラームを警戒",
      "message": "{user_name} がアラームを警戒しました · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 アラームを解除",
      "message": "システムを解除しました"
    },
    "alarm_disarmed_by": {
      "title": "🔓 アラームを解除",
      "message": "{user_name} がアラームを解除しました"
    },
    "failed_pin": {
      "title": "⚠️ PINコードの入力に失敗",
      "message": "不正なアクセスの可能性があります"
    },
    "locked_out": {
      "title": "🔒 システムがロック中",
      "message": "試行回数が多すぎます。{lockout_text}ロックされます"
    },
    "sos_triggered": {
      "title": "SOS / 強迫のアラート",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ センサーが無通信",
      "message": "{sensor} が {days} 日間、非アクティブです"
    },
    "sensor_alert": {
      "title": "⚠️ センサーアラート",
      "message": "{sensor} がアクティビティを検知しました"
    },
    "sensor_alert_open": {
      "title": "⚠️ センサーアラート",
      "message": "{sensor_name} が開きました"
    },
    "sensor_alert_motion": {
      "title": "⚠️ センサーアラート",
      "message": "{sensor_name} がモーションを検知しました"
    },
    "sensor_alert_water": {
      "title": "⚠️ センサーアラート",
      "message": "{sensor_name} が水を検知しました"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ センサーアラート",
      "message": "{sensor_name} が煙を検知しました"
    },
    "sensor_alert_gas": {
      "title": "⚠️ センサーアラート",
      "message": "{sensor_name} がガスを検知しました"
    },
    "sensor_alert_test": {
      "title": "🧪 テストアラート",
      "message": "{rule_name} のテストです。アラームは作動していません。"
    },
    "alarm_still_active": {
      "title": "🚨 アラームが作動中",
      "message": "アラームが {duration_text}間、作動しています。"
    },
    "alarm_escalation": {
      "title": "アラームのエスカレーション",
      "message": "{duration_text}経っても、アラームは作動したままです。"
    },
    "sos_escalation": {
      "title": "SOS のエスカレーション",
      "message": "{duration_text}経っても、SOS / 強迫のインシデントは継続しています。"
    },
    "duress_escalation": {
      "title": "SOS のエスカレーション",
      "message": "{duration_text}経っても、SOS / 強迫のインシデントは継続しています。"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 アラームが作動",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS の緊急事態が発生中",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS の緊急事態が発生中",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "解除を受理しました",
      "message": "通知のアクションから、アラームを解除しました。"
    },
    "alarm_action_disarm_rejected": {
      "title": "解除を拒否しました",
      "message": "通知のアクションから、アラームを解除できませんでした。"
    },
    "sos_action_clear_accepted": {
      "title": "SOS を解決しました",
      "message": "SOS インシデントを解決しました。"
    },
    "sos_action_clear_rejected": {
      "title": "SOS の解決を拒否しました",
      "message": "SOS インシデントを解決できませんでした。"
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS を確認しました",
      "message": "SOS インシデントを確認しました。緊急事態が解消されたら、解決してください。"
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS の確認を拒否しました",
      "message": "SOS インシデントを確認できませんでした。"
    },
    "notification_action_expired": {
      "title": "アクションの期限切れ",
      "message": "この PINコードなしの通知アクションは、期限が切れました。現在の状態は RUBISE Home Alarm で確認してください。"
    },
    "notification_action_no_longer_applies": {
      "title": "アクションは適用されなくなりました",
      "message": "この通知アクションは、現在のアラームまたはインシデントの状態と一致しなくなりました。"
    },
    "alarm_still_triggered_reminder": {
      "title": "アラームが作動したまま",
      "message": "アラームが {duration_text}間、作動しています。最新のセンサー: {sensor}。"
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "アラームが作動したまま",
      "message": "アラームが {duration_text}間、作動しています。最新のセンサー: {sensor}。"
    },
    "sos_still_active_reminder": {
      "title": "SOS インシデントが継続中",
      "message": "インシデント {incident_id} は、{duration_text}間、継続しています。"
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS インシデントが継続中",
      "message": "インシデント {incident_id} は、{duration_text}間、継続しています。"
    },
    "duress_still_active_reminder": {
      "title": "SOS インシデントが継続中",
      "message": "インシデント {incident_id} は、{duration_text}間、継続しています。"
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS インシデントが継続中",
      "message": "インシデント {incident_id} は、{duration_text}間、継続しています。"
    },
    "entry_delay_started": {
      "title": "入場遅延が開始",
      "message": "{alarm_state_label}の間に {sensor_name} が開きました。アラームを防ぐには、{remaining_text}以内に解除してください。"
    },
    "entry_delay_started_actionable": {
      "title": "入場遅延が開始",
      "message": "{alarm_state_label}の間に {sensor_name} が開きました。アラームを防ぐには、{remaining_text}以内に解除してください。"
    },
    "entry_delay_action_disarm_accepted": {
      "title": "入場遅延中に解除しました",
      "message": "入場遅延の警告を解除しました。"
    },
    "entry_delay_action_disarm_rejected": {
      "title": "入場遅延中の解除を拒否しました",
      "message": "通知のアクションから、入場遅延の警告を解除できませんでした。"
    },
    "phone_departure_quick_arm_prompt": {
      "title": "クイック警戒が利用できます",
      "message": "{departure_entity_name} が自宅を離れました。タップすると、{mode_label}でアラームを警戒します。"
    },
    "smart_arm_confirmation": {
      "title": "アラームを警戒しますか?",
      "message": "{rule_name}が、{mode_label}でのアラームの警戒を求めています。"
    },
    "phone_departure_arm_success": {
      "title": "アラームを警戒しました({mode_label})",
      "message": "{departure_subjects} の外出後、{time} にスマートフォンの外出検知でアラームを警戒しました。"
    },
    "phone_departure_arm_blocked": {
      "title": "警戒要求は適用されませんでした",
      "message": "アラームはすでに {current_mode} で警戒されています。モードを変更するには、解除してから警戒し直してください。"
    },
    "phone_departure_arm_failed": {
      "title": "外出による警戒に失敗しました",
      "message": "外出後に {mode_label} を要求できませんでした。理由: {reason_label}。"
    },
    "phone_departure_arm_skipped": {
      "title": "外出による警戒をスキップしました",
      "message": "{profile_name} は警戒を要求しませんでした。理由: {reason_label}。"
    },
    "arm_request_already_armed": {
      "title": "警戒要求は適用されませんでした",
      "message": "アラームはすでに {current_mode} で警戒されています。モードを変更するには、解除してから警戒し直してください。"
    },
    "sensor_battery_low": {
      "title": "🪫 バッテリー残量低下",
      "message": "{sensor} のバッテリー残量が低下しています"
    },
    "sensor_offline": {
      "title": "📴 センサーがオフライン",
      "message": "{sensor} が報告を停止しました"
    },
    "sensor_tamper": {
      "title": "⚠️ センサーの改ざん",
      "message": "{sensor} が改ざんを報告しました"
    },
    "alarm_action_silence_accepted": {
      "title": "サイレンを停止しました",
      "message": "サイレンを停止しました。アラームは作動したままです。"
    },
    "alarm_action_silence_rejected": {
      "title": "サイレンを停止できませんでした",
      "message": "通知のアクションから、サイレンを停止できませんでした。"
    },
    "armed_with_open_sensors": {
      "title": "⚠️ センサーが開いたまま警戒",
      "message": "{sensor} • {mode_label}"
    }
  },
  "pl": {
    "alarm_triggered": {
      "title": "🚨 Alarm wyzwolony",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm uzbrojony",
      "message": "Tryb: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm uzbrojony",
      "message": "{user_name} uzbroił(a) alarm · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm rozbrojony",
      "message": "System rozbrojony"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm rozbrojony",
      "message": "{user_name} rozbroił(a) alarm"
    },
    "failed_pin": {
      "title": "⚠️ Nieudana próba wpisania kodu PIN",
      "message": "Możliwy nieautoryzowany dostęp"
    },
    "locked_out": {
      "title": "🔒 System zablokowany",
      "message": "Zbyt wiele prób. Zablokowano na {lockout_text}"
    },
    "sos_triggered": {
      "title": "Alert SOS / Przymus",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Czujnik bez komunikacji",
      "message": "{sensor} nieaktywny od liczby dni: {days}"
    },
    "sensor_alert": {
      "title": "⚠️ Alert czujnika",
      "message": "{sensor} wykrył aktywność"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alert czujnika",
      "message": "{sensor_name} został otwarty"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alert czujnika",
      "message": "{sensor_name} wykrył ruch"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alert czujnika",
      "message": "{sensor_name} wykrył wodę"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alert czujnika",
      "message": "{sensor_name} wykrył dym"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alert czujnika",
      "message": "{sensor_name} wykrył gaz"
    },
    "sensor_alert_test": {
      "title": "🧪 Alert testowy",
      "message": "Test reguły {rule_name}. Alarm nie został wyzwolony."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm nadal aktywny",
      "message": "Alarm jest aktywny od {duration_text}."
    },
    "alarm_escalation": {
      "title": "Eskalacja alarmu",
      "message": "Alarm jest nadal aktywny po {duration_text}."
    },
    "sos_escalation": {
      "title": "Eskalacja SOS",
      "message": "Incydent SOS / Przymus jest nadal aktywny po {duration_text}."
    },
    "duress_escalation": {
      "title": "Eskalacja SOS",
      "message": "Incydent SOS / Przymus jest nadal aktywny po {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm wyzwolony",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Aktywny alarm SOS",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Aktywny alarm SOS",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Rozbrojenie zaakceptowane",
      "message": "Alarm został rozbrojony z akcji powiadomienia."
    },
    "alarm_action_disarm_rejected": {
      "title": "Rozbrojenie odrzucone",
      "message": "Nie udało się rozbroić alarmu z akcji powiadomienia."
    },
    "sos_action_clear_accepted": {
      "title": "SOS zamknięty",
      "message": "Incydent SOS został zamknięty."
    },
    "sos_action_clear_rejected": {
      "title": "Zamknięcie SOS odrzucone",
      "message": "Nie udało się zamknąć incydentu SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potwierdzony",
      "message": "Incydent SOS został potwierdzony. Zamknij go, gdy zagrożenie minie."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potwierdzenie SOS odrzucone",
      "message": "Nie udało się potwierdzić incydentu SOS."
    },
    "notification_action_expired": {
      "title": "Akcja wygasła",
      "message": "Ta akcja powiadomienia bez kodu PIN wygasła. Otwórz RUBISE Home Alarm, aby zobaczyć bieżący stan."
    },
    "notification_action_no_longer_applies": {
      "title": "Akcja już nie dotyczy",
      "message": "Ta akcja powiadomienia nie odpowiada już bieżącemu stanowi alarmu ani incydentu."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm nadal wyzwolony",
      "message": "Alarm jest wyzwolony od {duration_text}. Ostatni czujnik: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm nadal wyzwolony",
      "message": "Alarm jest wyzwolony od {duration_text}. Ostatni czujnik: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Incydent SOS nadal aktywny",
      "message": "Incydent {incident_id} jest aktywny od {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incydent SOS nadal aktywny",
      "message": "Incydent {incident_id} jest aktywny od {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Incydent SOS nadal aktywny",
      "message": "Incydent {incident_id} jest aktywny od {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incydent SOS nadal aktywny",
      "message": "Incydent {incident_id} jest aktywny od {duration_text}."
    },
    "entry_delay_started": {
      "title": "Rozpoczęto opóźnienie wejścia",
      "message": "{sensor_name} otwarto, gdy stan alarmu to {alarm_state_label}. Rozbrój w ciągu {remaining_text}, aby zapobiec alarmowi."
    },
    "entry_delay_started_actionable": {
      "title": "Rozpoczęto opóźnienie wejścia",
      "message": "{sensor_name} otwarto, gdy stan alarmu to {alarm_state_label}. Rozbrój w ciągu {remaining_text}, aby zapobiec alarmowi."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Rozbrojono podczas opóźnienia wejścia",
      "message": "Ostrzeżenie opóźnienia wejścia zostało rozbrojone."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Rozbrojenie podczas opóźnienia wejścia odrzucone",
      "message": "Nie udało się rozbroić ostrzeżenia opóźnienia wejścia z akcji powiadomienia."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Dostępne szybkie uzbrojenie",
      "message": "{departure_entity_name} opuścił(a) dom. Dotknij, aby uzbroić alarm w trybie {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Uzbroić alarm?",
      "message": "{rule_name} prosi o uzbrojenie alarmu w trybie {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm uzbrojony: {mode_label}",
      "message": "Alarm uzbrojony po wyjściu telefonu o {time}, po wyjściu: {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Żądanie uzbrojenia nie zostało zastosowane",
      "message": "Alarm jest już uzbrojony w trybie {current_mode}. Rozbrój i uzbrój ponownie, aby zmienić tryb."
    },
    "phone_departure_arm_failed": {
      "title": "Uzbrojenie po wyjściu nie powiodło się",
      "message": "Nie udało się zażądać trybu {mode_label} po wyjściu. Powód: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Uzbrojenie po wyjściu pominięte",
      "message": "{profile_name} nie zażądał uzbrojenia. Powód: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Żądanie uzbrojenia nie zostało zastosowane",
      "message": "Alarm jest już uzbrojony w trybie {current_mode}. Rozbrój i uzbrój ponownie, aby zmienić tryb."
    },
    "sensor_battery_low": {
      "title": "🪫 Niski poziom baterii",
      "message": "Bateria w czujniku {sensor} jest słaba"
    },
    "sensor_offline": {
      "title": "📴 Czujnik offline",
      "message": "{sensor} przestał raportować"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaż czujnika",
      "message": "{sensor} zgłasza sabotaż"
    },
    "alarm_action_silence_accepted": {
      "title": "Syrena wyciszona",
      "message": "Syrena została wyciszona. Alarm jest nadal wyzwolony."
    },
    "alarm_action_silence_rejected": {
      "title": "Syrena nie została wyciszona",
      "message": "Nie udało się wyciszyć syreny z akcji powiadomienia."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Uzbrojono z otwartymi czujnikami",
      "message": "{sensor} • {mode_label}"
    }
  },
  "cs": {
    "alarm_triggered": {
      "title": "🚨 Alarm spuštěn",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm zastřežen",
      "message": "Režim: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm zastřežen",
      "message": "{user_name} zastřežil(a) alarm · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm odstřežen",
      "message": "Systém odstřežen"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm odstřežen",
      "message": "{user_name} odstřežil(a) alarm"
    },
    "failed_pin": {
      "title": "⚠️ Chybný pokus o zadání PIN",
      "message": "Možný neoprávněný přístup"
    },
    "locked_out": {
      "title": "🔒 Systém uzamčen",
      "message": "Příliš mnoho pokusů. Uzamčeno na {lockout_text}"
    },
    "sos_triggered": {
      "title": "Upozornění SOS / Nátlak",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor mlčí",
      "message": "{sensor} je neaktivní, počet dnů: {days}"
    },
    "sensor_alert": {
      "title": "⚠️ Upozornění senzoru",
      "message": "{sensor} zaznamenal aktivitu"
    },
    "sensor_alert_open": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {sensor_name} byl otevřen"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {sensor_name} zaznamenal pohyb"
    },
    "sensor_alert_water": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {sensor_name} zaznamenal vodu"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {sensor_name} zaznamenal kouř"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Upozornění senzoru",
      "message": "Senzor {sensor_name} zaznamenal plyn"
    },
    "sensor_alert_test": {
      "title": "🧪 Zkušební upozornění",
      "message": "Test pravidla {rule_name}. Alarm nebyl spuštěn."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm stále aktivní",
      "message": "Alarm je aktivní již {duration_text}."
    },
    "alarm_escalation": {
      "title": "Eskalace alarmu",
      "message": "Alarm je stále aktivní po {duration_text}."
    },
    "sos_escalation": {
      "title": "Eskalace SOS",
      "message": "Incident SOS / Nátlak je stále aktivní po {duration_text}."
    },
    "duress_escalation": {
      "title": "Eskalace SOS",
      "message": "Incident SOS / Nátlak je stále aktivní po {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm spuštěn",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Aktivní nouze SOS",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Aktivní nouze SOS",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Odstřežení přijato",
      "message": "Alarm byl odstřežen akcí v oznámení."
    },
    "alarm_action_disarm_rejected": {
      "title": "Odstřežení zamítnuto",
      "message": "Alarm se akcí v oznámení nepodařilo odstřežit."
    },
    "sos_action_clear_accepted": {
      "title": "SOS uzavřeno",
      "message": "Incident SOS byl uzavřen."
    },
    "sos_action_clear_rejected": {
      "title": "Uzavření SOS zamítnuto",
      "message": "Incident SOS se nepodařilo uzavřít."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potvrzeno",
      "message": "Incident SOS byl potvrzen. Až bude nouze vyřešena, uzavřete jej."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potvrzení SOS zamítnuto",
      "message": "Incident SOS se nepodařilo potvrdit."
    },
    "notification_action_expired": {
      "title": "Akce vypršela",
      "message": "Platnost této akce v oznámení bez PIN vypršela. Aktuální stav zobrazíte v aplikaci RUBISE Home Alarm."
    },
    "notification_action_no_longer_applies": {
      "title": "Akce již neplatí",
      "message": "Tato akce v oznámení již neodpovídá aktuálnímu stavu alarmu nebo incidentu."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm je stále spuštěn",
      "message": "Alarm je spuštěn již {duration_text}. Poslední senzor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm je stále spuštěn",
      "message": "Alarm je spuštěn již {duration_text}. Poslední senzor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Incident SOS stále aktivní",
      "message": "Incident {incident_id} je aktivní již {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incident SOS stále aktivní",
      "message": "Incident {incident_id} je aktivní již {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Incident SOS stále aktivní",
      "message": "Incident {incident_id} je aktivní již {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incident SOS stále aktivní",
      "message": "Incident {incident_id} je aktivní již {duration_text}."
    },
    "entry_delay_started": {
      "title": "Zahájeno zpoždění vstupu",
      "message": "Senzor {sensor_name} byl otevřen při stavu {alarm_state_label}. Odstřežte do {remaining_text}, aby se alarm nespustil."
    },
    "entry_delay_started_actionable": {
      "title": "Zahájeno zpoždění vstupu",
      "message": "Senzor {sensor_name} byl otevřen při stavu {alarm_state_label}. Odstřežte do {remaining_text}, aby se alarm nespustil."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Zpoždění vstupu odstřeženo",
      "message": "Varování ze zpoždění vstupu bylo odstřeženo."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Odstřežení během zpoždění vstupu zamítnuto",
      "message": "Varování ze zpoždění vstupu se akcí v oznámení nepodařilo odstřežit."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Rychlé zastřežení k dispozici",
      "message": "{departure_entity_name} opustil(a) domov. Klepnutím zastřežíte alarm v režimu {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Zastřežit alarm?",
      "message": "{rule_name} žádá o zastřežení alarmu v režimu {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm zastřežen: {mode_label}",
      "message": "Alarm byl zastřežen odchodem telefonu v {time} poté, co odešli: {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Požadavek na zastřežení nebyl použit",
      "message": "Alarm je již zastřežen v režimu {current_mode}. Chcete-li režim změnit, odstřežte a zastřežte znovu."
    },
    "phone_departure_arm_failed": {
      "title": "Zastřežení při odchodu selhalo",
      "message": "Po odchodu se nepodařilo vyžádat režim {mode_label}. Důvod: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Zastřežení při odchodu přeskočeno",
      "message": "Profil {profile_name} nepožádal o zastřežení. Důvod: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Požadavek na zastřežení nebyl použit",
      "message": "Alarm je již zastřežen v režimu {current_mode}. Chcete-li režim změnit, odstřežte a zastřežte znovu."
    },
    "sensor_battery_low": {
      "title": "🪫 Slabá baterie",
      "message": "Baterie senzoru {sensor} je slabá"
    },
    "sensor_offline": {
      "title": "📴 Senzor offline",
      "message": "{sensor} přestal hlásit"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotáž senzoru",
      "message": "{sensor} hlásí sabotáž"
    },
    "alarm_action_silence_accepted": {
      "title": "Siréna ztlumena",
      "message": "Siréna byla ztlumena. Alarm je stále spuštěn."
    },
    "alarm_action_silence_rejected": {
      "title": "Siréna nebyla ztlumena",
      "message": "Sirénu se akcí v oznámení nepodařilo ztlumit."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Zastřeženo s otevřenými senzory",
      "message": "{sensor} • {mode_label}"
    }
  },
  "ro": {
    "alarm_triggered": {
      "title": "🚨 Alarmă declanșată",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarmă armată",
      "message": "Mod: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarmă armată",
      "message": "{user_name} a armat alarma · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarmă dezarmată",
      "message": "Sistem dezarmat"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarmă dezarmată",
      "message": "{user_name} a dezarmat alarma"
    },
    "failed_pin": {
      "title": "⚠️ Încercare de PIN eșuată",
      "message": "Posibil acces neautorizat"
    },
    "locked_out": {
      "title": "🔒 Sistem blocat",
      "message": "Prea multe încercări. Blocat pentru {lockout_text}"
    },
    "sos_triggered": {
      "title": "Alertă SOS / Constrângere",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor tăcut",
      "message": "{sensor} inactiv de {days} zile"
    },
    "sensor_alert": {
      "title": "⚠️ Alertă de senzor",
      "message": "{sensor} a detectat activitate"
    },
    "sensor_alert_open": {
      "title": "⚠️ Alertă de senzor",
      "message": "{sensor_name} a fost deschis"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Alertă de senzor",
      "message": "{sensor_name} a detectat mișcare"
    },
    "sensor_alert_water": {
      "title": "⚠️ Alertă de senzor",
      "message": "{sensor_name} a detectat apă"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Alertă de senzor",
      "message": "{sensor_name} a detectat fum"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Alertă de senzor",
      "message": "{sensor_name} a detectat gaz"
    },
    "sensor_alert_test": {
      "title": "🧪 Alertă de test",
      "message": "Test al regulii {rule_name}. Alarma nu a fost declanșată."
    },
    "alarm_still_active": {
      "title": "🚨 Alarma este încă activă",
      "message": "Alarma este activă de {duration_text}."
    },
    "alarm_escalation": {
      "title": "Escaladarea alarmei",
      "message": "Alarma este încă activă după {duration_text}."
    },
    "sos_escalation": {
      "title": "Escaladare SOS",
      "message": "Un incident SOS / Constrângere este încă activ după {duration_text}."
    },
    "duress_escalation": {
      "title": "Escaladare SOS",
      "message": "Un incident SOS / Constrângere este încă activ după {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarmă declanșată",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Urgență SOS activă",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Urgență SOS activă",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Dezarmare acceptată",
      "message": "Alarma a fost dezarmată din acțiunea notificării."
    },
    "alarm_action_disarm_rejected": {
      "title": "Dezarmare respinsă",
      "message": "Alarma nu a putut fi dezarmată din acțiunea notificării."
    },
    "sos_action_clear_accepted": {
      "title": "SOS rezolvat",
      "message": "Incidentul SOS a fost rezolvat."
    },
    "sos_action_clear_rejected": {
      "title": "Rezolvarea SOS a fost respinsă",
      "message": "Incidentul SOS nu a putut fi rezolvat."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS confirmat",
      "message": "Incidentul SOS a fost confirmat. Rezolvă-l când urgența s-a încheiat."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Confirmarea SOS a fost respinsă",
      "message": "Incidentul SOS nu a putut fi confirmat."
    },
    "notification_action_expired": {
      "title": "Acțiunea a expirat",
      "message": "Această acțiune de notificare fără PIN a expirat. Deschide RUBISE Home Alarm pentru starea curentă."
    },
    "notification_action_no_longer_applies": {
      "title": "Acțiunea nu se mai aplică",
      "message": "Această acțiune de notificare nu se mai potrivește cu starea curentă a alarmei sau a incidentului."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarma este încă declanșată",
      "message": "Alarma este declanșată de {duration_text}. Ultimul senzor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarma este încă declanșată",
      "message": "Alarma este declanșată de {duration_text}. Ultimul senzor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Incidentul SOS este încă activ",
      "message": "Incidentul {incident_id} este activ de {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incidentul SOS este încă activ",
      "message": "Incidentul {incident_id} este activ de {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Incidentul SOS este încă activ",
      "message": "Incidentul {incident_id} este activ de {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incidentul SOS este încă activ",
      "message": "Incidentul {incident_id} este activ de {duration_text}."
    },
    "entry_delay_started": {
      "title": "Întârzierea la intrare a început",
      "message": "{sensor_name} a fost deschis cât timp starea era {alarm_state_label}. Dezarmează în {remaining_text} pentru a preveni alarma."
    },
    "entry_delay_started_actionable": {
      "title": "Întârzierea la intrare a început",
      "message": "{sensor_name} a fost deschis cât timp starea era {alarm_state_label}. Dezarmează în {remaining_text} pentru a preveni alarma."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Întârzierea la intrare a fost dezarmată",
      "message": "Avertismentul întârzierii la intrare a fost dezarmat."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Dezarmarea în întârzierea la intrare a fost respinsă",
      "message": "Avertismentul întârzierii la intrare nu a putut fi dezarmat din acțiunea notificării."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Armare rapidă disponibilă",
      "message": "{departure_entity_name} a plecat de Acasă. Atinge pentru a arma alarma în modul {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Armezi alarma?",
      "message": "{rule_name} cere armarea alarmei în modul {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarmă armată {mode_label}",
      "message": "Alarmă armată prin plecarea telefonului la {time}, după plecarea {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Cererea de armare nu a fost aplicată",
      "message": "Alarma este deja armată în modul {current_mode}. Dezarmează și rearmează pentru a schimba modul."
    },
    "phone_departure_arm_failed": {
      "title": "Armarea la plecare a eșuat",
      "message": "Modul {mode_label} nu a putut fi cerut după plecare. Motiv: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Armarea la plecare a fost omisă",
      "message": "{profile_name} nu a cerut armarea. Motiv: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Cererea de armare nu a fost aplicată",
      "message": "Alarma este deja armată în modul {current_mode}. Dezarmează și rearmează pentru a schimba modul."
    },
    "sensor_battery_low": {
      "title": "🪫 Baterie descărcată",
      "message": "Bateria senzorului {sensor} este descărcată"
    },
    "sensor_offline": {
      "title": "📴 Senzor offline",
      "message": "{sensor} a încetat să raporteze"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaj la senzor",
      "message": "{sensor} raportează sabotaj"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena a fost oprită",
      "message": "Sirena a fost oprită. Alarma este încă declanșată."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena nu a fost oprită",
      "message": "Sirena nu a putut fi oprită din acțiunea notificării."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armat cu senzori deschiși",
      "message": "{sensor} • {mode_label}"
    }
  },
  "uk": {
    "alarm_triggered": {
      "title": "🚨 Тривога спрацювала",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Сигналізацію поставлено на охорону",
      "message": "Режим: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Сигналізацію поставлено на охорону",
      "message": "{user_name} поставив(-ла) сигналізацію на охорону · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Сигналізацію знято з охорони",
      "message": "Систему знято з охорони"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Сигналізацію знято з охорони",
      "message": "{user_name} зняв(-ла) сигналізацію з охорони"
    },
    "failed_pin": {
      "title": "⚠️ Невдала спроба PIN-коду",
      "message": "Можливий несанкціонований доступ"
    },
    "locked_out": {
      "title": "🔒 Систему заблоковано",
      "message": "Забагато спроб. Заблоковано на {lockout_text}"
    },
    "sos_triggered": {
      "title": "Оповіщення SOS / Примус",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Датчик мовчить",
      "message": "{sensor} неактивний {days} дн."
    },
    "sensor_alert": {
      "title": "⚠️ Оповіщення датчика",
      "message": "{sensor} виявив активність"
    },
    "sensor_alert_open": {
      "title": "⚠️ Оповіщення датчика",
      "message": "{sensor_name} відчинено"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Оповіщення датчика",
      "message": "{sensor_name} виявив рух"
    },
    "sensor_alert_water": {
      "title": "⚠️ Оповіщення датчика",
      "message": "{sensor_name} виявив воду"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Оповіщення датчика",
      "message": "{sensor_name} виявив дим"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Оповіщення датчика",
      "message": "{sensor_name} виявив газ"
    },
    "sensor_alert_test": {
      "title": "🧪 Пробне оповіщення",
      "message": "Перевірка правила {rule_name}. Тривога не спрацювала."
    },
    "alarm_still_active": {
      "title": "🚨 Тривога триває",
      "message": "Тривога триває {duration_text}."
    },
    "alarm_escalation": {
      "title": "Ескалація тривоги",
      "message": "Тривога триває й після {duration_text}."
    },
    "sos_escalation": {
      "title": "Ескалація SOS",
      "message": "Інцидент SOS / Примусу триває й після {duration_text}."
    },
    "duress_escalation": {
      "title": "Ескалація SOS",
      "message": "Інцидент SOS / Примусу триває й після {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Тривога спрацювала",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Активна екстрена ситуація SOS",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Активна екстрена ситуація SOS",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Зняття з охорони прийнято",
      "message": "Сигналізацію знято з охорони дією зі сповіщення."
    },
    "alarm_action_disarm_rejected": {
      "title": "Зняття з охорони відхилено",
      "message": "Не вдалося зняти сигналізацію з охорони дією зі сповіщення."
    },
    "sos_action_clear_accepted": {
      "title": "SOS закрито",
      "message": "Інцидент SOS закрито."
    },
    "sos_action_clear_rejected": {
      "title": "Закриття SOS відхилено",
      "message": "Не вдалося закрити інцидент SOS."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS взято до відома",
      "message": "Інцидент SOS взято до відома. Закрийте його, коли надзвичайну ситуацію буде розв'язано."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Взяття SOS до відома відхилено",
      "message": "Не вдалося взяти інцидент SOS до відома."
    },
    "notification_action_expired": {
      "title": "Дія прострочена",
      "message": "Ця дія сповіщення без PIN-коду прострочена. Відкрийте RUBISE Home Alarm, щоб побачити поточний стан."
    },
    "notification_action_no_longer_applies": {
      "title": "Дія більше не застосовна",
      "message": "Ця дія сповіщення більше не відповідає поточному стану тривоги чи інциденту."
    },
    "alarm_still_triggered_reminder": {
      "title": "Тривога досі триває",
      "message": "Тривога триває вже {duration_text}. Останній датчик: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Тривога досі триває",
      "message": "Тривога триває вже {duration_text}. Останній датчик: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Інцидент SOS триває",
      "message": "Інцидент {incident_id} триває {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Інцидент SOS триває",
      "message": "Інцидент {incident_id} триває {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Інцидент SOS триває",
      "message": "Інцидент {incident_id} триває {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Інцидент SOS триває",
      "message": "Інцидент {incident_id} триває {duration_text}."
    },
    "entry_delay_started": {
      "title": "Затримку входу розпочато",
      "message": "{sensor_name} відчинено, коли стан: {alarm_state_label}. Зніміть з охорони протягом {remaining_text}, щоб запобігти тривозі."
    },
    "entry_delay_started_actionable": {
      "title": "Затримку входу розпочато",
      "message": "{sensor_name} відчинено, коли стан: {alarm_state_label}. Зніміть з охорони протягом {remaining_text}, щоб запобігти тривозі."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Затримку входу знято з охорони",
      "message": "Попередження затримки входу знято з охорони."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Зняття з охорони під час затримки входу відхилено",
      "message": "Не вдалося зняти попередження затримки входу з охорони дією зі сповіщення."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Доступна швидка постановка на охорону",
      "message": "{departure_entity_name} залишає дім. Торкніться, щоб поставити сигналізацію на охорону ({mode_label})."
    },
    "smart_arm_confirmation": {
      "title": "Поставити на охорону?",
      "message": "{rule_name} просить поставити сигналізацію на охорону ({mode_label})."
    },
    "phone_departure_arm_success": {
      "title": "Сигналізацію поставлено на охорону ({mode_label})",
      "message": "Сигналізацію поставлено на охорону о {time} через вихід телефону: {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Запит постановки на охорону не застосовано",
      "message": "Сигналізація вже під охороною ({current_mode}). Щоб змінити режим, зніміть її з охорони й поставте знову."
    },
    "phone_departure_arm_failed": {
      "title": "Постановка на охорону при виході не вдалася",
      "message": "Не вдалося запитати режим «{mode_label}» після виходу. Причина: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Постановку на охорону при виході пропущено",
      "message": "{profile_name} не запитав постановки на охорону. Причина: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Запит постановки на охорону не застосовано",
      "message": "Сигналізація вже під охороною ({current_mode}). Щоб змінити режим, зніміть її з охорони й поставте знову."
    },
    "sensor_battery_low": {
      "title": "🪫 Низький заряд батареї",
      "message": "Низький заряд батареї датчика {sensor}"
    },
    "sensor_offline": {
      "title": "📴 Датчик офлайн",
      "message": "{sensor} припинив звітувати"
    },
    "sensor_tamper": {
      "title": "⚠️ Втручання в датчик",
      "message": "{sensor} повідомляє про втручання"
    },
    "alarm_action_silence_accepted": {
      "title": "Сирену вимкнено",
      "message": "Сирену вимкнено. Тривога досі триває."
    },
    "alarm_action_silence_rejected": {
      "title": "Сирену не вимкнено",
      "message": "Не вдалося вимкнути сирену дією зі сповіщення."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Поставлено на охорону з відкритими датчиками",
      "message": "{sensor} • {mode_label}"
    }
  },
  "tr": {
    "alarm_triggered": {
      "title": "🚨 Alarm Tetiklendi",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm Kuruldu",
      "message": "Mod: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm Kuruldu",
      "message": "{user_name} alarmı kurdu · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Devre Dışı Bırakıldı",
      "message": "Sistem devre dışı bırakıldı"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Devre Dışı Bırakıldı",
      "message": "{user_name} alarmı devre dışı bıraktı"
    },
    "failed_pin": {
      "title": "⚠️ Başarısız PIN Denemesi",
      "message": "Olası yetkisiz erişim"
    },
    "locked_out": {
      "title": "🔒 Sistem Kilitlendi",
      "message": "Çok fazla deneme. {lockout_text} süreyle kilitli"
    },
    "sos_triggered": {
      "title": "SOS / Zorlama Uyarısı",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensör Sessiz",
      "message": "{sensor} {days} gündür etkin değil"
    },
    "sensor_alert": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{sensor} etkinlik algıladı"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{sensor_name} açıldı"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{sensor_name} hareket algıladı"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{sensor_name} su algıladı"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{sensor_name} duman algıladı"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensör Uyarısı",
      "message": "{sensor_name} gaz algıladı"
    },
    "sensor_alert_test": {
      "title": "🧪 Test uyarısı",
      "message": "{rule_name} testi. Alarm tetiklenmedi."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Hâlâ Etkin",
      "message": "Alarm {duration_text} süredir etkin."
    },
    "alarm_escalation": {
      "title": "Alarm yükseltmesi",
      "message": "Alarm {duration_text} sonra hâlâ etkin."
    },
    "sos_escalation": {
      "title": "SOS yükseltmesi",
      "message": "Bir SOS / Zorlama olayı {duration_text} sonra hâlâ etkin."
    },
    "duress_escalation": {
      "title": "SOS yükseltmesi",
      "message": "Bir SOS / Zorlama olayı {duration_text} sonra hâlâ etkin."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm Tetiklendi",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS acil durumu etkin",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS acil durumu etkin",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Devre dışı bırakma kabul edildi",
      "message": "Alarm, bildirim eylemiyle devre dışı bırakıldı."
    },
    "alarm_action_disarm_rejected": {
      "title": "Devre dışı bırakma reddedildi",
      "message": "Alarm, bildirim eylemiyle devre dışı bırakılamadı."
    },
    "sos_action_clear_accepted": {
      "title": "SOS çözüldü",
      "message": "SOS olayı çözüldü."
    },
    "sos_action_clear_rejected": {
      "title": "SOS çözme reddedildi",
      "message": "SOS olayı çözülemedi."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kabul edildi",
      "message": "SOS olayı kabul edildi. Acil durum çözüldüğünde çözün."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS kabul etme reddedildi",
      "message": "SOS olayı kabul edilemedi."
    },
    "notification_action_expired": {
      "title": "Eylemin süresi doldu",
      "message": "Bu PIN'siz bildirim eyleminin süresi doldu. Geçerli durum için RUBISE Home Alarm'ı açın."
    },
    "notification_action_no_longer_applies": {
      "title": "Eylem artık geçerli değil",
      "message": "Bu bildirim eylemi artık geçerli alarm veya olay durumuyla eşleşmiyor."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm hâlâ tetiklenmiş",
      "message": "Alarm {duration_text} süredir tetiklenmiş durumda. Son sensör: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm hâlâ tetiklenmiş",
      "message": "Alarm {duration_text} süredir tetiklenmiş durumda. Son sensör: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS olayı hâlâ etkin",
      "message": "{incident_id} olayı {duration_text} süredir etkin."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS olayı hâlâ etkin",
      "message": "{incident_id} olayı {duration_text} süredir etkin."
    },
    "duress_still_active_reminder": {
      "title": "SOS olayı hâlâ etkin",
      "message": "{incident_id} olayı {duration_text} süredir etkin."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS olayı hâlâ etkin",
      "message": "{incident_id} olayı {duration_text} süredir etkin."
    },
    "entry_delay_started": {
      "title": "Giriş gecikmesi başladı",
      "message": "{alarm_state_label} durumundayken {sensor_name} açıldı. Alarmı önlemek için {remaining_text} içinde devre dışı bırakın."
    },
    "entry_delay_started_actionable": {
      "title": "Giriş gecikmesi başladı",
      "message": "{alarm_state_label} durumundayken {sensor_name} açıldı. Alarmı önlemek için {remaining_text} içinde devre dışı bırakın."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Giriş gecikmesi devre dışı bırakıldı",
      "message": "Giriş gecikmesi uyarısı devre dışı bırakıldı."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Giriş gecikmesi devre dışı bırakma reddedildi",
      "message": "Giriş gecikmesi uyarısı bildirim eylemiyle devre dışı bırakılamadı."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Hızlı Kurma kullanılabilir",
      "message": "{departure_entity_name} Evden ayrıldı. Alarmı {mode_label} modunda kurmak için dokunun."
    },
    "smart_arm_confirmation": {
      "title": "Alarm kurulsun mu?",
      "message": "{rule_name}, alarmı {mode_label} modunda kurmak istiyor."
    },
    "phone_departure_arm_success": {
      "title": "Alarm kuruldu: {mode_label}",
      "message": "{departure_subjects} ayrıldıktan sonra alarm saat {time} itibarıyla telefon ayrılışıyla kuruldu."
    },
    "phone_departure_arm_blocked": {
      "title": "Kurma isteği uygulanmadı",
      "message": "Alarm zaten {current_mode} modunda kurulu. Modu değiştirmek için devre dışı bırakıp yeniden kurun."
    },
    "phone_departure_arm_failed": {
      "title": "Ayrılışla kurma başarısız oldu",
      "message": "Ayrılıştan sonra {mode_label} istenemedi. Neden: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Ayrılışla kurma atlandı",
      "message": "{profile_name} kurma istemedi. Neden: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Kurma isteği uygulanmadı",
      "message": "Alarm zaten {current_mode} modunda kurulu. Modu değiştirmek için devre dışı bırakıp yeniden kurun."
    },
    "sensor_battery_low": {
      "title": "🪫 Pil Zayıf",
      "message": "{sensor} pili zayıf"
    },
    "sensor_offline": {
      "title": "📴 Sensör Çevrimdışı",
      "message": "{sensor} bildirim yapmayı bıraktı"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensör Kurcalama",
      "message": "{sensor} kurcalama bildiriyor"
    },
    "alarm_action_silence_accepted": {
      "title": "Siren susturuldu",
      "message": "Siren susturuldu. Alarm hâlâ tetiklenmiş durumda."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren susturulmadı",
      "message": "Siren bildirim eylemiyle susturulamadı."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Açık sensörlerle kuruldu",
      "message": "{sensor} • {mode_label}"
    }
  },
  "el": {
    "alarm_triggered": {
      "title": "🚨 Ο συναγερμός ενεργοποιήθηκε",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Ο συναγερμός οπλίστηκε",
      "message": "Λειτουργία: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Ο συναγερμός οπλίστηκε",
      "message": "Οπλισμός συναγερμού από {user_name} · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Ο συναγερμός αφοπλίστηκε",
      "message": "Το σύστημα αφοπλίστηκε"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Ο συναγερμός αφοπλίστηκε",
      "message": "Αφοπλισμός συναγερμού από {user_name}"
    },
    "failed_pin": {
      "title": "⚠️ Αποτυχημένη προσπάθεια PIN",
      "message": "Πιθανή μη εξουσιοδοτημένη πρόσβαση"
    },
    "locked_out": {
      "title": "🔒 Το σύστημα κλειδώθηκε",
      "message": "Πάρα πολλές προσπάθειες. Κλειδωμένο για {lockout_text}"
    },
    "sos_triggered": {
      "title": "Ειδοποίηση SOS / Καταναγκασμού",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Σιωπηλός αισθητήρας",
      "message": "Καμία δραστηριότητα από {sensor} εδώ και {days} ημέρες"
    },
    "sensor_alert": {
      "title": "⚠️ Ειδοποίηση αισθητήρα",
      "message": "Ανίχνευση δραστηριότητας από {sensor}"
    },
    "sensor_alert_open": {
      "title": "⚠️ Ειδοποίηση αισθητήρα",
      "message": "Ανοίχτηκε: {sensor_name}"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Ειδοποίηση αισθητήρα",
      "message": "Ανίχνευση κίνησης: {sensor_name}"
    },
    "sensor_alert_water": {
      "title": "⚠️ Ειδοποίηση αισθητήρα",
      "message": "Ανίχνευση νερού: {sensor_name}"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Ειδοποίηση αισθητήρα",
      "message": "Ανίχνευση καπνού: {sensor_name}"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Ειδοποίηση αισθητήρα",
      "message": "Ανίχνευση αερίου: {sensor_name}"
    },
    "sensor_alert_test": {
      "title": "🧪 Δοκιμαστική ειδοποίηση",
      "message": "Δοκιμή του κανόνα {rule_name}. Ο συναγερμός δεν ενεργοποιήθηκε."
    },
    "alarm_still_active": {
      "title": "🚨 Ο συναγερμός είναι ακόμη ενεργός",
      "message": "Ο συναγερμός είναι ενεργός εδώ και {duration_text}."
    },
    "alarm_escalation": {
      "title": "Κλιμάκωση συναγερμού",
      "message": "Ο συναγερμός είναι ακόμη ενεργός μετά από {duration_text}."
    },
    "sos_escalation": {
      "title": "Κλιμάκωση SOS",
      "message": "Ένα περιστατικό SOS / καταναγκασμού είναι ακόμη ενεργό μετά από {duration_text}."
    },
    "duress_escalation": {
      "title": "Κλιμάκωση SOS",
      "message": "Ένα περιστατικό SOS / καταναγκασμού είναι ακόμη ενεργό μετά από {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Ο συναγερμός ενεργοποιήθηκε",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Ενεργή έκτακτη ανάγκη SOS",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Ενεργή έκτακτη ανάγκη SOS",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Ο αφοπλισμός έγινε δεκτός",
      "message": "Ο συναγερμός αφοπλίστηκε από την ενέργεια της ειδοποίησης."
    },
    "alarm_action_disarm_rejected": {
      "title": "Ο αφοπλισμός απορρίφθηκε",
      "message": "Ο συναγερμός δεν μπόρεσε να αφοπλιστεί από την ενέργεια της ειδοποίησης."
    },
    "sos_action_clear_accepted": {
      "title": "Το SOS επιλύθηκε",
      "message": "Το περιστατικό SOS επιλύθηκε."
    },
    "sos_action_clear_rejected": {
      "title": "Η επίλυση SOS απορρίφθηκε",
      "message": "Το περιστατικό SOS δεν μπόρεσε να επιλυθεί."
    },
    "sos_action_acknowledge_accepted": {
      "title": "Έγινε επιβεβαίωση λήψης του SOS",
      "message": "Έγινε επιβεβαίωση λήψης του περιστατικού SOS. Επιλύστε το όταν λυθεί η έκτακτη ανάγκη."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Η επιβεβαίωση λήψης SOS απορρίφθηκε",
      "message": "Δεν ήταν δυνατή η επιβεβαίωση λήψης του περιστατικού SOS."
    },
    "notification_action_expired": {
      "title": "Η ενέργεια έληξε",
      "message": "Αυτή η ενέργεια ειδοποίησης χωρίς PIN έχει λήξει. Ανοίξτε το RUBISE Home Alarm για την τρέχουσα κατάσταση."
    },
    "notification_action_no_longer_applies": {
      "title": "Η ενέργεια δεν ισχύει πλέον",
      "message": "Αυτή η ενέργεια ειδοποίησης δεν ταιριάζει πλέον με την τρέχουσα κατάσταση συναγερμού ή περιστατικού."
    },
    "alarm_still_triggered_reminder": {
      "title": "Ο συναγερμός είναι ακόμη ενεργοποιημένος",
      "message": "Ο συναγερμός είναι ενεργοποιημένος εδώ και {duration_text}. Τελευταίος αισθητήρας: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Ο συναγερμός είναι ακόμη ενεργοποιημένος",
      "message": "Ο συναγερμός είναι ενεργοποιημένος εδώ και {duration_text}. Τελευταίος αισθητήρας: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Το περιστατικό SOS είναι ακόμη ενεργό",
      "message": "Το περιστατικό {incident_id} είναι ενεργό εδώ και {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Το περιστατικό SOS είναι ακόμη ενεργό",
      "message": "Το περιστατικό {incident_id} είναι ενεργό εδώ και {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Το περιστατικό SOS είναι ακόμη ενεργό",
      "message": "Το περιστατικό {incident_id} είναι ενεργό εδώ και {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Το περιστατικό SOS είναι ακόμη ενεργό",
      "message": "Το περιστατικό {incident_id} είναι ενεργό εδώ και {duration_text}."
    },
    "entry_delay_started": {
      "title": "Ξεκίνησε η καθυστέρηση εισόδου",
      "message": "Το {sensor_name} άνοιξε ενώ η κατάσταση ήταν «{alarm_state_label}». Αφοπλίστε εντός {remaining_text} για να αποτρέψετε τον συναγερμό."
    },
    "entry_delay_started_actionable": {
      "title": "Ξεκίνησε η καθυστέρηση εισόδου",
      "message": "Το {sensor_name} άνοιξε ενώ η κατάσταση ήταν «{alarm_state_label}». Αφοπλίστε εντός {remaining_text} για να αποτρέψετε τον συναγερμό."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Η καθυστέρηση εισόδου αφοπλίστηκε",
      "message": "Η προειδοποίηση καθυστέρησης εισόδου αφοπλίστηκε."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Ο αφοπλισμός στην καθυστέρηση εισόδου απορρίφθηκε",
      "message": "Η προειδοποίηση καθυστέρησης εισόδου δεν μπόρεσε να αφοπλιστεί από την ενέργεια της ειδοποίησης."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Διαθέσιμος Γρήγορος οπλισμός",
      "message": "Αναχώρηση από το σπίτι: {departure_entity_name}. Πατήστε για οπλισμό του συναγερμού σε λειτουργία {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Οπλισμός του συναγερμού;",
      "message": "Ο κανόνας {rule_name} ζητά οπλισμό του συναγερμού σε λειτουργία {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Ο συναγερμός οπλίστηκε: {mode_label}",
      "message": "Ο συναγερμός οπλίστηκε με αναχώρηση τηλεφώνου στις {time} μετά την αναχώρηση: {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Το αίτημα οπλισμού δεν εφαρμόστηκε",
      "message": "Ο συναγερμός είναι ήδη οπλισμένος σε λειτουργία {current_mode}. Αφοπλίστε και οπλίστε ξανά για να αλλάξετε λειτουργία."
    },
    "phone_departure_arm_failed": {
      "title": "Ο οπλισμός αναχώρησης απέτυχε",
      "message": "Δεν ήταν δυνατό να ζητηθεί ο οπλισμός «{mode_label}» μετά την αναχώρηση. Λόγος: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Ο οπλισμός αναχώρησης παραλείφθηκε",
      "message": "Το προφίλ {profile_name} δεν ζήτησε οπλισμό. Λόγος: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Το αίτημα οπλισμού δεν εφαρμόστηκε",
      "message": "Ο συναγερμός είναι ήδη οπλισμένος σε λειτουργία {current_mode}. Αφοπλίστε και οπλίστε ξανά για να αλλάξετε λειτουργία."
    },
    "sensor_battery_low": {
      "title": "🪫 Χαμηλή μπαταρία",
      "message": "Χαμηλή μπαταρία: {sensor}"
    },
    "sensor_offline": {
      "title": "📴 Αισθητήρας εκτός σύνδεσης",
      "message": "Διακοπή αναφορών από {sensor}"
    },
    "sensor_tamper": {
      "title": "⚠️ Παραβίαση αισθητήρα",
      "message": "Αναφορά παραβίασης από {sensor}"
    },
    "alarm_action_silence_accepted": {
      "title": "Η σειρήνα σίγασε",
      "message": "Η σειρήνα σίγασε. Ο συναγερμός παραμένει ενεργοποιημένος."
    },
    "alarm_action_silence_rejected": {
      "title": "Η σειρήνα δεν σίγασε",
      "message": "Η σειρήνα δεν μπόρεσε να σιγάσει από την ενέργεια της ειδοποίησης."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Οπλισμός με ανοιχτούς αισθητήρες",
      "message": "{sensor} • {mode_label}"
    }
  },
  "sv": {
    "alarm_triggered": {
      "title": "🚨 Larm utlöst",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Larm påslaget",
      "message": "Läge: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Larm påslaget",
      "message": "{user_name} slog på larmet · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Larm avlarmat",
      "message": "Systemet avlarmat"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Larm avlarmat",
      "message": "{user_name} larmade av"
    },
    "failed_pin": {
      "title": "⚠️ Felaktigt PIN-försök",
      "message": "Möjlig obehörig åtkomst"
    },
    "locked_out": {
      "title": "🔒 Systemet låst",
      "message": "För många försök. Låst i {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS- / Tvångslarm",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor tyst",
      "message": "{sensor} inaktiv i {days} dagar"
    },
    "sensor_alert": {
      "title": "⚠️ Sensorlarm",
      "message": "{sensor} upptäckte aktivitet"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensorlarm",
      "message": "{sensor_name} öppnades"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensorlarm",
      "message": "{sensor_name} upptäckte rörelse"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensorlarm",
      "message": "{sensor_name} upptäckte vatten"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensorlarm",
      "message": "{sensor_name} upptäckte rök"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensorlarm",
      "message": "{sensor_name} upptäckte gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Testlarm",
      "message": "Test av {rule_name}. Larmet utlöstes inte."
    },
    "alarm_still_active": {
      "title": "🚨 Larmet fortfarande aktivt",
      "message": "Larmet har varit aktivt i {duration_text}."
    },
    "alarm_escalation": {
      "title": "Larmeskalering",
      "message": "Larmet är fortfarande aktivt efter {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / Tvångsincident är fortfarande aktiv efter {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / Tvångsincident är fortfarande aktiv efter {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Larm utlöst",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-nödläge aktivt",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-nödläge aktivt",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Avlarmning godkänd",
      "message": "Larmet avlarmades från aviseringsåtgärden."
    },
    "alarm_action_disarm_rejected": {
      "title": "Avlarmning avvisad",
      "message": "Larmet kunde inte avlarmas från aviseringsåtgärden."
    },
    "sos_action_clear_accepted": {
      "title": "SOS avslutat",
      "message": "SOS-incidenten avslutades."
    },
    "sos_action_clear_rejected": {
      "title": "SOS-avslut avvisat",
      "message": "SOS-incidenten kunde inte avslutas."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kvitterat",
      "message": "SOS-incidenten kvitterades. Avsluta den när nödsituationen är löst."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS-kvittering avvisad",
      "message": "SOS-incidenten kunde inte kvitteras."
    },
    "notification_action_expired": {
      "title": "Åtgärden har gått ut",
      "message": "Den här aviseringsåtgärden utan PIN har gått ut. Öppna RUBISE Home Alarm för aktuell status."
    },
    "notification_action_no_longer_applies": {
      "title": "Åtgärden gäller inte längre",
      "message": "Den här aviseringsåtgärden stämmer inte längre med aktuellt larm- eller incidenttillstånd."
    },
    "alarm_still_triggered_reminder": {
      "title": "Larmet fortfarande utlöst",
      "message": "Larmet har varit utlöst i {duration_text}. Senaste sensor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Larmet fortfarande utlöst",
      "message": "Larmet har varit utlöst i {duration_text}. Senaste sensor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-incident fortfarande aktiv",
      "message": "Incident {incident_id} har varit aktiv i {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-incident fortfarande aktiv",
      "message": "Incident {incident_id} har varit aktiv i {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS-incident fortfarande aktiv",
      "message": "Incident {incident_id} har varit aktiv i {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-incident fortfarande aktiv",
      "message": "Incident {incident_id} har varit aktiv i {duration_text}."
    },
    "entry_delay_started": {
      "title": "Ingångsfördröjning startad",
      "message": "{sensor_name} öppnades medan {alarm_state_label}. Larma av inom {remaining_text} för att förhindra larmet."
    },
    "entry_delay_started_actionable": {
      "title": "Ingångsfördröjning startad",
      "message": "{sensor_name} öppnades medan {alarm_state_label}. Larma av inom {remaining_text} för att förhindra larmet."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Ingångsfördröjning avlarmad",
      "message": "Varningen om ingångsfördröjning avlarmades."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Avlarmning under ingångsfördröjning avvisad",
      "message": "Varningen om ingångsfördröjning kunde inte avlarmas från aviseringsåtgärden."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Snabbpåslag tillgängligt",
      "message": "{departure_entity_name} lämnade hemmet. Tryck för att slå på larmet i läget {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Slå på larmet?",
      "message": "{rule_name} vill slå på larmet i läget {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Larm påslaget {mode_label}",
      "message": "Larmet slogs på vid telefonavresa kl. {time} efter att {departure_subjects} lämnat."
    },
    "phone_departure_arm_blocked": {
      "title": "Påslagsbegäran ej tillämpad",
      "message": "Larmet är redan påslaget i läget {current_mode}. Larma av och slå på igen för att byta läge."
    },
    "phone_departure_arm_failed": {
      "title": "Påslag vid avresa misslyckades",
      "message": "{mode_label} kunde inte begäras efter avresan. Orsak: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Påslag vid avresa hoppades över",
      "message": "{profile_name} begärde inte påslag. Orsak: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Påslagsbegäran ej tillämpad",
      "message": "Larmet är redan påslaget i läget {current_mode}. Larma av och slå på igen för att byta läge."
    },
    "sensor_battery_low": {
      "title": "🪫 Lågt batteri",
      "message": "Batteriet i {sensor} är lågt"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{sensor} slutade rapportera"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensorsabotage",
      "message": "{sensor} rapporterar sabotage"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirenen tystad",
      "message": "Sirenen tystades. Larmet är fortfarande utlöst."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirenen inte tystad",
      "message": "Sirenen kunde inte tystas från aviseringsåtgärden."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Påslaget med öppna sensorer",
      "message": "{sensor} • {mode_label}"
    }
  },
  "nb": {
    "alarm_triggered": {
      "title": "🚨 Alarm utløst",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm aktivert",
      "message": "Modus: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm aktivert",
      "message": "{user_name} aktiverte alarmen · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm deaktivert",
      "message": "Systemet er deaktivert"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm deaktivert",
      "message": "{user_name} deaktiverte alarmen"
    },
    "failed_pin": {
      "title": "⚠️ Mislykket PIN-forsøk",
      "message": "Mulig uautorisert tilgang"
    },
    "locked_out": {
      "title": "🔒 System utestengt",
      "message": "For mange forsøk. Utestengt i {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS- / tvangsvarsel",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor stille",
      "message": "{sensor} har vært inaktiv i {days} dager"
    },
    "sensor_alert": {
      "title": "⚠️ Sensorvarsel",
      "message": "{sensor} oppdaget aktivitet"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensorvarsel",
      "message": "{sensor_name} ble åpnet"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensorvarsel",
      "message": "{sensor_name} oppdaget bevegelse"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensorvarsel",
      "message": "{sensor_name} oppdaget vann"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensorvarsel",
      "message": "{sensor_name} oppdaget røyk"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensorvarsel",
      "message": "{sensor_name} oppdaget gass"
    },
    "sensor_alert_test": {
      "title": "🧪 Testvarsel",
      "message": "Test av {rule_name}. Alarmen ble ikke utløst."
    },
    "alarm_still_active": {
      "title": "🚨 Alarmen er fortsatt aktiv",
      "message": "Alarmen har vært aktiv i {duration_text}."
    },
    "alarm_escalation": {
      "title": "Alarmeskalering",
      "message": "Alarmen er fortsatt aktiv etter {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / tvangshendelse er fortsatt aktiv etter {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / tvangshendelse er fortsatt aktiv etter {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm utløst",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-nød aktiv",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-nød aktiv",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Deaktivering godtatt",
      "message": "Alarmen ble deaktivert fra varslingshandlingen."
    },
    "alarm_action_disarm_rejected": {
      "title": "Deaktivering avvist",
      "message": "Alarmen kunne ikke deaktiveres fra varslingshandlingen."
    },
    "sos_action_clear_accepted": {
      "title": "SOS avsluttet",
      "message": "SOS-hendelsen ble avsluttet."
    },
    "sos_action_clear_rejected": {
      "title": "Avslutting av SOS avvist",
      "message": "SOS-hendelsen kunne ikke avsluttes."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kvittert",
      "message": "SOS-hendelsen ble kvittert. Avslutt den når nøden er løst."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Kvittering av SOS avvist",
      "message": "SOS-hendelsen kunne ikke kvitteres."
    },
    "notification_action_expired": {
      "title": "Handlingen er utløpt",
      "message": "Denne varslingshandlingen uten PIN er utløpt. Åpne RUBISE Home Alarm for gjeldende status."
    },
    "notification_action_no_longer_applies": {
      "title": "Handlingen gjelder ikke lenger",
      "message": "Denne varslingshandlingen samsvarer ikke lenger med gjeldende alarm- eller hendelsestilstand."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarmen er fortsatt utløst",
      "message": "Alarmen har vært utløst i {duration_text}. Siste sensor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarmen er fortsatt utløst",
      "message": "Alarmen har vært utløst i {duration_text}. Siste sensor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-hendelsen er fortsatt aktiv",
      "message": "Hendelse {incident_id} har vært aktiv i {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-hendelsen er fortsatt aktiv",
      "message": "Hendelse {incident_id} har vært aktiv i {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS-hendelsen er fortsatt aktiv",
      "message": "Hendelse {incident_id} har vært aktiv i {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-hendelsen er fortsatt aktiv",
      "message": "Hendelse {incident_id} har vært aktiv i {duration_text}."
    },
    "entry_delay_started": {
      "title": "Inngangsforsinkelse startet",
      "message": "{sensor_name} ble åpnet mens {alarm_state_label}. Deaktiver innen {remaining_text} for å forhindre alarmen."
    },
    "entry_delay_started_actionable": {
      "title": "Inngangsforsinkelse startet",
      "message": "{sensor_name} ble åpnet mens {alarm_state_label}. Deaktiver innen {remaining_text} for å forhindre alarmen."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Deaktivert under inngangsforsinkelse",
      "message": "Alarmen ble deaktivert under inngangsforsinkelsen."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Deaktivering under inngangsforsinkelse avvist",
      "message": "Alarmen kunne ikke deaktiveres fra varslingshandlingen under inngangsforsinkelsen."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Hurtigaktivering tilgjengelig",
      "message": "{departure_entity_name} forlot hjemmet. Trykk for å aktivere alarmen i {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Aktivere alarmen?",
      "message": "{rule_name} ber om å aktivere alarmen i {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm aktivert {mode_label}",
      "message": "Alarmen ble aktivert ved telefonavreise kl. {time} etter at {departure_subjects} dro."
    },
    "phone_departure_arm_blocked": {
      "title": "Aktiveringsforespørselen ble ikke brukt",
      "message": "Alarmen er allerede aktivert i {current_mode}. Deaktiver og aktiver på nytt for å bytte modus."
    },
    "phone_departure_arm_failed": {
      "title": "Aktivering ved avreise mislyktes",
      "message": "{mode_label} kunne ikke forespørres etter avreisen. Årsak: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Aktivering ved avreise hoppet over",
      "message": "{profile_name} ba ikke om aktivering. Årsak: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Aktiveringsforespørselen ble ikke brukt",
      "message": "Alarmen er allerede aktivert i {current_mode}. Deaktiver og aktiver på nytt for å bytte modus."
    },
    "sensor_battery_low": {
      "title": "🪫 Lavt batteri",
      "message": "Batteriet i {sensor} er lavt"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{sensor} har sluttet å rapportere"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotasje på sensor",
      "message": "{sensor} rapporterer sabotasje"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirenen er dempet",
      "message": "Sirenen ble dempet. Alarmen er fortsatt utløst."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirenen ble ikke dempet",
      "message": "Sirenen kunne ikke dempes fra varslingshandlingen."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Aktivert med åpne sensorer",
      "message": "{sensor} • {mode_label}"
    }
  },
  "da": {
    "alarm_triggered": {
      "title": "🚨 Alarm udløst",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm tilkoblet",
      "message": "Tilstand: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm tilkoblet",
      "message": "{user_name} tilkoblede alarmen · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm frakoblet",
      "message": "Systemet er frakoblet"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm frakoblet",
      "message": "{user_name} frakoblede alarmen"
    },
    "failed_pin": {
      "title": "⚠️ Mislykket PIN-forsøg",
      "message": "Mulig uautoriseret adgang"
    },
    "locked_out": {
      "title": "🔒 System låst",
      "message": "For mange forsøg. Låst i {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS- / Tvangsadvarsel",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor tavs",
      "message": "{sensor} inaktiv i {days} dage"
    },
    "sensor_alert": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{sensor} registrerede aktivitet"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{sensor_name} blev åbnet"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{sensor_name} registrerede bevægelse"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{sensor_name} registrerede vand"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{sensor_name} registrerede røg"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensoradvarsel",
      "message": "{sensor_name} registrerede gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Testadvarsel",
      "message": "Test af {rule_name}. Alarmen blev ikke udløst."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm stadig aktiv",
      "message": "Alarmen har været aktiv i {duration_text}."
    },
    "alarm_escalation": {
      "title": "Alarmeskalering",
      "message": "Alarmen er stadig aktiv efter {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / Tvangshændelse er stadig aktiv efter {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS-eskalering",
      "message": "En SOS- / Tvangshændelse er stadig aktiv efter {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm udløst",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-nødsituation aktiv",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-nødsituation aktiv",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Frakobling accepteret",
      "message": "Alarmen blev frakoblet fra underretningshandlingen."
    },
    "alarm_action_disarm_rejected": {
      "title": "Frakobling afvist",
      "message": "Alarmen kunne ikke frakobles fra underretningshandlingen."
    },
    "sos_action_clear_accepted": {
      "title": "SOS afsluttet",
      "message": "SOS-hændelsen blev afsluttet."
    },
    "sos_action_clear_rejected": {
      "title": "Afslutning af SOS afvist",
      "message": "SOS-hændelsen kunne ikke afsluttes."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kvitteret",
      "message": "SOS-hændelsen blev kvitteret. Afslut den, når nødsituationen er løst."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Kvittering af SOS afvist",
      "message": "SOS-hændelsen kunne ikke kvitteres."
    },
    "notification_action_expired": {
      "title": "Handling udløbet",
      "message": "Denne underretningshandling uden PIN er udløbet. Åbn RUBISE Home Alarm for den aktuelle status."
    },
    "notification_action_no_longer_applies": {
      "title": "Handlingen gælder ikke længere",
      "message": "Denne underretningshandling passer ikke længere til den nuværende alarm- eller hændelsestilstand."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm stadig udløst",
      "message": "Alarmen har været udløst i {duration_text}. Seneste sensor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm stadig udløst",
      "message": "Alarmen har været udløst i {duration_text}. Seneste sensor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-hændelse stadig aktiv",
      "message": "Hændelse {incident_id} har været aktiv i {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-hændelse stadig aktiv",
      "message": "Hændelse {incident_id} har været aktiv i {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS-hændelse stadig aktiv",
      "message": "Hændelse {incident_id} har været aktiv i {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-hændelse stadig aktiv",
      "message": "Hændelse {incident_id} har været aktiv i {duration_text}."
    },
    "entry_delay_started": {
      "title": "Indgangsforsinkelse startet",
      "message": "{sensor_name} blev åbnet, mens {alarm_state_label}. Frakobl inden for {remaining_text} for at forhindre alarmen."
    },
    "entry_delay_started_actionable": {
      "title": "Indgangsforsinkelse startet",
      "message": "{sensor_name} blev åbnet, mens {alarm_state_label}. Frakobl inden for {remaining_text} for at forhindre alarmen."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Indgangsforsinkelse frakoblet",
      "message": "Advarslen om indgangsforsinkelse blev frakoblet."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Frakobling under indgangsforsinkelse afvist",
      "message": "Advarslen om indgangsforsinkelse kunne ikke frakobles fra underretningshandlingen."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Hurtigtilkobling tilgængelig",
      "message": "{departure_entity_name} forlod hjemmet. Tryk for at tilkoble alarmen i {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Tilkoble alarmen?",
      "message": "{rule_name} beder om at tilkoble alarmen i {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm tilkoblet {mode_label}",
      "message": "Alarm tilkoblet ved telefonafgang kl. {time}, efter at {departure_subjects} forlod hjemmet."
    },
    "phone_departure_arm_blocked": {
      "title": "Anmodning om tilkobling ikke anvendt",
      "message": "Alarmen er allerede tilkoblet i {current_mode}. Frakobl og tilkobl igen for at ændre tilstand."
    },
    "phone_departure_arm_failed": {
      "title": "Tilkobling ved afgang mislykkedes",
      "message": "{mode_label} kunne ikke anmodes efter afgang. Årsag: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Tilkobling ved afgang sprunget over",
      "message": "{profile_name} anmodede ikke om tilkobling. Årsag: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Anmodning om tilkobling ikke anvendt",
      "message": "Alarmen er allerede tilkoblet i {current_mode}. Frakobl og tilkobl igen for at ændre tilstand."
    },
    "sensor_battery_low": {
      "title": "🪫 Lavt batteri",
      "message": "Batteriet i {sensor} er lavt"
    },
    "sensor_offline": {
      "title": "📴 Sensor offline",
      "message": "{sensor} holdt op med at rapportere"
    },
    "sensor_tamper": {
      "title": "⚠️ Sensorsabotage",
      "message": "{sensor} rapporterer sabotage"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene dæmpet",
      "message": "Sirenen blev dæmpet. Alarmen er stadig udløst."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirenen blev ikke dæmpet",
      "message": "Sirenen kunne ikke dæmpes fra underretningshandlingen."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Tilkoblet med åbne sensorer",
      "message": "{sensor} • {mode_label}"
    }
  },
  "fi": {
    "alarm_triggered": {
      "title": "🚨 Hälytys lauennut",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Hälytys viritetty",
      "message": "Tila: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Hälytys viritetty",
      "message": "{user_name} viritti hälytyksen · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Hälytyksen viritys poistettu",
      "message": "Järjestelmän viritys poistettu"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Hälytyksen viritys poistettu",
      "message": "{user_name} poisti hälytyksen virityksen"
    },
    "failed_pin": {
      "title": "⚠️ Epäonnistunut PIN-yritys",
      "message": "Mahdollinen luvaton pääsy"
    },
    "locked_out": {
      "title": "🔒 Järjestelmä lukittu",
      "message": "Liian monta yritystä. Lukittu {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Pakko -hälytys",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Anturi hiljaa",
      "message": "{sensor} ei ole ollut aktiivinen {days} päivään"
    },
    "sensor_alert": {
      "title": "⚠️ Anturihuomautus",
      "message": "{sensor} havaitsi toimintaa"
    },
    "sensor_alert_open": {
      "title": "⚠️ Anturihuomautus",
      "message": "{sensor_name} avattiin"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Anturihuomautus",
      "message": "{sensor_name} havaitsi liikettä"
    },
    "sensor_alert_water": {
      "title": "⚠️ Anturihuomautus",
      "message": "{sensor_name} havaitsi vettä"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Anturihuomautus",
      "message": "{sensor_name} havaitsi savua"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Anturihuomautus",
      "message": "{sensor_name} havaitsi kaasua"
    },
    "sensor_alert_test": {
      "title": "🧪 Testihälytys",
      "message": "Säännön {rule_name} testi. Hälytystä ei laukaistu."
    },
    "alarm_still_active": {
      "title": "🚨 Hälytys yhä aktiivinen",
      "message": "Hälytys on ollut aktiivinen {duration_text}."
    },
    "alarm_escalation": {
      "title": "Hälytyksen eskalointi",
      "message": "Hälytys on yhä aktiivinen {duration_text} jälkeen."
    },
    "sos_escalation": {
      "title": "SOS-eskalointi",
      "message": "SOS- / Pakko-tapahtuma on yhä aktiivinen {duration_text} jälkeen."
    },
    "duress_escalation": {
      "title": "SOS-eskalointi",
      "message": "SOS- / Pakko-tapahtuma on yhä aktiivinen {duration_text} jälkeen."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Hälytys lauennut",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS-hätätilanne aktiivinen",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS-hätätilanne aktiivinen",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Virityksen poisto hyväksytty",
      "message": "Hälytyksen viritys poistettiin ilmoituksen toiminnolla."
    },
    "alarm_action_disarm_rejected": {
      "title": "Virityksen poisto hylätty",
      "message": "Hälytyksen virityksen poisto ei onnistunut ilmoituksen toiminnolla."
    },
    "sos_action_clear_accepted": {
      "title": "SOS suljettu",
      "message": "SOS-tapahtuma suljettiin."
    },
    "sos_action_clear_rejected": {
      "title": "SOS:n sulkeminen hylätty",
      "message": "SOS-tapahtumaa ei voitu sulkea."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS kuitattu",
      "message": "SOS-tapahtuma kuitattiin. Sulje se, kun hätätilanne on ratkaistu."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS:n kuittaus hylätty",
      "message": "SOS-tapahtumaa ei voitu kuitata."
    },
    "notification_action_expired": {
      "title": "Toiminto vanhentui",
      "message": "Tämä PIN-kooditon ilmoitustoiminto on vanhentunut. Avaa RUBISE Home Alarm nähdäksesi nykyisen tilan."
    },
    "notification_action_no_longer_applies": {
      "title": "Toiminto ei enää päde",
      "message": "Tämä ilmoitustoiminto ei enää vastaa hälytyksen tai tapahtuman nykyistä tilaa."
    },
    "alarm_still_triggered_reminder": {
      "title": "Hälytys yhä lauennut",
      "message": "Hälytys on ollut lauennut {duration_text}. Viimeisin anturi: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Hälytys yhä lauennut",
      "message": "Hälytys on ollut lauennut {duration_text}. Viimeisin anturi: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS-tapahtuma yhä aktiivinen",
      "message": "Tapahtuma {incident_id} on ollut aktiivinen {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS-tapahtuma yhä aktiivinen",
      "message": "Tapahtuma {incident_id} on ollut aktiivinen {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS-tapahtuma yhä aktiivinen",
      "message": "Tapahtuma {incident_id} on ollut aktiivinen {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS-tapahtuma yhä aktiivinen",
      "message": "Tapahtuma {incident_id} on ollut aktiivinen {duration_text}."
    },
    "entry_delay_started": {
      "title": "Sisääntuloviive alkoi",
      "message": "{sensor_name} avattiin tilassa {alarm_state_label}. Poista viritys {remaining_text} kuluessa estääksesi hälytyksen."
    },
    "entry_delay_started_actionable": {
      "title": "Sisääntuloviive alkoi",
      "message": "{sensor_name} avattiin tilassa {alarm_state_label}. Poista viritys {remaining_text} kuluessa estääksesi hälytyksen."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Sisääntuloviiveen viritys poistettu",
      "message": "Sisääntuloviiveen varoituksen viritys poistettiin."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Sisääntuloviiveen virityksen poisto hylätty",
      "message": "Sisääntuloviiveen varoituksen virityksen poisto ei onnistunut ilmoituksen toiminnolla."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Pikaviritys saatavilla",
      "message": "{departure_entity_name} poistui Kotoa. Napauta virittääksesi hälytyksen tilassa {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Viritetäänkö hälytys?",
      "message": "{rule_name} pyytää virittämään hälytyksen tilassa {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Hälytys viritetty: {mode_label}",
      "message": "Hälytys viritettiin puhelimen lähdöllä klo {time}, kun {departure_subjects} lähti."
    },
    "phone_departure_arm_blocked": {
      "title": "Virityspyyntöä ei toteutettu",
      "message": "Hälytys on jo viritetty tilassa {current_mode}. Poista viritys ja viritä uudelleen vaihtaaksesi tilaa."
    },
    "phone_departure_arm_failed": {
      "title": "Lähtövirityksen epäonnistuminen",
      "message": "Tilaa {mode_label} ei voitu pyytää lähdön jälkeen. Syy: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Lähtövirityksen ohitus",
      "message": "{profile_name} ei pyytänyt virittämistä. Syy: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Virityspyyntöä ei toteutettu",
      "message": "Hälytys on jo viritetty tilassa {current_mode}. Poista viritys ja viritä uudelleen vaihtaaksesi tilaa."
    },
    "sensor_battery_low": {
      "title": "🪫 Paristo vähissä",
      "message": "{sensor}: paristo on vähissä"
    },
    "sensor_offline": {
      "title": "📴 Anturi offline",
      "message": "{sensor} lakkasi ilmoittamasta"
    },
    "sensor_tamper": {
      "title": "⚠️ Anturin peukalointi",
      "message": "{sensor} ilmoittaa peukaloinnista"
    },
    "alarm_action_silence_accepted": {
      "title": "Sireeni vaimennettu",
      "message": "Sireeni vaimennettiin. Hälytys on yhä lauennut."
    },
    "alarm_action_silence_rejected": {
      "title": "Sireeniä ei vaimennettu",
      "message": "Sireeniä ei voitu vaimentaa ilmoituksen toiminnolla."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Viritetty antureiden ollessa auki",
      "message": "{sensor} • {mode_label}"
    }
  },
  "hu": {
    "alarm_triggered": {
      "title": "🚨 Riasztás kiváltva",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Riasztó élesítve",
      "message": "Mód: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Riasztó élesítve",
      "message": "{user_name} élesítette a riasztót · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Riasztó hatástalanítva",
      "message": "A rendszer hatástalanítva"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Riasztó hatástalanítva",
      "message": "{user_name} hatástalanította a riasztót"
    },
    "failed_pin": {
      "title": "⚠️ Sikertelen PIN-kísérlet",
      "message": "Lehetséges illetéktelen hozzáférés"
    },
    "locked_out": {
      "title": "🔒 A rendszer zárolva",
      "message": "Túl sok kísérlet. Zárolva ennyi időre: {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Kényszer riasztás",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Az érzékelő néma",
      "message": "{sensor} {days} napja inaktív"
    },
    "sensor_alert": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{sensor} tevékenységet észlelt"
    },
    "sensor_alert_open": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{sensor_name} kinyílt"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{sensor_name} mozgást észlelt"
    },
    "sensor_alert_water": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{sensor_name} vizet észlelt"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{sensor_name} füstöt észlelt"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Érzékelőjelzés",
      "message": "{sensor_name} gázt észlelt"
    },
    "sensor_alert_test": {
      "title": "🧪 Tesztjelzés",
      "message": "A(z) {rule_name} tesztje. A riasztás nem lett kiváltva."
    },
    "alarm_still_active": {
      "title": "🚨 A riasztó még aktív",
      "message": "A riasztó aktív ennyi ideje: {duration_text}."
    },
    "alarm_escalation": {
      "title": "Riasztási eszkaláció",
      "message": "A riasztó {duration_text} után is aktív."
    },
    "sos_escalation": {
      "title": "SOS-eszkaláció",
      "message": "Egy SOS / Kényszer incidens {duration_text} után is aktív."
    },
    "duress_escalation": {
      "title": "SOS-eszkaláció",
      "message": "Egy SOS / Kényszer incidens {duration_text} után is aktív."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Riasztás kiváltva",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS vészhelyzet aktív",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS vészhelyzet aktív",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Hatástalanítás elfogadva",
      "message": "A riasztót az értesítési műveletből hatástalanították."
    },
    "alarm_action_disarm_rejected": {
      "title": "Hatástalanítás elutasítva",
      "message": "A riasztót nem sikerült hatástalanítani az értesítési műveletből."
    },
    "sos_action_clear_accepted": {
      "title": "SOS lezárva",
      "message": "Az SOS-incidenst lezárták."
    },
    "sos_action_clear_rejected": {
      "title": "Az SOS lezárása elutasítva",
      "message": "Az SOS-incidenst nem sikerült lezárni."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS tudomásul véve",
      "message": "Az SOS-incidenst tudomásul vették. Zárja le, ha a vészhelyzet megoldódott."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Az SOS tudomásulvétele elutasítva",
      "message": "Az SOS-incidenst nem sikerült tudomásul venni."
    },
    "notification_action_expired": {
      "title": "A művelet lejárt",
      "message": "Ez a PIN nélküli értesítési művelet lejárt. A jelenlegi állapotért nyissa meg a RUBISE Home Alarmot."
    },
    "notification_action_no_longer_applies": {
      "title": "A művelet már nem érvényes",
      "message": "Ez az értesítési művelet már nem egyezik a jelenlegi riasztási vagy incidensállapottal."
    },
    "alarm_still_triggered_reminder": {
      "title": "A riasztás még kiváltva",
      "message": "A riasztás kiváltva ennyi ideje: {duration_text}. Legutóbbi érzékelő: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "A riasztás még kiváltva",
      "message": "A riasztás kiváltva ennyi ideje: {duration_text}. Legutóbbi érzékelő: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Az SOS-incidens még aktív",
      "message": "A(z) {incident_id} incidens aktív ennyi ideje: {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Az SOS-incidens még aktív",
      "message": "A(z) {incident_id} incidens aktív ennyi ideje: {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Az SOS-incidens még aktív",
      "message": "A(z) {incident_id} incidens aktív ennyi ideje: {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Az SOS-incidens még aktív",
      "message": "A(z) {incident_id} incidens aktív ennyi ideje: {duration_text}."
    },
    "entry_delay_started": {
      "title": "Belépési késleltetés elindult",
      "message": "{sensor_name} kinyílt, miközben a riasztó állapota: {alarm_state_label}. A riasztás megakadályozásához hatástalanítsa a következő időn belül: {remaining_text}."
    },
    "entry_delay_started_actionable": {
      "title": "Belépési késleltetés elindult",
      "message": "{sensor_name} kinyílt, miközben a riasztó állapota: {alarm_state_label}. A riasztás megakadályozásához hatástalanítsa a következő időn belül: {remaining_text}."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Belépési késleltetés hatástalanítva",
      "message": "A belépési késleltetési figyelmeztetést hatástalanították."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "A belépési késleltetés hatástalanítása elutasítva",
      "message": "A belépési késleltetési figyelmeztetést nem sikerült hatástalanítani az értesítési műveletből."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Gyors élesítés elérhető",
      "message": "{departure_entity_name} elhagyta az Otthont. Koppintson a riasztó élesítéséhez ebben a módban: {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Élesíti a riasztót?",
      "message": "{rule_name} a riasztó élesítését kéri ebben a módban: {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Riasztó élesítve: {mode_label}",
      "message": "A riasztót a telefon távozása élesítette ekkor: {time}, miután elhagyta az otthont: {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Az élesítési kérés nem lett alkalmazva",
      "message": "A riasztó már élesítve van ebben a módban: {current_mode}. A mód módosításához hatástalanítsa, majd élesítse újra."
    },
    "phone_departure_arm_failed": {
      "title": "A távozáskori élesítés sikertelen",
      "message": "A(z) {mode_label} módot nem sikerült kérni a távozás után. Ok: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "A távozáskori élesítés kimaradt",
      "message": "A(z) {profile_name} nem kért élesítést. Ok: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Az élesítési kérés nem lett alkalmazva",
      "message": "A riasztó már élesítve van ebben a módban: {current_mode}. A mód módosításához hatástalanítsa, majd élesítse újra."
    },
    "sensor_battery_low": {
      "title": "🪫 Alacsony akkumulátorszint",
      "message": "{sensor} akkumulátora alacsony"
    },
    "sensor_offline": {
      "title": "📴 Az érzékelő offline",
      "message": "{sensor} nem jelent többé"
    },
    "sensor_tamper": {
      "title": "⚠️ Érzékelőszabotázs",
      "message": "{sensor} szabotázst jelent"
    },
    "alarm_action_silence_accepted": {
      "title": "Sziréna elnémítva",
      "message": "A szirénát elnémították. A riasztás továbbra is kiváltva van."
    },
    "alarm_action_silence_rejected": {
      "title": "A sziréna nincs elnémítva",
      "message": "A szirénát nem sikerült elnémítani az értesítési műveletből."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Élesítve nyitott érzékelőkkel",
      "message": "{sensor} • {mode_label}"
    }
  },
  "sk": {
    "alarm_triggered": {
      "title": "🚨 Alarm spustený",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm zastrážený",
      "message": "Režim: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm zastrážený",
      "message": "{user_name} zastrážil alarm · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm odstrážený",
      "message": "Systém odstrážený"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm odstrážený",
      "message": "{user_name} odstrážil alarm"
    },
    "failed_pin": {
      "title": "⚠️ Neúspešný pokus o PIN",
      "message": "Možný neoprávnený prístup"
    },
    "locked_out": {
      "title": "🔒 Systém zamknutý",
      "message": "Príliš veľa pokusov. Zamknuté na {lockout_text}"
    },
    "sos_triggered": {
      "title": "Upozornenie SOS / Nátlak",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor mlčí",
      "message": "{sensor} je neaktívny {days} dní"
    },
    "sensor_alert": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{sensor} zistil aktivitu"
    },
    "sensor_alert_open": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{sensor_name} bol otvorený"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{sensor_name} zistil pohyb"
    },
    "sensor_alert_water": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{sensor_name} zistil vodu"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{sensor_name} zistil dym"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Upozornenie senzora",
      "message": "{sensor_name} zistil plyn"
    },
    "sensor_alert_test": {
      "title": "🧪 Testovacie upozornenie",
      "message": "Test pravidla {rule_name}. Alarm sa nespustil."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm stále aktívny",
      "message": "Alarm je aktívny už {duration_text}."
    },
    "alarm_escalation": {
      "title": "Eskalácia alarmu",
      "message": "Alarm je stále aktívny po {duration_text}."
    },
    "sos_escalation": {
      "title": "Eskalácia SOS",
      "message": "Incident SOS / Nátlak je stále aktívny po {duration_text}."
    },
    "duress_escalation": {
      "title": "Eskalácia SOS",
      "message": "Incident SOS / Nátlak je stále aktívny po {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm spustený",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Núdza SOS je aktívna",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Núdza SOS je aktívna",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Odstrážanie prijaté",
      "message": "Alarm bol odstrážený z akcie upozornenia."
    },
    "alarm_action_disarm_rejected": {
      "title": "Odstrážanie odmietnuté",
      "message": "Alarm sa z akcie upozornenia nepodarilo odstrážiť."
    },
    "sos_action_clear_accepted": {
      "title": "SOS uzavreté",
      "message": "Incident SOS bol uzavretý."
    },
    "sos_action_clear_rejected": {
      "title": "Uzavretie SOS odmietnuté",
      "message": "Incident SOS sa nepodarilo uzavrieť."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potvrdené",
      "message": "Incident SOS bol potvrdený. Uzavrite ho, keď sa núdza vyrieši."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potvrdenie SOS odmietnuté",
      "message": "Incident SOS sa nepodarilo potvrdiť."
    },
    "notification_action_expired": {
      "title": "Akcia vypršala",
      "message": "Táto akcia upozornenia bez PIN vypršala. Aktuálny stav zistíte v RUBISE Home Alarm."
    },
    "notification_action_no_longer_applies": {
      "title": "Akcia sa už neuplatňuje",
      "message": "Táto akcia upozornenia už nezodpovedá aktuálnemu stavu alarmu alebo incidentu."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm je stále spustený",
      "message": "Alarm je spustený už {duration_text}. Posledný senzor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm je stále spustený",
      "message": "Alarm je spustený už {duration_text}. Posledný senzor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Incident SOS je stále aktívny",
      "message": "Incident {incident_id} je aktívny už {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Incident SOS je stále aktívny",
      "message": "Incident {incident_id} je aktívny už {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Incident SOS je stále aktívny",
      "message": "Incident {incident_id} je aktívny už {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Incident SOS je stále aktívny",
      "message": "Incident {incident_id} je aktívny už {duration_text}."
    },
    "entry_delay_started": {
      "title": "Oneskorenie vstupu sa začalo",
      "message": "{sensor_name} sa otvoril, keď bol alarm v stave {alarm_state_label}. Odstrážte alarm do {remaining_text}, aby sa nespustil."
    },
    "entry_delay_started_actionable": {
      "title": "Oneskorenie vstupu sa začalo",
      "message": "{sensor_name} sa otvoril, keď bol alarm v stave {alarm_state_label}. Odstrážte alarm do {remaining_text}, aby sa nespustil."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Oneskorenie vstupu odstrážené",
      "message": "Varovanie oneskorenia vstupu bolo odstrážené."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Odstrážanie oneskorenia vstupu odmietnuté",
      "message": "Varovanie oneskorenia vstupu sa z akcie upozornenia nepodarilo odstrážiť."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Rýchle zastrážanie k dispozícii",
      "message": "{departure_entity_name} opustil domov. Klepnutím zastrážite alarm v režime {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Zastrážiť alarm?",
      "message": "{rule_name} žiada o zastráženie alarmu v režime {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm zastrážený: {mode_label}",
      "message": "Alarm zastrážený odchodom telefónu o {time}, po odchode: {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Žiadosť o zastrážanie nebola použitá",
      "message": "Alarm je už zastrážený v režime {current_mode}. Odstrážte a znova zastrážte, aby sa režim zmenil."
    },
    "phone_departure_arm_failed": {
      "title": "Zastrážanie pri odchode zlyhalo",
      "message": "Režim {mode_label} sa po odchode nepodarilo vyžiadať. Dôvod: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Zastrážanie pri odchode preskočené",
      "message": "{profile_name} nevyžiadal zastrážanie. Dôvod: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Žiadosť o zastrážanie nebola použitá",
      "message": "Alarm je už zastrážený v režime {current_mode}. Odstrážte a znova zastrážte, aby sa režim zmenil."
    },
    "sensor_battery_low": {
      "title": "🪫 Slabá batéria",
      "message": "{sensor} má slabú batériu"
    },
    "sensor_offline": {
      "title": "📴 Senzor offline",
      "message": "{sensor} prestal hlásiť"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotáž senzora",
      "message": "{sensor} hlási sabotáž"
    },
    "alarm_action_silence_accepted": {
      "title": "Siréna stíšená",
      "message": "Siréna bola stíšená. Alarm je stále spustený."
    },
    "alarm_action_silence_rejected": {
      "title": "Siréna nebola stíšená",
      "message": "Sirénu sa z akcie upozornenia nepodarilo stíšiť."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Zastrážené s otvorenými senzormi",
      "message": "{sensor} • {mode_label}"
    }
  },
  "sl": {
    "alarm_triggered": {
      "title": "🚨 Alarm sprožen",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm vklopljen",
      "message": "Način: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm vklopljen",
      "message": "Alarm je vklopljen: {user_name} · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm izklopljen",
      "message": "Sistem izklopljen"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm izklopljen",
      "message": "Alarm je izklopljen: {user_name}"
    },
    "failed_pin": {
      "title": "⚠️ Napačen poskus PIN",
      "message": "Možen nepooblaščen dostop"
    },
    "locked_out": {
      "title": "🔒 Sistem zaklenjen",
      "message": "Preveč poskusov. Zaklenjeno za {lockout_text}"
    },
    "sos_triggered": {
      "title": "Opozorilo SOS / Prisila",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor je tiho",
      "message": "{sensor} je neaktiven že {days} dni"
    },
    "sensor_alert": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{sensor} je zaznal dejavnost"
    },
    "sensor_alert_open": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{sensor_name} je bil odprt"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{sensor_name} je zaznal gibanje"
    },
    "sensor_alert_water": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{sensor_name} je zaznal vodo"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{sensor_name} je zaznal dim"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Opozorilo senzorja",
      "message": "{sensor_name} je zaznal plin"
    },
    "sensor_alert_test": {
      "title": "🧪 Preizkusno opozorilo",
      "message": "Preizkus pravila {rule_name}. Alarm ni bil sprožen."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm je še vedno aktiven",
      "message": "Alarm je aktiven že {duration_text}."
    },
    "alarm_escalation": {
      "title": "Stopnjevanje alarma",
      "message": "Alarm je še vedno aktiven po {duration_text}."
    },
    "sos_escalation": {
      "title": "Stopnjevanje SOS",
      "message": "Dogodek SOS / Prisila je še vedno aktiven po {duration_text}."
    },
    "duress_escalation": {
      "title": "Stopnjevanje SOS",
      "message": "Dogodek SOS / Prisila je še vedno aktiven po {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm sprožen",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Nujni primer SOS aktiven",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Nujni primer SOS aktiven",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Izklop sprejet",
      "message": "Alarm je bil izklopljen z dejanjem v obvestilu."
    },
    "alarm_action_disarm_rejected": {
      "title": "Izklop zavrnjen",
      "message": "Alarma ni bilo mogoče izklopiti z dejanjem v obvestilu."
    },
    "sos_action_clear_accepted": {
      "title": "SOS zaključen",
      "message": "Dogodek SOS je bil zaključen."
    },
    "sos_action_clear_rejected": {
      "title": "Zaključitev SOS zavrnjena",
      "message": "Dogodka SOS ni bilo mogoče zaključiti."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potrjen",
      "message": "Dogodek SOS je bil potrjen. Zaključite ga, ko je nujni primer rešen."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potrditev SOS zavrnjena",
      "message": "Dogodka SOS ni bilo mogoče potrditi."
    },
    "notification_action_expired": {
      "title": "Dejanje poteklo",
      "message": "To dejanje obvestila brez PIN je poteklo. Za trenutno stanje odprite RUBISE Home Alarm."
    },
    "notification_action_no_longer_applies": {
      "title": "Dejanje se ne uporablja več",
      "message": "To dejanje obvestila se ne ujema več s trenutnim stanjem alarma ali dogodka."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm je še vedno sprožen",
      "message": "Alarm je sprožen že {duration_text}. Zadnji senzor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm je še vedno sprožen",
      "message": "Alarm je sprožen že {duration_text}. Zadnji senzor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Dogodek SOS je še vedno aktiven",
      "message": "Dogodek {incident_id} je aktiven že {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Dogodek SOS je še vedno aktiven",
      "message": "Dogodek {incident_id} je aktiven že {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Dogodek SOS je še vedno aktiven",
      "message": "Dogodek {incident_id} je aktiven že {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Dogodek SOS je še vedno aktiven",
      "message": "Dogodek {incident_id} je aktiven že {duration_text}."
    },
    "entry_delay_started": {
      "title": "Zakasnitev vstopa začeta",
      "message": "{sensor_name} je bil odprt, stanje alarma: {alarm_state_label}. Izklopite v roku {remaining_text}, da preprečite alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Zakasnitev vstopa začeta",
      "message": "{sensor_name} je bil odprt, stanje alarma: {alarm_state_label}. Izklopite v roku {remaining_text}, da preprečite alarm."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Izklopljeno med zakasnitvijo vstopa",
      "message": "Alarm je bil izklopljen med zakasnitvijo vstopa."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Izklop v zakasnitvi vstopa zavrnjen",
      "message": "Alarma med zakasnitvijo vstopa ni bilo mogoče izklopiti z dejanjem v obvestilu."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Hitri vklop na voljo",
      "message": "{departure_entity_name} ni več doma. Tapnite za vklop alarma v načinu {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Vklopim alarm?",
      "message": "{rule_name} prosi za vklop alarma v načinu {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm vklopljen: {mode_label}",
      "message": "Alarm je bil ob {time} vklopljen zaradi odhoda telefona; odšli so: {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Zahteva za vklop ni bila uporabljena",
      "message": "Alarm je že vklopljen v načinu {current_mode}. Za zamenjavo načina ga izklopite in znova vklopite."
    },
    "phone_departure_arm_failed": {
      "title": "Vklop ob odhodu ni uspel",
      "message": "Po odhodu ni bilo mogoče zahtevati načina {mode_label}. Razlog: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Vklop ob odhodu preskočen",
      "message": "Profil {profile_name} ni zahteval vklopa. Razlog: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Zahteva za vklop ni bila uporabljena",
      "message": "Alarm je že vklopljen v načinu {current_mode}. Za zamenjavo načina ga izklopite in znova vklopite."
    },
    "sensor_battery_low": {
      "title": "🪫 Šibka baterija",
      "message": "Baterija senzorja {sensor} je šibka"
    },
    "sensor_offline": {
      "title": "📴 Senzor brez povezave",
      "message": "{sensor} je prenehal poročati"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaža senzorja",
      "message": "{sensor} poroča o sabotaži"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena utišana",
      "message": "Sirena je bila utišana. Alarm je še vedno sprožen."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena ni utišana",
      "message": "Sirene ni bilo mogoče utišati z dejanjem v obvestilu."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Vklopljeno z odprtimi senzorji",
      "message": "{sensor} • {mode_label}"
    }
  },
  "hr": {
    "alarm_triggered": {
      "title": "🚨 Alarm se oglasio",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm naoružan",
      "message": "Način: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm naoružan",
      "message": "{user_name} je naoružao alarm · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm razoružan",
      "message": "Sustav razoružan"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm razoružan",
      "message": "{user_name} je razoružao alarm"
    },
    "failed_pin": {
      "title": "⚠️ Neuspješan pokušaj PIN-a",
      "message": "Mogući neovlašteni pristup"
    },
    "locked_out": {
      "title": "🔒 Sustav zaključan",
      "message": "Previše pokušaja. Zaključano na {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / upozorenje o prisili",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Senzor šuti",
      "message": "{sensor} neaktivan {days} dana"
    },
    "sensor_alert": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{sensor} je otkrio aktivnost"
    },
    "sensor_alert_open": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{sensor_name} je otvoren"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{sensor_name} je otkrio pokret"
    },
    "sensor_alert_water": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{sensor_name} je otkrio vodu"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{sensor_name} je otkrio dim"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Upozorenje senzora",
      "message": "{sensor_name} je otkrio plin"
    },
    "sensor_alert_test": {
      "title": "🧪 Probno upozorenje",
      "message": "Test pravila {rule_name}. Alarm nije okinut."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm je još aktivan",
      "message": "Alarm je aktivan već {duration_text}."
    },
    "alarm_escalation": {
      "title": "Eskalacija alarma",
      "message": "Alarm je još aktivan nakon {duration_text}."
    },
    "sos_escalation": {
      "title": "Eskalacija SOS-a",
      "message": "SOS / događaj prisile je još aktivan nakon {duration_text}."
    },
    "duress_escalation": {
      "title": "Eskalacija SOS-a",
      "message": "SOS / događaj prisile je još aktivan nakon {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm se oglasio",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS hitni slučaj aktivan",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS hitni slučaj aktivan",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Razoružavanje prihvaćeno",
      "message": "Alarm je razoružan radnjom iz obavijesti."
    },
    "alarm_action_disarm_rejected": {
      "title": "Razoružavanje odbijeno",
      "message": "Alarm se nije mogao razoružati radnjom iz obavijesti."
    },
    "sos_action_clear_accepted": {
      "title": "SOS zatvoren",
      "message": "SOS događaj je zatvoren."
    },
    "sos_action_clear_rejected": {
      "title": "Zatvaranje SOS-a odbijeno",
      "message": "SOS događaj nije se mogao zatvoriti."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS potvrđen",
      "message": "Primitak SOS događaja je potvrđen. Zatvorite ga kada se hitni slučaj riješi."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Potvrda primitka SOS-a odbijena",
      "message": "Primitak SOS događaja nije se mogao potvrditi."
    },
    "notification_action_expired": {
      "title": "Radnja istekla",
      "message": "Ova radnja obavijesti bez PIN-a je istekla. Otvorite RUBISE Home Alarm za trenutno stanje."
    },
    "notification_action_no_longer_applies": {
      "title": "Radnja više ne vrijedi",
      "message": "Ova radnja obavijesti više ne odgovara trenutnom stanju alarma ili događaja."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm je još okinut",
      "message": "Alarm je okinut već {duration_text}. Zadnji senzor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm je još okinut",
      "message": "Alarm je okinut već {duration_text}. Zadnji senzor: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS događaj je još aktivan",
      "message": "Događaj {incident_id} aktivan je već {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS događaj je još aktivan",
      "message": "Događaj {incident_id} aktivan je već {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS događaj je još aktivan",
      "message": "Događaj {incident_id} aktivan je već {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS događaj je još aktivan",
      "message": "Događaj {incident_id} aktivan je već {duration_text}."
    },
    "entry_delay_started": {
      "title": "Odgoda ulaza započela",
      "message": "{sensor_name} otvoren dok je stanje: {alarm_state_label}. Razoružajte u roku od {remaining_text} kako biste spriječili alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Odgoda ulaza započela",
      "message": "{sensor_name} otvoren dok je stanje: {alarm_state_label}. Razoružajte u roku od {remaining_text} kako biste spriječili alarm."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Razoružano tijekom odgode ulaza",
      "message": "Alarm je razoružan tijekom odgode ulaza."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Razoružavanje u odgodi ulaza odbijeno",
      "message": "Alarm se tijekom odgode ulaza nije mogao razoružati radnjom iz obavijesti."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Brzo naoružavanje dostupno",
      "message": "{departure_entity_name} je napustio kuću. Dodirnite za naoružavanje alarma u načinu {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Naoružati alarm?",
      "message": "{rule_name} traži naoružavanje alarma u načinu {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm naoružan: {mode_label}",
      "message": "Alarm naoružan odlaskom telefona u {time} nakon što je otišao: {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Zahtjev za naoružavanje nije primijenjen",
      "message": "Alarm je već naoružan u načinu {current_mode}. Razoružajte i ponovno naoružajte za promjenu načina."
    },
    "phone_departure_arm_failed": {
      "title": "Naoružavanje pri odlasku neuspješno",
      "message": "Način {mode_label} nije se mogao zatražiti nakon odlaska. Razlog: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Naoružavanje pri odlasku preskočeno",
      "message": "{profile_name} nije zatražio naoružavanje. Razlog: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Zahtjev za naoružavanje nije primijenjen",
      "message": "Alarm je već naoružan u načinu {current_mode}. Razoružajte i ponovno naoružajte za promjenu načina."
    },
    "sensor_battery_low": {
      "title": "🪫 Slaba baterija",
      "message": "Baterija senzora {sensor} je slaba"
    },
    "sensor_offline": {
      "title": "📴 Senzor izvan mreže",
      "message": "{sensor} je prestao javljati"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotaža senzora",
      "message": "{sensor} javlja sabotažu"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirena utišana",
      "message": "Sirena je utišana. Alarm je još okinut."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirena nije utišana",
      "message": "Sirena se nije mogla utišati radnjom iz obavijesti."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Naoružano s otvorenim senzorima",
      "message": "{sensor} • {mode_label}"
    }
  },
  "sr": {
    "alarm_triggered": {
      "title": "🚨 Аларм окинут",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Аларм активиран",
      "message": "Режим: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Аларм активиран",
      "message": "{user_name} је активирао аларм · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Аларм деактивиран",
      "message": "Систем деактивиран"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Аларм деактивиран",
      "message": "{user_name} је деактивирао аларм"
    },
    "failed_pin": {
      "title": "⚠️ Погрешан покушај PIN-а",
      "message": "Могући неовлашћени приступ"
    },
    "locked_out": {
      "title": "🔒 Систем закључан",
      "message": "Превише покушаја. Закључано на {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Упозорење о принуди",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Сензор ћути",
      "message": "{sensor} без активности (дана: {days})"
    },
    "sensor_alert": {
      "title": "⚠️ Упозорење сензора",
      "message": "{sensor} је приметио активност"
    },
    "sensor_alert_open": {
      "title": "⚠️ Упозорење сензора",
      "message": "{sensor_name} је отворен"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Упозорење сензора",
      "message": "{sensor_name} је приметио покрет"
    },
    "sensor_alert_water": {
      "title": "⚠️ Упозорење сензора",
      "message": "{sensor_name} је приметио воду"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Упозорење сензора",
      "message": "{sensor_name} је приметио дим"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Упозорење сензора",
      "message": "{sensor_name} је приметио гас"
    },
    "sensor_alert_test": {
      "title": "🧪 Пробно упозорење",
      "message": "Тест правила {rule_name}. Аларм није окинут."
    },
    "alarm_still_active": {
      "title": "🚨 Аларм је и даље активан",
      "message": "Аларм је активан већ {duration_text}."
    },
    "alarm_escalation": {
      "title": "Ескалација аларма",
      "message": "Аларм је и даље активан након {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS ескалација",
      "message": "SOS / Принуда догађај је и даље активан након {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS ескалација",
      "message": "SOS / Принуда догађај је и даље активан након {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Аларм окинут",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS хитан случај активан",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS хитан случај активан",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Деактивирање прихваћено",
      "message": "Аларм је деактивиран радњом из обавештења."
    },
    "alarm_action_disarm_rejected": {
      "title": "Деактивирање одбијено",
      "message": "Аларм није могао бити деактивиран радњом из обавештења."
    },
    "sos_action_clear_accepted": {
      "title": "SOS уклоњен",
      "message": "SOS догађај је уклоњен."
    },
    "sos_action_clear_rejected": {
      "title": "SOS уклањање одбијено",
      "message": "SOS догађај није могао бити уклоњен."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS потврђен пријем",
      "message": "Пријем SOS догађаја је потврђен. Уклоните га када је хитан случај решен."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS потврда пријема одбијена",
      "message": "Пријем SOS догађаја није могао бити потврђен."
    },
    "notification_action_expired": {
      "title": "Радња истекла",
      "message": "Ова радња обавештења без PIN-а је истекла. Отворите RUBISE Home Alarm за тренутни статус."
    },
    "notification_action_no_longer_applies": {
      "title": "Радња више не важи",
      "message": "Ова радња обавештења више не одговара тренутном стању аларма или догађаја."
    },
    "alarm_still_triggered_reminder": {
      "title": "Аларм је и даље окинут",
      "message": "Аларм је окинут већ {duration_text}. Последњи сензор: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Аларм је и даље окинут",
      "message": "Аларм је окинут већ {duration_text}. Последњи сензор: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS догађај је и даље активан",
      "message": "Догађај {incident_id} је активан већ {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS догађај је и даље активан",
      "message": "Догађај {incident_id} је активан већ {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS догађај је и даље активан",
      "message": "Догађај {incident_id} је активан већ {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS догађај је и даље активан",
      "message": "Догађај {incident_id} је активан већ {duration_text}."
    },
    "entry_delay_started": {
      "title": "Одлагање уласка је почело",
      "message": "{sensor_name} је отворен (стање: {alarm_state_label}). Деактивирајте у року од {remaining_text} да спречите аларм."
    },
    "entry_delay_started_actionable": {
      "title": "Одлагање уласка је почело",
      "message": "{sensor_name} је отворен (стање: {alarm_state_label}). Деактивирајте у року од {remaining_text} да спречите аларм."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Одлагање уласка деактивирано",
      "message": "Упозорење о одлагању уласка је деактивирано."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Деактивирање у одлагању уласка одбијено",
      "message": "Упозорење о одлагању уласка није могло бити деактивирано радњом из обавештења."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Брзо активирање доступно",
      "message": "{departure_entity_name} је напустио зону Home. Додирните да активирате аларм у режиму {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Активирати аларм?",
      "message": "{rule_name} тражи активирање аларма у режиму {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Аларм активиран: {mode_label}",
      "message": "Аларм је активиран одласком телефона у {time} након што су отишли: {departure_subjects}."
    },
    "phone_departure_arm_blocked": {
      "title": "Захтев за активирање није примењен",
      "message": "Аларм је већ активиран у режиму {current_mode}. Деактивирајте и поново активирајте да промените режим."
    },
    "phone_departure_arm_failed": {
      "title": "Активирање при одласку није успело",
      "message": "{mode_label} није могао бити затражен након одласка. Разлог: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Активирање при одласку прескочено",
      "message": "{profile_name} није затражио активирање. Разлог: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Захтев за активирање није примењен",
      "message": "Аларм је већ активиран у режиму {current_mode}. Деактивирајте и поново активирајте да промените режим."
    },
    "sensor_battery_low": {
      "title": "🪫 Слаба батерија",
      "message": "Батерија сензора {sensor} је слаба"
    },
    "sensor_offline": {
      "title": "📴 Сензор ван мреже",
      "message": "{sensor} је престао да извештава"
    },
    "sensor_tamper": {
      "title": "⚠️ Саботажа сензора",
      "message": "{sensor} пријављује саботажу"
    },
    "alarm_action_silence_accepted": {
      "title": "Сирена утишана",
      "message": "Сирена је утишана. Аларм је и даље окинут."
    },
    "alarm_action_silence_rejected": {
      "title": "Сирена није утишана",
      "message": "Сирена није могла бити утишана радњом из обавештења."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Активирано са отвореним сензорима",
      "message": "{sensor} • {mode_label}"
    }
  },
  "zh-Hans": {
    "alarm_triggered": {
      "title": "🚨 警报已触发",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 警报已布防",
      "message": "模式：{mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 警报已布防",
      "message": "{user_name}已布防警报 · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 警报已撤防",
      "message": "系统已撤防"
    },
    "alarm_disarmed_by": {
      "title": "🔓 警报已撤防",
      "message": "{user_name}已撤防警报"
    },
    "failed_pin": {
      "title": "⚠️ PIN 尝试失败",
      "message": "可能存在未经授权的访问"
    },
    "locked_out": {
      "title": "🔒 系统已锁定",
      "message": "尝试次数过多。已锁定{lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS／胁迫警报",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ 传感器静默",
      "message": "{sensor}已不活动{days}天"
    },
    "sensor_alert": {
      "title": "⚠️ 传感器提醒",
      "message": "{sensor}检测到活动"
    },
    "sensor_alert_open": {
      "title": "⚠️ 传感器提醒",
      "message": "{sensor_name}被打开"
    },
    "sensor_alert_motion": {
      "title": "⚠️ 传感器提醒",
      "message": "{sensor_name}检测到移动"
    },
    "sensor_alert_water": {
      "title": "⚠️ 传感器提醒",
      "message": "{sensor_name}检测到水"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ 传感器提醒",
      "message": "{sensor_name}检测到烟雾"
    },
    "sensor_alert_gas": {
      "title": "⚠️ 传感器提醒",
      "message": "{sensor_name}检测到燃气"
    },
    "sensor_alert_test": {
      "title": "🧪 测试提醒",
      "message": "测试{rule_name}。警报未被触发。"
    },
    "alarm_still_active": {
      "title": "🚨 警报仍在进行",
      "message": "警报已持续{duration_text}。"
    },
    "alarm_escalation": {
      "title": "警报升级",
      "message": "经过{duration_text}后，警报仍在进行。"
    },
    "sos_escalation": {
      "title": "SOS 升级",
      "message": "经过{duration_text}后，SOS／胁迫事件仍在进行。"
    },
    "duress_escalation": {
      "title": "SOS 升级",
      "message": "经过{duration_text}后，SOS／胁迫事件仍在进行。"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 警报已触发",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS 紧急情况进行中",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS 紧急情况进行中",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "撤防已接受",
      "message": "已通过通知操作撤防警报。"
    },
    "alarm_action_disarm_rejected": {
      "title": "撤防被拒绝",
      "message": "无法通过通知操作撤防警报。"
    },
    "sos_action_clear_accepted": {
      "title": "SOS 已解除",
      "message": "SOS 事件已解除。"
    },
    "sos_action_clear_rejected": {
      "title": "SOS 解除被拒绝",
      "message": "无法解除该 SOS 事件。"
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS 已确认",
      "message": "SOS 事件已确认。紧急情况解决后，请将其解除。"
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS 确认被拒绝",
      "message": "无法确认该 SOS 事件。"
    },
    "notification_action_expired": {
      "title": "操作已过期",
      "message": "此无需 PIN 的通知操作已过期。请打开 RUBISE Home Alarm 查看当前状态。"
    },
    "notification_action_no_longer_applies": {
      "title": "操作已不再适用",
      "message": "此通知操作与当前的警报或事件状态不再相符。"
    },
    "alarm_still_triggered_reminder": {
      "title": "警报仍处于触发状态",
      "message": "警报已触发{duration_text}。最近的传感器：{sensor}。"
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "警报仍处于触发状态",
      "message": "警报已触发{duration_text}。最近的传感器：{sensor}。"
    },
    "sos_still_active_reminder": {
      "title": "SOS 事件仍在进行",
      "message": "事件 {incident_id} 已持续{duration_text}。"
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS 事件仍在进行",
      "message": "事件 {incident_id} 已持续{duration_text}。"
    },
    "duress_still_active_reminder": {
      "title": "SOS 事件仍在进行",
      "message": "事件 {incident_id} 已持续{duration_text}。"
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS 事件仍在进行",
      "message": "事件 {incident_id} 已持续{duration_text}。"
    },
    "entry_delay_started": {
      "title": "进入延迟已开始",
      "message": "在{alarm_state_label}时，{sensor_name}被打开。请在{remaining_text}内撤防，以避免警报响起。"
    },
    "entry_delay_started_actionable": {
      "title": "进入延迟已开始",
      "message": "在{alarm_state_label}时，{sensor_name}被打开。请在{remaining_text}内撤防，以避免警报响起。"
    },
    "entry_delay_action_disarm_accepted": {
      "title": "进入延迟已撤防",
      "message": "进入延迟警告已撤防。"
    },
    "entry_delay_action_disarm_rejected": {
      "title": "进入延迟撤防被拒绝",
      "message": "无法通过通知操作撤防进入延迟警告。"
    },
    "phone_departure_quick_arm_prompt": {
      "title": "可快速布防",
      "message": "{departure_entity_name}已离开家。点按即可以{mode_label}布防警报。"
    },
    "smart_arm_confirmation": {
      "title": "要布防警报吗？",
      "message": "{rule_name}请求以{mode_label}布防警报。"
    },
    "phone_departure_arm_success": {
      "title": "警报已{mode_label}布防",
      "message": "在{departure_subjects}离开后，已于{time}因手机离开而布防警报。"
    },
    "phone_departure_arm_blocked": {
      "title": "布防请求未应用",
      "message": "警报已处于{current_mode}布防状态。请先撤防，再重新布防以更改模式。"
    },
    "phone_departure_arm_failed": {
      "title": "离开布防失败",
      "message": "离开后无法请求{mode_label}。原因：{reason_label}。"
    },
    "phone_departure_arm_skipped": {
      "title": "离开布防已跳过",
      "message": "{profile_name}没有请求布防。原因：{reason_label}。"
    },
    "arm_request_already_armed": {
      "title": "布防请求未应用",
      "message": "警报已处于{current_mode}布防状态。请先撤防，再重新布防以更改模式。"
    },
    "sensor_battery_low": {
      "title": "🪫 电量低",
      "message": "{sensor}的电量低"
    },
    "sensor_offline": {
      "title": "📴 传感器离线",
      "message": "{sensor}已停止上报"
    },
    "sensor_tamper": {
      "title": "⚠️ 传感器防拆",
      "message": "{sensor}报告被拆动"
    },
    "alarm_action_silence_accepted": {
      "title": "警笛已静音",
      "message": "警笛已静音。警报仍处于触发状态。"
    },
    "alarm_action_silence_rejected": {
      "title": "警笛未能静音",
      "message": "无法通过通知操作将警笛静音。"
    },
    "armed_with_open_sensors": {
      "title": "⚠️ 在传感器打开的情况下布防",
      "message": "{sensor} • {mode_label}"
    }
  },
  "zh-Hant": {
    "alarm_triggered": {
      "title": "🚨 警報已觸發",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 警報已設防",
      "message": "模式：{mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 警報已設防",
      "message": "{user_name}已設防 · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 警報已撤防",
      "message": "系統已撤防"
    },
    "alarm_disarmed_by": {
      "title": "🔓 警報已撤防",
      "message": "{user_name}已將警報撤防"
    },
    "failed_pin": {
      "title": "⚠️ PIN 嘗試失敗",
      "message": "可能有未經授權的存取"
    },
    "locked_out": {
      "title": "🔒 系統已鎖定",
      "message": "嘗試次數過多。已鎖定{lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS／脅迫警示",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ 感測器靜默",
      "message": "{sensor}已閒置{days}天"
    },
    "sensor_alert": {
      "title": "⚠️ 感測器提醒",
      "message": "{sensor}偵測到活動"
    },
    "sensor_alert_open": {
      "title": "⚠️ 感測器提醒",
      "message": "{sensor_name}被開啟"
    },
    "sensor_alert_motion": {
      "title": "⚠️ 感測器提醒",
      "message": "{sensor_name}偵測到移動"
    },
    "sensor_alert_water": {
      "title": "⚠️ 感測器提醒",
      "message": "{sensor_name}偵測到水"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ 感測器提醒",
      "message": "{sensor_name}偵測到煙霧"
    },
    "sensor_alert_gas": {
      "title": "⚠️ 感測器提醒",
      "message": "{sensor_name}偵測到瓦斯"
    },
    "sensor_alert_test": {
      "title": "🧪 測試提醒",
      "message": "{rule_name}的測試。警報沒有被觸發。"
    },
    "alarm_still_active": {
      "title": "🚨 警報仍在進行中",
      "message": "警報已持續{duration_text}。"
    },
    "alarm_escalation": {
      "title": "警報升級",
      "message": "{duration_text}之後，警報仍在進行中。"
    },
    "sos_escalation": {
      "title": "SOS 升級",
      "message": "{duration_text}之後，SOS／脅迫事件仍在進行中。"
    },
    "duress_escalation": {
      "title": "SOS 升級",
      "message": "{duration_text}之後，SOS／脅迫事件仍在進行中。"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 警報已觸發",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS 緊急狀況進行中",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS 緊急狀況進行中",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "撤防已被接受",
      "message": "警報已透過通知動作撤防。"
    },
    "alarm_action_disarm_rejected": {
      "title": "撤防被拒絕",
      "message": "無法透過通知動作將警報撤防。"
    },
    "sos_action_clear_accepted": {
      "title": "SOS 已解除",
      "message": "SOS 事件已解除。"
    },
    "sos_action_clear_rejected": {
      "title": "SOS 解除被拒絕",
      "message": "無法解除 SOS 事件。"
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS 已確認",
      "message": "SOS 事件已確認。緊急狀況解決之後，請將它解除。"
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS 確認被拒絕",
      "message": "無法確認 SOS 事件。"
    },
    "notification_action_expired": {
      "title": "動作已過期",
      "message": "此免 PIN 的通知動作已過期。請開啟 RUBISE Home Alarm 查看目前的狀態。"
    },
    "notification_action_no_longer_applies": {
      "title": "動作已不適用",
      "message": "此通知動作已不符合目前的警報或事件狀態。"
    },
    "alarm_still_triggered_reminder": {
      "title": "警報仍在觸發中",
      "message": "警報已被觸發{duration_text}。最近的感測器：{sensor}。"
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "警報仍在觸發中",
      "message": "警報已被觸發{duration_text}。最近的感測器：{sensor}。"
    },
    "sos_still_active_reminder": {
      "title": "SOS 事件仍在進行中",
      "message": "事件{incident_id}已持續{duration_text}。"
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS 事件仍在進行中",
      "message": "事件{incident_id}已持續{duration_text}。"
    },
    "duress_still_active_reminder": {
      "title": "SOS 事件仍在進行中",
      "message": "事件{incident_id}已持續{duration_text}。"
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS 事件仍在進行中",
      "message": "事件{incident_id}已持續{duration_text}。"
    },
    "entry_delay_started": {
      "title": "進入延遲已開始",
      "message": "{alarm_state_label}期間，{sensor_name}被開啟。請在{remaining_text}內撤防，以避免警報響起。"
    },
    "entry_delay_started_actionable": {
      "title": "進入延遲已開始",
      "message": "{alarm_state_label}期間，{sensor_name}被開啟。請在{remaining_text}內撤防，以避免警報響起。"
    },
    "entry_delay_action_disarm_accepted": {
      "title": "已在進入延遲期間撤防",
      "message": "警報已在進入延遲期間撤防。"
    },
    "entry_delay_action_disarm_rejected": {
      "title": "進入延遲的撤防被拒絕",
      "message": "無法在進入延遲期間透過通知動作撤防。"
    },
    "phone_departure_quick_arm_prompt": {
      "title": "可使用快速設防",
      "message": "{departure_entity_name}已離開家。點擊即可設防：{mode_label}。"
    },
    "smart_arm_confirmation": {
      "title": "要設防嗎？",
      "message": "{rule_name}要求設防：{mode_label}。"
    },
    "phone_departure_arm_success": {
      "title": "警報已設防：{mode_label}",
      "message": "在{departure_subjects}離開之後，於{time}由手機離開完成設防。"
    },
    "phone_departure_arm_blocked": {
      "title": "設防要求未套用",
      "message": "警報已處於設防狀態：{current_mode}。請先撤防再重新設防，以變更模式。"
    },
    "phone_departure_arm_failed": {
      "title": "離開設防失敗",
      "message": "離開之後無法要求{mode_label}。原因：{reason_label}。"
    },
    "phone_departure_arm_skipped": {
      "title": "離開設防已略過",
      "message": "{profile_name}沒有要求設防。原因：{reason_label}。"
    },
    "arm_request_already_armed": {
      "title": "設防要求未套用",
      "message": "警報已處於設防狀態：{current_mode}。請先撤防再重新設防，以變更模式。"
    },
    "sensor_battery_low": {
      "title": "🪫 電量不足",
      "message": "{sensor}電量不足"
    },
    "sensor_offline": {
      "title": "📴 感測器離線",
      "message": "{sensor}已停止回報"
    },
    "sensor_tamper": {
      "title": "⚠️ 感測器被防拆",
      "message": "{sensor}回報被防拆"
    },
    "alarm_action_silence_accepted": {
      "title": "警報器已靜音",
      "message": "警報器已靜音。警報仍處於觸發狀態。"
    },
    "alarm_action_silence_rejected": {
      "title": "警報器未靜音",
      "message": "無法透過通知動作將警報器靜音。"
    },
    "armed_with_open_sensors": {
      "title": "⚠️ 在感測器開啟的情況下設防",
      "message": "{sensor} • {mode_label}"
    }
  },
  "ko": {
    "alarm_triggered": {
      "title": "🚨 경보 발령",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 경비 설정됨",
      "message": "모드: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 경비 설정됨",
      "message": "{user_name}님이 경보를 경비 설정했습니다 · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 경비 해제됨",
      "message": "시스템이 해제되었습니다"
    },
    "alarm_disarmed_by": {
      "title": "🔓 경비 해제됨",
      "message": "{user_name}님이 경보를 해제했습니다"
    },
    "failed_pin": {
      "title": "⚠️ PIN 시도 실패",
      "message": "무단 접근 가능성"
    },
    "locked_out": {
      "title": "🔒 시스템 잠김",
      "message": "시도 횟수가 너무 많습니다. {lockout_text} 동안 잠깁니다"
    },
    "sos_triggered": {
      "title": "SOS / 강요 경보",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ 센서 무응답",
      "message": "{sensor}: {days}일 동안 비활성"
    },
    "sensor_alert": {
      "title": "⚠️ 센서 알림",
      "message": "{sensor}: 활동 감지"
    },
    "sensor_alert_open": {
      "title": "⚠️ 센서 알림",
      "message": "{sensor_name}이(가) 열렸습니다"
    },
    "sensor_alert_motion": {
      "title": "⚠️ 센서 알림",
      "message": "{sensor_name}: 움직임 감지"
    },
    "sensor_alert_water": {
      "title": "⚠️ 센서 알림",
      "message": "{sensor_name}: 물 감지"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ 센서 알림",
      "message": "{sensor_name}: 연기 감지"
    },
    "sensor_alert_gas": {
      "title": "⚠️ 센서 알림",
      "message": "{sensor_name}: 가스 감지"
    },
    "sensor_alert_test": {
      "title": "🧪 테스트 알림",
      "message": "{rule_name} 테스트입니다. 경보는 발령되지 않았습니다."
    },
    "alarm_still_active": {
      "title": "🚨 경보가 계속 활성 중",
      "message": "경보가 {duration_text} 동안 활성 상태입니다."
    },
    "alarm_escalation": {
      "title": "경보 에스컬레이션",
      "message": "{duration_text} 경과 후에도 경보가 계속 활성 상태입니다."
    },
    "sos_escalation": {
      "title": "SOS 에스컬레이션",
      "message": "SOS / 강요 사건이 {duration_text} 경과 후에도 계속 활성 상태입니다."
    },
    "duress_escalation": {
      "title": "SOS 에스컬레이션",
      "message": "SOS / 강요 사건이 {duration_text} 경과 후에도 계속 활성 상태입니다."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 경보 발령",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS 긴급 상황 진행 중",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS 긴급 상황 진행 중",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "경비 해제 수락됨",
      "message": "알림 동작으로 경보가 해제되었습니다."
    },
    "alarm_action_disarm_rejected": {
      "title": "경비 해제 거부됨",
      "message": "알림 동작으로 경보를 해제할 수 없었습니다."
    },
    "sos_action_clear_accepted": {
      "title": "SOS 종료됨",
      "message": "SOS 사건이 종료되었습니다."
    },
    "sos_action_clear_rejected": {
      "title": "SOS 종료 거부됨",
      "message": "SOS 사건을 종료할 수 없었습니다."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS 확인됨",
      "message": "SOS 사건이 확인되었습니다. 긴급 상황이 해결되면 종료하세요."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS 확인 거부됨",
      "message": "SOS 사건을 확인할 수 없었습니다."
    },
    "notification_action_expired": {
      "title": "동작 만료됨",
      "message": "이 PIN 없는 알림 동작이 만료되었습니다. 현재 상태는 RUBISE Home Alarm을 열어 확인하세요."
    },
    "notification_action_no_longer_applies": {
      "title": "동작이 더 이상 적용되지 않음",
      "message": "이 알림 동작은 현재 경보 또는 사건 상태와 더 이상 일치하지 않습니다."
    },
    "alarm_still_triggered_reminder": {
      "title": "경보가 계속 발령 중",
      "message": "경보가 {duration_text} 동안 발령 중입니다. 최근 센서: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "경보가 계속 발령 중",
      "message": "경보가 {duration_text} 동안 발령 중입니다. 최근 센서: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "SOS 사건이 계속 활성 중",
      "message": "사건 {incident_id}: {duration_text} 동안 활성 상태입니다."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS 사건이 계속 활성 중",
      "message": "사건 {incident_id}: {duration_text} 동안 활성 상태입니다."
    },
    "duress_still_active_reminder": {
      "title": "SOS 사건이 계속 활성 중",
      "message": "사건 {incident_id}: {duration_text} 동안 활성 상태입니다."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS 사건이 계속 활성 중",
      "message": "사건 {incident_id}: {duration_text} 동안 활성 상태입니다."
    },
    "entry_delay_started": {
      "title": "진입 지연 시작",
      "message": "{alarm_state_label} 상태에서 {sensor_name}이(가) 열렸습니다. 경보를 막으려면 {remaining_text} 이내에 경비를 해제하세요."
    },
    "entry_delay_started_actionable": {
      "title": "진입 지연 시작",
      "message": "{alarm_state_label} 상태에서 {sensor_name}이(가) 열렸습니다. 경보를 막으려면 {remaining_text} 이내에 경비를 해제하세요."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "진입 지연 해제됨",
      "message": "진입 지연 경고가 해제되었습니다."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "진입 지연 해제 거부됨",
      "message": "알림 동작으로 진입 지연 경고를 해제할 수 없었습니다."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "빠른 경비 사용 가능",
      "message": "{departure_entity_name}: 집을 떠났습니다. 눌러서 {mode_label}(으)로 경비를 설정하세요."
    },
    "smart_arm_confirmation": {
      "title": "경비를 설정할까요?",
      "message": "{rule_name}: {mode_label}(으)로 경비 설정을 요청합니다."
    },
    "phone_departure_arm_success": {
      "title": "경보 {mode_label} 설정됨",
      "message": "{departure_subjects} 외출 후 {time}에 휴대폰 이탈로 경보가 경비 설정되었습니다."
    },
    "phone_departure_arm_blocked": {
      "title": "경비 설정 요청이 적용되지 않음",
      "message": "경보가 이미 {current_mode}(으)로 경비 중입니다. 모드를 바꾸려면 해제한 후 다시 경비를 설정하세요."
    },
    "phone_departure_arm_failed": {
      "title": "이탈 경비 설정 실패",
      "message": "이탈 후 {mode_label}을(를) 요청할 수 없었습니다. 사유: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "이탈 경비 설정 건너뜀",
      "message": "{profile_name}: 경비 설정을 요청하지 않았습니다. 사유: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "경비 설정 요청이 적용되지 않음",
      "message": "경보가 이미 {current_mode}(으)로 경비 중입니다. 모드를 바꾸려면 해제한 후 다시 경비를 설정하세요."
    },
    "sensor_battery_low": {
      "title": "🪫 배터리 부족",
      "message": "{sensor}: 배터리 부족"
    },
    "sensor_offline": {
      "title": "📴 센서 오프라인",
      "message": "{sensor}: 보고가 중단됨"
    },
    "sensor_tamper": {
      "title": "⚠️ 센서 변조",
      "message": "{sensor}: 변조 보고"
    },
    "alarm_action_silence_accepted": {
      "title": "사이렌 꺼짐",
      "message": "사이렌이 꺼졌습니다. 경보는 계속 발령 중입니다."
    },
    "alarm_action_silence_rejected": {
      "title": "사이렌이 꺼지지 않음",
      "message": "알림 동작으로 사이렌을 끌 수 없었습니다."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ 열린 센서가 있는 상태로 경비 설정",
      "message": "{sensor} • {mode_label}"
    }
  },
  "id": {
    "alarm_triggered": {
      "title": "🚨 Alarm Terpicu",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_armed": {
      "title": "🔒 Alarm Siaga",
      "message": "Mode siaga: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm Siaga",
      "message": "{user_name} menyiagakan alarm · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Tidak Siaga",
      "message": "Sistem tidak siaga"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Tidak Siaga",
      "message": "{user_name} mematikan siaga alarm"
    },
    "failed_pin": {
      "title": "⚠️ Percobaan PIN Gagal",
      "message": "Kemungkinan akses tidak sah"
    },
    "locked_out": {
      "title": "🔒 Sistem Terkunci",
      "message": "Terlalu banyak percobaan. Terkunci selama {lockout_text}"
    },
    "sos_triggered": {
      "title": "Peringatan SOS / Paksaan",
      "message": "{trigger} • {mode_label}"
    },
    "sensor_anomaly": {
      "title": "⚠️ Sensor Senyap",
      "message": "{sensor} tidak aktif selama {days} hari"
    },
    "sensor_alert": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{sensor} mendeteksi aktivitas"
    },
    "sensor_alert_open": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{sensor_name} dibuka"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{sensor_name} mendeteksi gerakan"
    },
    "sensor_alert_water": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{sensor_name} mendeteksi air"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{sensor_name} mendeteksi asap"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Peringatan Sensor",
      "message": "{sensor_name} mendeteksi gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Peringatan uji",
      "message": "Uji {rule_name}. Alarm tidak terpicu."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Masih Aktif",
      "message": "Alarm telah aktif selama {duration_text}."
    },
    "alarm_escalation": {
      "title": "Eskalasi alarm",
      "message": "Alarm masih aktif setelah {duration_text}."
    },
    "sos_escalation": {
      "title": "Eskalasi SOS",
      "message": "Insiden SOS / Paksaan masih aktif setelah {duration_text}."
    },
    "duress_escalation": {
      "title": "Eskalasi SOS",
      "message": "Insiden SOS / Paksaan masih aktif setelah {duration_text}."
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarm Terpicu",
      "message": "{sensor} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Darurat SOS aktif",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Darurat SOS aktif",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Matikan siaga diterima",
      "message": "Alarm dimatikan siaganya dari tindakan notifikasi."
    },
    "alarm_action_disarm_rejected": {
      "title": "Matikan siaga ditolak",
      "message": "Alarm tidak dapat dimatikan siaganya dari tindakan notifikasi."
    },
    "sos_action_clear_accepted": {
      "title": "SOS dinormalkan",
      "message": "Insiden SOS dinormalkan."
    },
    "sos_action_clear_rejected": {
      "title": "Pengosongan SOS ditolak",
      "message": "Insiden SOS tidak dapat dinormalkan."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS diakui",
      "message": "Insiden SOS diakui. Normalkan saat keadaan darurat sudah teratasi."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Pengakuan SOS ditolak",
      "message": "Insiden SOS tidak dapat diakui."
    },
    "notification_action_expired": {
      "title": "Tindakan kedaluwarsa",
      "message": "Tindakan notifikasi tanpa PIN ini telah kedaluwarsa. Buka RUBISE Home Alarm untuk status terkini."
    },
    "notification_action_no_longer_applies": {
      "title": "Tindakan tidak lagi berlaku",
      "message": "Tindakan notifikasi ini tidak lagi cocok dengan status alarm atau insiden saat ini."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm masih terpicu",
      "message": "Alarm telah terpicu selama {duration_text}. Sensor terbaru: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm masih terpicu",
      "message": "Alarm telah terpicu selama {duration_text}. Sensor terbaru: {sensor}."
    },
    "sos_still_active_reminder": {
      "title": "Insiden SOS masih aktif",
      "message": "Insiden {incident_id} telah aktif selama {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Insiden SOS masih aktif",
      "message": "Insiden {incident_id} telah aktif selama {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "Insiden SOS masih aktif",
      "message": "Insiden {incident_id} telah aktif selama {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Insiden SOS masih aktif",
      "message": "Insiden {incident_id} telah aktif selama {duration_text}."
    },
    "entry_delay_started": {
      "title": "Jeda masuk dimulai",
      "message": "{sensor_name} dibuka saat {alarm_state_label}. Matikan siaga dalam {remaining_text} untuk mencegah alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Jeda masuk dimulai",
      "message": "{sensor_name} dibuka saat {alarm_state_label}. Matikan siaga dalam {remaining_text} untuk mencegah alarm."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Jeda masuk dimatikan siaganya",
      "message": "Peringatan jeda masuk dimatikan siaganya."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Matikan siaga jeda masuk ditolak",
      "message": "Peringatan jeda masuk tidak dapat dimatikan siaganya dari tindakan notifikasi."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Siaga Cepat tersedia",
      "message": "{departure_entity_name} meninggalkan Rumah. Ketuk untuk menyiagakan alarm dalam {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Siagakan alarm?",
      "message": "{rule_name} meminta untuk menyiagakan alarm dalam {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm siaga {mode_label}",
      "message": "Alarm disiagakan oleh keberangkatan ponsel pada {time} setelah {departure_subjects} pergi."
    },
    "phone_departure_arm_blocked": {
      "title": "Permintaan siaga tidak diterapkan",
      "message": "Alarm sudah siaga dalam {current_mode}. Matikan siaga lalu siagakan ulang untuk mengubah mode."
    },
    "phone_departure_arm_failed": {
      "title": "Siaga keberangkatan gagal",
      "message": "{mode_label} tidak dapat diminta setelah keberangkatan. Alasan: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Siaga keberangkatan dilewati",
      "message": "{profile_name} tidak meminta penyiagaan. Alasan: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Permintaan siaga tidak diterapkan",
      "message": "Alarm sudah siaga dalam {current_mode}. Matikan siaga lalu siagakan ulang untuk mengubah mode."
    },
    "sensor_battery_low": {
      "title": "🪫 Baterai Lemah",
      "message": "Baterai {sensor} lemah"
    },
    "sensor_offline": {
      "title": "📴 Sensor Tidak Terhubung",
      "message": "{sensor} berhenti melapor"
    },
    "sensor_tamper": {
      "title": "⚠️ Sabotase Sensor",
      "message": "{sensor} melaporkan sabotase"
    },
    "alarm_action_silence_accepted": {
      "title": "Sirene dibungkam",
      "message": "Sirene dibungkam. Alarm masih terpicu."
    },
    "alarm_action_silence_rejected": {
      "title": "Sirene tidak dibungkam",
      "message": "Sirene tidak dapat dibungkam dari tindakan notifikasi."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Siaga dengan sensor terbuka",
      "message": "{sensor} • {mode_label}"
    }
  },
  "x-orcish": {
    "alarm_triggered": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{sensor} • {mode_label}"
    },
    "entry_delay_started": {
      "title": "Door's open! Count's on!",
      "message": "{sensor_name} opened while {alarm_state_label}. Stand down within {remaining_text} or da alarm goes off."
    },
    "entry_delay_started_actionable": {
      "title": "Door's open! Count's on!",
      "message": "{sensor_name} opened while {alarm_state_label}. Stand down within {remaining_text} or da alarm goes off."
    },
    "alarm_armed": {
      "title": "🔒 Alarm On Guard",
      "message": "Guard plan: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm On Guard",
      "message": "{user_name} set da alarm · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Disarmed",
      "message": "Alarm disarmed now"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Disarmed",
      "message": "{user_name} disarmed da alarm"
    },
    "failed_pin": {
      "title": "⚠️ Wrong PIN. Who goes dere?",
      "message": "Maybe sum sneak pokin' about"
    },
    "locked_out": {
      "title": "🔒 System Locked",
      "message": "Too many goes. Locked fer {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Duress Alert!",
      "message": "{trigger} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS emergency goin' on",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS emergency goin' on",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Stand down done",
      "message": "Da alarm got disarmed from da shout's button."
    },
    "alarm_action_disarm_rejected": {
      "title": "Stand down refused",
      "message": "Da alarm couldn't be disarmed from da shout's button."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Entry delay stood down",
      "message": "Da entry-delay warnin' got disarmed."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Entry delay stand down refused",
      "message": "Da entry-delay warnin' couldn't be disarmed from da shout's button."
    },
    "sos_action_clear_accepted": {
      "title": "SOS cleared",
      "message": "Da SOS trouble got cleared."
    },
    "sos_action_clear_rejected": {
      "title": "SOS clear refused",
      "message": "Da SOS trouble couldn't be cleared."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS heard",
      "message": "Da SOS trouble got heard. Clear it when da emergency's sorted."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS 'heard ya' refused",
      "message": "Da SOS trouble couldn't be marked as heard."
    },
    "notification_action_expired": {
      "title": "Button gone stale",
      "message": "Dis no-PIN shout button's gone stale. Open RUBISE Home Alarm fer how fings stand now."
    },
    "notification_action_no_longer_applies": {
      "title": "Button don't fit no more",
      "message": "Dis shout button don't match da alarm or trouble no more."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Quick guard ready",
      "message": "{departure_entity_name} left Home. Tap to set da alarm to {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Set da alarm?",
      "message": "{rule_name} wants to set da alarm to {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm on guard: {mode_label}",
      "message": "Alarm set cuz a phone left at {time}, after {departure_subjects} cleared off."
    },
    "phone_departure_arm_blocked": {
      "title": "Guard order not done",
      "message": "Alarm's already on guard in {current_mode}. Stand down an' set again to swap plan."
    },
    "phone_departure_arm_failed": {
      "title": "Guard on leavin' didn't work",
      "message": "{mode_label} couldn't be asked fer after leavin'. Why: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Guard on leavin' skipped",
      "message": "{profile_name} didn't ask fer guard. Why: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Guard order not done",
      "message": "Alarm's already on guard in {current_mode}. Stand down an' set again to swap plan."
    },
    "sensor_anomaly": {
      "title": "⚠️ Snitch Gone Mute",
      "message": "{sensor} quiet fer {days} days"
    },
    "sensor_offline": {
      "title": "📴 Snitch Offline",
      "message": "{sensor} gone quiet"
    },
    "sensor_battery_low": {
      "title": "🪫 Low Battery",
      "message": "{sensor} battery's runnin' low"
    },
    "sensor_tamper": {
      "title": "⚠️ Snitch Tamper",
      "message": "{sensor} says sum git's tamperin'"
    },
    "sensor_alert": {
      "title": "⚠️ Snitch Yell",
      "message": "{sensor} spotted summat movin'"
    },
    "sensor_alert_open": {
      "title": "⚠️ Snitch Yell",
      "message": "{sensor_name} got opened"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Snitch Yell",
      "message": "{sensor_name} spotted motion"
    },
    "sensor_alert_water": {
      "title": "⚠️ Snitch Yell",
      "message": "{sensor_name} found water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Snitch Yell",
      "message": "{sensor_name} smells smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Snitch Yell",
      "message": "{sensor_name} sniffs gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Test shout",
      "message": "Test o' {rule_name}. Da alarm was not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Still Goin'",
      "message": "Da alarm's been goin' fer {duration_text}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm still triggered",
      "message": "Da alarm's been triggered fer {duration_text}. Latest snitch: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm still triggered",
      "message": "Da alarm's been triggered fer {duration_text}. Latest snitch: {sensor}."
    },
    "alarm_escalation": {
      "title": "Alarm gettin' louder",
      "message": "Da alarm's still goin' after {duration_text}."
    },
    "sos_still_active_reminder": {
      "title": "SOS trouble still goin'",
      "message": "Trouble {incident_id} been goin' fer {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS trouble still goin'",
      "message": "Trouble {incident_id} been goin' fer {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS trouble still goin'",
      "message": "Trouble {incident_id} been goin' fer {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS trouble still goin'",
      "message": "Trouble {incident_id} been goin' fer {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS gettin' louder",
      "message": "An SOS / Duress trouble's still goin' after {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS gettin' louder",
      "message": "An SOS / Duress trouble's still goin' after {duration_text}."
    },
    "alarm_action_silence_accepted": {
      "title": "Siren shut up",
      "message": "Da siren got shut up. Da alarm's still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren not shut up",
      "message": "Da siren couldn't be shut up from da shout's button."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Guardin' wiv snitches open",
      "message": "{sensor} • {mode_label}"
    }
  },
  "x-uwu": {
    "alarm_triggered": {
      "title": "🚨 nuuu alarm triggered!!",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 nuuu alarm triggered!!",
      "message": "{sensor} • {mode_label}"
    },
    "entry_delay_started": {
      "title": "entry delay started, hurry!!",
      "message": "psst {sensor_name} opened while {alarm_state_label}! disarm within {remaining_text} or im gonna scream!!"
    },
    "entry_delay_started_actionable": {
      "title": "entry delay started, hurry!!",
      "message": "psst {sensor_name} opened while {alarm_state_label}! disarm within {remaining_text} or im gonna scream!!"
    },
    "alarm_armed": {
      "title": "🔒 alarm armed, im on guard :3",
      "message": "mood: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 alarm armed, im on guard :3",
      "message": "{user_name} armed da alarm hihi · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 alarm disarmed, yay",
      "message": "system disarmed, nap time zzz"
    },
    "alarm_disarmed_by": {
      "title": "🔓 alarm disarmed, yay",
      "message": "{user_name} disarmed da alarm, haii"
    },
    "failed_pin": {
      "title": "⚠️ hey!! wrong PIN",
      "message": "someone sus might be trying to get in 0.o"
    },
    "locked_out": {
      "title": "🔒 system locked, hmph",
      "message": "too many tries!! im locked for {lockout_text} hmph"
    },
    "sos_triggered": {
      "title": "SOS / Duress alert!! help!!",
      "message": "{trigger} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS emergency active!! help pls!!",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS emergency active!! help pls!!",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "okii disarmed hihi",
      "message": "u disarmed da alarm right from da notif, so smart"
    },
    "alarm_action_disarm_rejected": {
      "title": "nuu it didnt disarm!!",
      "message": "i couldnt disarm da alarm from da notif T_T"
    },
    "entry_delay_action_disarm_accepted": {
      "title": "entry delay disarmed, phew",
      "message": "phew, da entry delay is disarmed. welcome home :3"
    },
    "entry_delay_action_disarm_rejected": {
      "title": "nuu entry delay didnt disarm!!",
      "message": "i couldnt disarm da entry delay from da notif T_T hurry!!"
    },
    "sos_action_clear_accepted": {
      "title": "SOS cleared, phew",
      "message": "da SOS incident is cleared, big hugs"
    },
    "sos_action_clear_rejected": {
      "title": "nuu SOS didnt clear!!",
      "message": "i couldnt clear da SOS incident T_T"
    },
    "sos_action_acknowledge_accepted": {
      "title": "someone saw da SOS :3",
      "message": "someone saw da SOS! clear it when da emergency is over n everyones ok"
    },
    "sos_action_acknowledge_rejected": {
      "title": "nuu couldnt mark da SOS as seen!!",
      "message": "da SOS incident couldnt be acknowledged T_T"
    },
    "notification_action_expired": {
      "title": "too slow hehe, it expired",
      "message": "this lil no-PIN button got too old. open RUBISE Home Alarm n see whats up rn"
    },
    "notification_action_no_longer_applies": {
      "title": "this button doesnt work anymore",
      "message": "stuff changed since this notif, so da button doesnt match da alarm or incident anymore"
    },
    "phone_departure_quick_arm_prompt": {
      "title": "quick arm?? pretty pls",
      "message": "{departure_entity_name} left home, byee! tap to arm in {mode_label} :3"
    },
    "smart_arm_confirmation": {
      "title": "arm da alarm? :3",
      "message": "{rule_name} wants to arm in {mode_label} :3"
    },
    "phone_departure_arm_success": {
      "title": "yay alarm armed {mode_label}",
      "message": "armed by phone departure at {time} after {departure_subjects} left. miss u alr"
    },
    "phone_departure_arm_blocked": {
      "title": "uh ohh i didnt arm",
      "message": "im already armed in {current_mode} silly! disarm n arm me again to switch"
    },
    "phone_departure_arm_failed": {
      "title": "nuu departure arming failed!!",
      "message": "couldnt arm {mode_label} after u left T_T bc {reason_label}"
    },
    "phone_departure_arm_skipped": {
      "title": "skipped da departure arming",
      "message": "{profile_name} didnt ask me to arm, bc {reason_label}"
    },
    "arm_request_already_armed": {
      "title": "uh ohh i didnt arm",
      "message": "im already armed in {current_mode} silly! disarm n arm me again to switch"
    },
    "sensor_anomaly": {
      "title": "⚠️ a sensor is too quiet",
      "message": "{sensor} hasnt talked to me in {days} days T_T"
    },
    "sensor_offline": {
      "title": "📴 sensor ran away",
      "message": "{sensor} is offline n wont talk to me T_T"
    },
    "sensor_battery_low": {
      "title": "🪫 low battery, so sleepy",
      "message": "{sensor} battery is low n hungry, feed it pls T_T"
    },
    "sensor_tamper": {
      "title": "⚠️ sensor tamper, hey!!",
      "message": "someones messing w {sensor}!! so rude"
    },
    "sensor_alert": {
      "title": "⚠️ boop, sensor alert",
      "message": "{sensor} noticed smth owo"
    },
    "sensor_alert_open": {
      "title": "⚠️ boop, sensor alert",
      "message": "{sensor_name} was opened owo"
    },
    "sensor_alert_motion": {
      "title": "⚠️ boop, sensor alert",
      "message": "{sensor_name} saw smth moving owo"
    },
    "sensor_alert_water": {
      "title": "⚠️ boop, sensor alert",
      "message": "oh nuu {sensor_name} detected water!!"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ boop, sensor alert",
      "message": "hey hey!! {sensor_name} detected smoke!!"
    },
    "sensor_alert_gas": {
      "title": "⚠️ boop, sensor alert",
      "message": "hey hey!! {sensor_name} detected gas!!"
    },
    "sensor_alert_test": {
      "title": "🧪 just a lil test hihi",
      "message": "testing {rule_name} hihi. da alarm was not triggered, promise"
    },
    "alarm_still_active": {
      "title": "🚨 alarm still active!! >_<",
      "message": "da alarm has been active for {duration_text}!! come look pls"
    },
    "alarm_still_triggered_reminder": {
      "title": "alarm still triggered!! >_<",
      "message": "still triggered after {duration_text}!! last one was {sensor}, pls go look"
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "alarm still triggered!! >_<",
      "message": "still triggered after {duration_text}!! last one was {sensor}, pls go look"
    },
    "alarm_escalation": {
      "title": "alarm escalation!! >_<",
      "message": "da alarm is still active after {duration_text}!! someone help pls"
    },
    "sos_still_active_reminder": {
      "title": "SOS incident still active!!",
      "message": "incident {incident_id} has been active for {duration_text}!! pls check on them"
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS incident still active!!",
      "message": "incident {incident_id} has been active for {duration_text}!! pls check on them"
    },
    "duress_still_active_reminder": {
      "title": "SOS incident still active!!",
      "message": "incident {incident_id} has been active for {duration_text}!! pls check on them"
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS incident still active!!",
      "message": "incident {incident_id} has been active for {duration_text}!! pls check on them"
    },
    "sos_escalation": {
      "title": "SOS escalation!! help pls",
      "message": "an SOS / Duress incident is still active after {duration_text}!! pls help"
    },
    "duress_escalation": {
      "title": "SOS escalation!! help pls",
      "message": "an SOS / Duress incident is still active after {duration_text}!! pls help"
    },
    "alarm_action_silence_accepted": {
      "title": "shhh siren is quiet now",
      "message": "siren is silenced shh, but da alarm is still triggered!!"
    },
    "alarm_action_silence_rejected": {
      "title": "nuu siren is still loud!!",
      "message": "i couldnt silence da siren from da notif T_T my ears"
    },
    "armed_with_open_sensors": {
      "title": "⚠️ armed but smth is open, uh ohh",
      "message": "{sensor} • {mode_label}"
    }
  },
  "x-medieval-peasant": {
    "alarm_triggered": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{sensor} • {mode_label}"
    },
    "entry_delay_started": {
      "title": "Door's open! The count begins!",
      "message": "{sensor_name} opened while {alarm_state_label}. Stand easy within {remaining_text} or the alarm sounds."
    },
    "entry_delay_started_actionable": {
      "title": "Door's open! The count begins!",
      "message": "{sensor_name} opened while {alarm_state_label}. Stand easy within {remaining_text} or the alarm sounds."
    },
    "alarm_armed": {
      "title": "🔒 Alarm On Watch",
      "message": "Watch duty: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm On Watch",
      "message": "{user_name} set the alarm · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Disarmed",
      "message": "The alarm be disarmed"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Disarmed",
      "message": "{user_name} disarmed the alarm"
    },
    "failed_pin": {
      "title": "⚠️ Wrong PIN. Who goes there?",
      "message": "Mayhap a sneak-thief tries the lock"
    },
    "locked_out": {
      "title": "🔒 System Locked",
      "message": "Too many tries. Barred for {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Duress Alert!",
      "message": "{trigger} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS emergency afoot",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS emergency afoot",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Stand easy done",
      "message": "The alarm was disarmed from the crier's button."
    },
    "alarm_action_disarm_rejected": {
      "title": "Stand easy refused",
      "message": "The alarm could not be disarmed from the crier's button."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Door-count stood easy",
      "message": "The entry-delay warning was disarmed."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Door-count stand easy refused",
      "message": "The entry-delay warning could not be disarmed from the crier's button."
    },
    "sos_action_clear_accepted": {
      "title": "SOS cleared",
      "message": "The SOS trouble was cleared."
    },
    "sos_action_clear_rejected": {
      "title": "SOS clearing refused",
      "message": "The SOS trouble could not be cleared."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS heard",
      "message": "The SOS trouble was heard. Clear it when the peril is passed."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS 'heard ye' refused",
      "message": "The SOS trouble could not be marked heard."
    },
    "notification_action_expired": {
      "title": "The button's gone stale",
      "message": "This no-PIN crier's button has gone stale. Open RUBISE Home Alarm to see how things stand."
    },
    "notification_action_no_longer_applies": {
      "title": "Button fits no more",
      "message": "This crier's button no longer matches the alarm or trouble now."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Quick guard ready",
      "message": "{departure_entity_name} left Home. Tap to set the alarm to {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Set the alarm?",
      "message": "{rule_name} asks to set the alarm to {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm on watch: {mode_label}",
      "message": "Alarm set by a phone's leaving at {time}, after {departure_subjects} set off."
    },
    "phone_departure_arm_blocked": {
      "title": "Watch order not done",
      "message": "The alarm's already on watch in {current_mode}. Stand easy an' set again to change duty."
    },
    "phone_departure_arm_failed": {
      "title": "Watch at leaving came to naught",
      "message": "{mode_label} could not be asked for after leaving. Why: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Watch at leaving passed by",
      "message": "{profile_name} did not ask for the watch. Why: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Watch order not done",
      "message": "The alarm's already on watch in {current_mode}. Stand easy an' set again to change duty."
    },
    "sensor_anomaly": {
      "title": "⚠️ Lookout Gone Quiet",
      "message": "{sensor} idle for {days} days"
    },
    "sensor_offline": {
      "title": "📴 Lookout Offline",
      "message": "{sensor} stopped sending word"
    },
    "sensor_battery_low": {
      "title": "🪫 Low Battery",
      "message": "{sensor} battery runs low"
    },
    "sensor_tamper": {
      "title": "⚠️ Lookout Meddled With",
      "message": "{sensor} cries of meddling"
    },
    "sensor_alert": {
      "title": "⚠️ Lookout Holler",
      "message": "{sensor} spied a stirring"
    },
    "sensor_alert_open": {
      "title": "⚠️ Lookout Holler",
      "message": "{sensor_name} was opened"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Lookout Holler",
      "message": "{sensor_name} spied motion"
    },
    "sensor_alert_water": {
      "title": "⚠️ Lookout Holler",
      "message": "{sensor_name} found water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Lookout Holler",
      "message": "{sensor_name} smells smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Lookout Holler",
      "message": "{sensor_name} smells gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Trial holler",
      "message": "Trial of {rule_name}. The alarm was not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Still Ringing",
      "message": "The alarm has been ringing for {duration_text}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm still triggered",
      "message": "The alarm has been triggered for {duration_text}. Latest lookout: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm still triggered",
      "message": "The alarm has been triggered for {duration_text}. Latest lookout: {sensor}."
    },
    "alarm_escalation": {
      "title": "Alarm cries louder",
      "message": "The alarm still rings after {duration_text}."
    },
    "sos_still_active_reminder": {
      "title": "SOS trouble still afoot",
      "message": "Trouble {incident_id} has been afoot for {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS trouble still afoot",
      "message": "Trouble {incident_id} has been afoot for {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS trouble still afoot",
      "message": "Trouble {incident_id} has been afoot for {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS trouble still afoot",
      "message": "Trouble {incident_id} has been afoot for {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS cries louder",
      "message": "An SOS / Duress trouble is still afoot after {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS cries louder",
      "message": "An SOS / Duress trouble is still afoot after {duration_text}."
    },
    "alarm_action_silence_accepted": {
      "title": "Siren hushed",
      "message": "The siren was hushed. The alarm be still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren not hushed",
      "message": "The siren could not be hushed from the crier's button."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ On watch with lookouts open",
      "message": "{sensor} • {mode_label}"
    }
  },
  "x-galactic-wise": {
    "alarm_triggered": {
      "title": "🚨 Triggered, the alarm is",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Triggered, the alarm is",
      "message": "{sensor} • {mode_label}"
    },
    "entry_delay_started": {
      "title": "Begun, the entry delay has",
      "message": "While {alarm_state_label}, {sensor_name} opened. Within {remaining_text} disarm, or sound the alarm will."
    },
    "entry_delay_started_actionable": {
      "title": "Begun, the entry delay has",
      "message": "While {alarm_state_label}, {sensor_name} opened. Within {remaining_text} disarm, or sound the alarm will."
    },
    "alarm_armed": {
      "title": "🔒 Armed, the alarm is",
      "message": "Mode: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Armed, the alarm is",
      "message": "The alarm, {user_name} armed · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Disarmed, the alarm is",
      "message": "Disarmed, the system is"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Disarmed, the alarm is",
      "message": "The alarm, {user_name} disarmed"
    },
    "failed_pin": {
      "title": "⚠️ Failed, the PIN attempt was",
      "message": "Unauthorized access, possible it is"
    },
    "locked_out": {
      "title": "🔒 Locked, the system is",
      "message": "Too many attempts, there were. Locked for {lockout_text} it is"
    },
    "sos_triggered": {
      "title": "SOS / Duress Alert, this is",
      "message": "{trigger} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "Active, an SOS emergency is",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "Active, an SOS emergency is",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Accepted, disarm is",
      "message": "From the notification action, disarmed the alarm was."
    },
    "alarm_action_disarm_rejected": {
      "title": "Rejected, disarm is",
      "message": "From the notification action, disarmed the alarm could not be."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Disarmed, the entry delay is",
      "message": "Disarmed, the entry-delay warning was."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Rejected, the entry delay disarm is",
      "message": "From the notification action, disarmed the entry-delay warning could not be."
    },
    "sos_action_clear_accepted": {
      "title": "Cleared, the SOS is",
      "message": "Cleared, the SOS incident was."
    },
    "sos_action_clear_rejected": {
      "title": "Rejected, the SOS clear is",
      "message": "Cleared, the SOS incident could not be."
    },
    "sos_action_acknowledge_accepted": {
      "title": "Acknowledged, the SOS is",
      "message": "Acknowledged, the SOS incident was. When resolved the emergency is, clear it."
    },
    "sos_action_acknowledge_rejected": {
      "title": "Rejected, the SOS acknowledge is",
      "message": "Acknowledged, the SOS incident could not be."
    },
    "notification_action_expired": {
      "title": "Expired, the action is",
      "message": "Expired, this no-PIN notification action has. For the current status, RUBISE Home Alarm open."
    },
    "notification_action_no_longer_applies": {
      "title": "No longer applies, the action does",
      "message": "The current alarm or incident state, this notification action no longer matches."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Available, Quick Arm is",
      "message": "Home, {departure_entity_name} left. Tap to arm the alarm in {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Arm the alarm, will you?",
      "message": "To arm the alarm in {mode_label}, {rule_name} asks."
    },
    "phone_departure_arm_success": {
      "title": "Armed, the alarm is: {mode_label}",
      "message": "At {time}, by phone departure armed the alarm was, after {departure_subjects} left."
    },
    "phone_departure_arm_blocked": {
      "title": "Not applied, the arm request was",
      "message": "Already armed in {current_mode}, the alarm is. To change mode, disarm and re-arm you must."
    },
    "phone_departure_arm_failed": {
      "title": "Failed, the departure arm has",
      "message": "Requested after departure, {mode_label} could not be. Reason: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Skipped, the departure arm was",
      "message": "Arming, {profile_name} did not request. Reason: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Not applied, the arm request was",
      "message": "Already armed in {current_mode}, the alarm is. To change mode, disarm and re-arm you must."
    },
    "sensor_anomaly": {
      "title": "⚠️ Silent, a sensor is",
      "message": "Inactive for {days} days, {sensor} is"
    },
    "sensor_offline": {
      "title": "📴 Offline, a sensor is",
      "message": "Reporting, {sensor} stopped"
    },
    "sensor_battery_low": {
      "title": "🪫 Low, the battery is",
      "message": "Low, the {sensor} battery is"
    },
    "sensor_tamper": {
      "title": "⚠️ Tampered, a sensor is",
      "message": "Tampering, {sensor} reports"
    },
    "sensor_alert": {
      "title": "⚠️ Sensor Alert",
      "message": "Activity, {sensor} detected"
    },
    "sensor_alert_open": {
      "title": "⚠️ Sensor Alert",
      "message": "Opened, {sensor_name} was"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Sensor Alert",
      "message": "Motion, {sensor_name} detected"
    },
    "sensor_alert_water": {
      "title": "⚠️ Sensor Alert",
      "message": "Water, {sensor_name} detected"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Sensor Alert",
      "message": "Smoke, {sensor_name} detected"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Sensor Alert",
      "message": "Gas, {sensor_name} detected"
    },
    "sensor_alert_test": {
      "title": "🧪 Test alert",
      "message": "A test of {rule_name}, this is. Triggered, the alarm was not."
    },
    "alarm_still_active": {
      "title": "🚨 Active still, the alarm is",
      "message": "Active for {duration_text}, the alarm has been."
    },
    "alarm_still_triggered_reminder": {
      "title": "Triggered still, the alarm is",
      "message": "Triggered for {duration_text}, the alarm has been. Latest sensor: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Triggered still, the alarm is",
      "message": "Triggered for {duration_text}, the alarm has been. Latest sensor: {sensor}."
    },
    "alarm_escalation": {
      "title": "Escalating, the alarm is",
      "message": "Active still after {duration_text}, the alarm is."
    },
    "sos_still_active_reminder": {
      "title": "Active still, the SOS incident is",
      "message": "Active for {duration_text}, incident {incident_id} has been."
    },
    "sos_still_active_reminder_actionable": {
      "title": "Active still, the SOS incident is",
      "message": "Active for {duration_text}, incident {incident_id} has been."
    },
    "duress_still_active_reminder": {
      "title": "Active still, the SOS incident is",
      "message": "Active for {duration_text}, incident {incident_id} has been."
    },
    "duress_still_active_reminder_actionable": {
      "title": "Active still, the SOS incident is",
      "message": "Active for {duration_text}, incident {incident_id} has been."
    },
    "sos_escalation": {
      "title": "Escalating, the SOS is",
      "message": "After {duration_text}, still active an SOS / Duress incident is."
    },
    "duress_escalation": {
      "title": "Escalating, the SOS is",
      "message": "After {duration_text}, still active an SOS / Duress incident is."
    },
    "alarm_action_silence_accepted": {
      "title": "Silenced, the siren is",
      "message": "Silenced, the siren was. Triggered still, the alarm is."
    },
    "alarm_action_silence_rejected": {
      "title": "Not silenced, the siren is",
      "message": "From the notification action, silenced the siren could not be."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armed, with sensors open",
      "message": "{sensor} • {mode_label}"
    }
  },
  "x-shakespearean": {
    "alarm_triggered": {
      "title": "🚨 Peril Bell Hath Rung!",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Peril Bell Hath Rung!",
      "message": "{sensor} • {mode_label}"
    },
    "entry_delay_started": {
      "title": "Final grace hath begun.",
      "message": "{sensor_name} was opened whilst {alarm_state_label}. Disarm within {remaining_text} to stay the alarm."
    },
    "entry_delay_started_actionable": {
      "title": "Final grace hath begun.",
      "message": "{sensor_name} was opened whilst {alarm_state_label}. Disarm within {remaining_text} to stay the alarm."
    },
    "alarm_armed": {
      "title": "🔒 The Watch Standeth Set",
      "message": "Mode: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 The Watch Standeth Set",
      "message": "{user_name} hath set the watch · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 The Watch Is Dismissed",
      "message": "The system standeth disarmed"
    },
    "alarm_disarmed_by": {
      "title": "🔓 The Watch Is Dismissed",
      "message": "{user_name} hath dismissed the watch"
    },
    "failed_pin": {
      "title": "⚠️ False PIN Offered",
      "message": "Some stranger may seek entry"
    },
    "locked_out": {
      "title": "🔒 The System Is Barred",
      "message": "Too many attempts. Thou art barred for {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Duress: A Cry of Peril!",
      "message": "{trigger} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "An SOS emergency is afoot",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "An SOS emergency is afoot",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Thy disarm is accepted",
      "message": "By thy notice, the alarm was disarmed."
    },
    "alarm_action_disarm_rejected": {
      "title": "Thy disarm is refused",
      "message": "By thy notice, the alarm could not be disarmed."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "The entry delay is disarmed",
      "message": "The entry-delay warning is now disarmed."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "The entry delay disarm is refused",
      "message": "By thy notice, the entry-delay warning could not be disarmed."
    },
    "sos_action_clear_accepted": {
      "title": "The SOS is cleared",
      "message": "The peril hath passed: SOS cleared."
    },
    "sos_action_clear_rejected": {
      "title": "The SOS clearing is refused",
      "message": "The SOS incident could not be cleared, alas; the peril remaineth."
    },
    "sos_action_acknowledge_accepted": {
      "title": "The SOS is acknowledged",
      "message": "The SOS incident hath been acknowledged. Clear it when the emergency is resolved."
    },
    "sos_action_acknowledge_rejected": {
      "title": "The SOS acknowledgement is refused",
      "message": "The SOS incident could not be acknowledged, alas; the peril remaineth."
    },
    "notification_action_expired": {
      "title": "The deed hath lapsed",
      "message": "This no-PIN notice hath lapsed. Open RUBISE Home Alarm to learn the present state."
    },
    "notification_action_no_longer_applies": {
      "title": "The deed no longer serveth",
      "message": "This notice doth no longer match the present alarm or incident."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "A swift arming awaiteth thee",
      "message": "{departure_entity_name} hath quit Home. Tap to set the watch in {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Shall the watch be set?",
      "message": "{rule_name} doth ask to set the watch in {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "The watch is set: {mode_label}",
      "message": "The watch was set by a phone's departure at {time}, after {departure_subjects} did quit the house, as thou seest."
    },
    "phone_departure_arm_blocked": {
      "title": "The arming deed was not performed",
      "message": "The watch already standeth in {current_mode}. Disarm and arm anew to change the mode."
    },
    "phone_departure_arm_failed": {
      "title": "The departure arming hath failed",
      "message": "{mode_label} could not be asked after the departure. Reason: {reason_label}. So standeth the chronicle."
    },
    "phone_departure_arm_skipped": {
      "title": "The departure arming was passed over",
      "message": "{profile_name} did not ask for arming. Reason: {reason_label}. So standeth the chronicle."
    },
    "arm_request_already_armed": {
      "title": "The arming deed was not performed",
      "message": "The watch already standeth in {current_mode}. Disarm and arm anew to change the mode."
    },
    "sensor_anomaly": {
      "title": "⚠️ A Watchman Is Mute",
      "message": "{sensor} hath not stirred for {days} days"
    },
    "sensor_offline": {
      "title": "📴 A Watchman Is Gone",
      "message": "{sensor} hath ceased to report"
    },
    "sensor_battery_low": {
      "title": "🪫 The Battery Waneth",
      "message": "The watchman {sensor} runneth low of battery"
    },
    "sensor_tamper": {
      "title": "⚠️ Foul Play Upon a Watchman",
      "message": "{sensor} doth report tampering"
    },
    "sensor_alert": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{sensor} hath marked movement"
    },
    "sensor_alert_open": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{sensor_name} hath been opened"
    },
    "sensor_alert_motion": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{sensor_name} hath marked motion"
    },
    "sensor_alert_water": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{sensor_name} hath found water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{sensor_name} hath found smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ A Watchman Crieth",
      "message": "{sensor_name} hath found gas"
    },
    "sensor_alert_test": {
      "title": "🧪 A rehearsal cry",
      "message": "A rehearsal of {rule_name}. The alarm was not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Peril Bell Yet Soundeth!",
      "message": "The alarm hath been sounding for {duration_text}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Peril bell yet soundeth!",
      "message": "The alarm hath been triggered for {duration_text}. Last watchman to cry: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Peril bell yet soundeth!",
      "message": "The alarm hath been triggered for {duration_text}. Last watchman to cry: {sensor}."
    },
    "alarm_escalation": {
      "title": "The peril groweth",
      "message": "The alarm yet soundeth after {duration_text}."
    },
    "sos_still_active_reminder": {
      "title": "The SOS incident is not yet ended; the peril remaineth",
      "message": "Incident {incident_id} hath been afoot for {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "The SOS incident is not yet ended; the peril remaineth",
      "message": "Incident {incident_id} hath been afoot for {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "The SOS incident is not yet ended; the peril remaineth",
      "message": "Incident {incident_id} hath been afoot for {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "The SOS incident is not yet ended; the peril remaineth",
      "message": "Incident {incident_id} hath been afoot for {duration_text}."
    },
    "sos_escalation": {
      "title": "The SOS cry groweth louder",
      "message": "An SOS / Duress incident is yet afoot after {duration_text}."
    },
    "duress_escalation": {
      "title": "The SOS cry groweth louder",
      "message": "An SOS / Duress incident is yet afoot after {duration_text}."
    },
    "alarm_action_silence_accepted": {
      "title": "The siren is hushed",
      "message": "The siren is hushed, yet the alarm is still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "The siren is not hushed",
      "message": "By thy notice, the siren could not be hushed."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ The Watch Is Set With Portals Open",
      "message": "{sensor} • {mode_label}"
    }
  },
  "x-pirate": {
    "alarm_triggered": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{sensor} • {mode_label}"
    },
    "entry_delay_started": {
      "title": "Entry delay has begun!",
      "message": "{sensor_name} opened while {alarm_state_label}. Disarm within {remaining_text} or the alarm rings!"
    },
    "entry_delay_started_actionable": {
      "title": "Entry delay has begun!",
      "message": "{sensor_name} opened while {alarm_state_label}. Disarm within {remaining_text} or the alarm rings!"
    },
    "alarm_armed": {
      "title": "🔒 Alarm Armed, Hatches Shut",
      "message": "Watch: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarm Armed, Hatches Shut",
      "message": "{user_name} armed the alarm, hatches shut · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Disarmed, Stand Easy",
      "message": "System disarmed, stand easy"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Disarmed, Stand Easy",
      "message": "{user_name} disarmed the alarm, stand easy"
    },
    "failed_pin": {
      "title": "⚠️ Failed PIN Try",
      "message": "Some barnacle may be pryin'"
    },
    "locked_out": {
      "title": "🔒 System Locked in the Brig",
      "message": "Too many tries. Locked for {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Duress mayday!",
      "message": "{trigger} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS mayday! Emergency active",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS mayday! Emergency active",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Disarm done, stand easy",
      "message": "The alarm was disarmed from the parrot button."
    },
    "alarm_action_disarm_rejected": {
      "title": "Disarm turned down",
      "message": "The parrot button couldn't disarm the alarm."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Entry delay stood down",
      "message": "The entry-delay warnin' was disarmed."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Entry delay disarm turned down, matey",
      "message": "The parrot button couldn't disarm the entry-delay warnin'."
    },
    "sos_action_clear_accepted": {
      "title": "SOS stood down",
      "message": "The SOS incident was stood down."
    },
    "sos_action_clear_rejected": {
      "title": "SOS clear rejected",
      "message": "The SOS incident couldn't be cleared."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS heard",
      "message": "The SOS incident was heard. Clear it once the emergency's over."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS heard rejected",
      "message": "The SOS incident couldn't be heard."
    },
    "notification_action_expired": {
      "title": "Button expired",
      "message": "This no-PIN button has expired. Open RUBISE Home Alarm for the latest."
    },
    "notification_action_no_longer_applies": {
      "title": "Button no longer fits",
      "message": "This button no longer fits the current alarm or incident."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Quick Arm ready",
      "message": "{departure_entity_name} left Home. Tap to arm in {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Arm the alarm, matey?",
      "message": "{rule_name} asks to arm in {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarm armed, {mode_label} it is",
      "message": "Alarm armed by phone departure at {time} after {departure_subjects} left, arr."
    },
    "phone_departure_arm_blocked": {
      "title": "Arm ask not done",
      "message": "Already armed in {current_mode}. Disarm and re-arm to change watch."
    },
    "phone_departure_arm_failed": {
      "title": "Departure arm flopped",
      "message": "Couldn't ask for {mode_label} after departure. Why: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Departure arm skipped",
      "message": "{profile_name} didn't ask to arm. Why: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Arm ask not done",
      "message": "Already armed in {current_mode}. Disarm and re-arm to change watch."
    },
    "sensor_anomaly": {
      "title": "⚠️ Snitch Gone Mum",
      "message": "{sensor} quiet for {days} days"
    },
    "sensor_offline": {
      "title": "📴 Snitch Adrift",
      "message": "{sensor} stopped reportin'"
    },
    "sensor_battery_low": {
      "title": "🪫 Low Battery, Feed the Snitch",
      "message": "{sensor} battery be runnin' low"
    },
    "sensor_tamper": {
      "title": "⚠️ Snitch Tamper",
      "message": "{sensor} reports tamperin'"
    },
    "sensor_alert": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{sensor} spotted somethin' stirrin'"
    },
    "sensor_alert_open": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{sensor_name} was flung open"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{sensor_name} spotted motion"
    },
    "sensor_alert_water": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{sensor_name} spotted water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{sensor_name} smelled smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Snitch Squawk!",
      "message": "{sensor_name} sniffed gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Test squawk",
      "message": "Drill of {rule_name}. The alarm was not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Still Ringin'!",
      "message": "The alarm's been on for {duration_text}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm still triggered!",
      "message": "Alarm triggered for {duration_text}. Latest snitch: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm still triggered!",
      "message": "Alarm triggered for {duration_text}. Latest snitch: {sensor}."
    },
    "alarm_escalation": {
      "title": "Alarm raised higher",
      "message": "The alarm's still on after {duration_text}, ye hear?"
    },
    "sos_still_active_reminder": {
      "title": "SOS incident still afoot",
      "message": "Incident {incident_id} be active fer {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS incident still afoot",
      "message": "Incident {incident_id} be active fer {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS incident still afoot",
      "message": "Incident {incident_id} be active fer {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS incident still afoot",
      "message": "Incident {incident_id} be active fer {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS escalation",
      "message": "An SOS / Duress incident be still active after {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS escalation",
      "message": "An SOS / Duress incident be still active after {duration_text}."
    },
    "alarm_action_silence_accepted": {
      "title": "Siren hushed",
      "message": "The siren be hushed. The alarm is still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren not hushed",
      "message": "The parrot button couldn't hush the siren."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armed with snitches open",
      "message": "{sensor} • {mode_label}"
    }
  },
  "x-caveman": {
    "alarm_triggered": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 ALARM TRIGGERED!",
      "message": "{sensor} • {mode_label}"
    },
    "entry_delay_started": {
      "title": "Door open! Count begin!",
      "message": "{sensor_name} open while {alarm_state_label}. Stop guard in {remaining_text} or alarm roar."
    },
    "entry_delay_started_actionable": {
      "title": "Door open! Count begin!",
      "message": "{sensor_name} open while {alarm_state_label}. Stop guard in {remaining_text} or alarm roar."
    },
    "alarm_armed": {
      "title": "🔒 Guard Awake",
      "message": "Guard way: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Guard Awake",
      "message": "{user_name} wake guard · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarm Disarmed. Guard sleep.",
      "message": "Alarm disarmed now"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarm Disarmed. Guard sleep.",
      "message": "{user_name} stop guard"
    },
    "failed_pin": {
      "title": "⚠️ Wrong PIN. Who you?",
      "message": "Maybe stranger at cave"
    },
    "locked_out": {
      "title": "🔒 All Locked",
      "message": "Too many tries. Locked for {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Duress HELP!",
      "message": "{trigger} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS help yell on",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS help yell on",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Stop guard done",
      "message": "Smoke signal button stop guard."
    },
    "alarm_action_disarm_rejected": {
      "title": "Stop guard refused",
      "message": "Smoke signal button could not stop guard."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Come-in wait stopped",
      "message": "Come-in warning stopped."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Come-in wait stop refused",
      "message": "Smoke signal button could not stop come-in warning."
    },
    "sos_action_clear_accepted": {
      "title": "SOS done",
      "message": "SOS trouble done."
    },
    "sos_action_clear_rejected": {
      "title": "SOS wipe refused",
      "message": "SOS trouble could not be wiped."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS heard",
      "message": "SOS trouble heard. Wipe when help done."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS heard refused",
      "message": "SOS trouble could not be heard."
    },
    "notification_action_expired": {
      "title": "Button rotten",
      "message": "This no-PIN button too old. Open RUBISE Home Alarm for fresh news."
    },
    "notification_action_no_longer_applies": {
      "title": "Button no fit no more",
      "message": "This button no longer fit alarm or trouble now."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Quick Guard ready",
      "message": "{departure_entity_name} leave Home. Tap, guard in {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Start guard?",
      "message": "{rule_name} want guard in {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Guard awake {mode_label}",
      "message": "Phone leave wake guard at {time} after {departure_subjects} go."
    },
    "phone_departure_arm_blocked": {
      "title": "Guard ask not done",
      "message": "Alarm already guard in {current_mode}. Stop guard, then guard again to change way."
    },
    "phone_departure_arm_failed": {
      "title": "Leave guard fail",
      "message": "{mode_label} could not be asked after leaving. Why: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Leave guard skipped",
      "message": "{profile_name} not ask to guard. Why: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Guard ask not done",
      "message": "Alarm already guard in {current_mode}. Stop guard, then guard again to change way."
    },
    "sensor_anomaly": {
      "title": "⚠️ Watch Rock Quiet",
      "message": "{sensor} quiet {days} days"
    },
    "sensor_offline": {
      "title": "📴 Watch Rock Lost",
      "message": "{sensor} go quiet"
    },
    "sensor_battery_low": {
      "title": "🪫 Battery Hungry",
      "message": "{sensor} battery hungry"
    },
    "sensor_tamper": {
      "title": "⚠️ Watch Rock Meddled",
      "message": "{sensor} say someone meddle"
    },
    "sensor_alert": {
      "title": "⚠️ Rock Yell",
      "message": "{sensor} see stir"
    },
    "sensor_alert_open": {
      "title": "⚠️ Rock Yell",
      "message": "{sensor_name} got opened"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Rock Yell",
      "message": "{sensor_name} see move"
    },
    "sensor_alert_water": {
      "title": "⚠️ Rock Yell",
      "message": "{sensor_name} find water"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Rock Yell",
      "message": "{sensor_name} smell smoke"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Rock Yell",
      "message": "{sensor_name} sniff gas"
    },
    "sensor_alert_test": {
      "title": "🧪 Test yell",
      "message": "Test of {rule_name}. Alarm not triggered."
    },
    "alarm_still_active": {
      "title": "🚨 Alarm Still Roaring",
      "message": "Alarm roar for {duration_text}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarm still triggered",
      "message": "Alarm triggered for {duration_text}. Last watch rock: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarm still triggered",
      "message": "Alarm triggered for {duration_text}. Last watch rock: {sensor}."
    },
    "alarm_escalation": {
      "title": "Alarm yell louder",
      "message": "Alarm still on after {duration_text}."
    },
    "sos_still_active_reminder": {
      "title": "SOS trouble still on",
      "message": "Trouble {incident_id} on for {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS trouble still on",
      "message": "Trouble {incident_id} on for {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS trouble still on",
      "message": "Trouble {incident_id} on for {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS trouble still on",
      "message": "Trouble {incident_id} on for {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS yell louder",
      "message": "SOS / Duress trouble still on after {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS yell louder",
      "message": "SOS / Duress trouble still on after {duration_text}."
    },
    "alarm_action_silence_accepted": {
      "title": "Siren hushed",
      "message": "Siren hushed. Alarm still triggered."
    },
    "alarm_action_silence_rejected": {
      "title": "Siren not hushed",
      "message": "Smoke signal button could not hush siren."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Guard, watch rocks open",
      "message": "{sensor} • {mode_label}"
    }
  },
  "x-pig-latin": {
    "alarm_triggered": {
      "title": "🚨 Alarmway Iggeredtray",
      "message": "{sensor} • {mode_label}"
    },
    "alarm_triggered_actionable": {
      "title": "🚨 Alarmway Iggeredtray",
      "message": "{sensor} • {mode_label}"
    },
    "entry_delay_started": {
      "title": "Entryway elayday artedstay",
      "message": "{sensor_name} openedway ilewhay {alarm_state_label}. Isarmday ithinway {remaining_text} to eventpray ethay alarmway."
    },
    "entry_delay_started_actionable": {
      "title": "Entryway elayday artedstay",
      "message": "{sensor_name} openedway ilewhay {alarm_state_label}. Isarmday ithinway {remaining_text} to eventpray ethay alarmway."
    },
    "alarm_armed": {
      "title": "🔒 Alarmway Armedway",
      "message": "Odemay: {mode_label}"
    },
    "alarm_armed_by": {
      "title": "🔒 Alarmway Armedway",
      "message": "{user_name} armedway ethay alarmway · {mode_label}"
    },
    "alarm_disarmed": {
      "title": "🔓 Alarmway Isarmedday",
      "message": "Ystemsay isarmedday"
    },
    "alarm_disarmed_by": {
      "title": "🔓 Alarmway Isarmedday",
      "message": "{user_name} isarmedday ethay alarmway"
    },
    "failed_pin": {
      "title": "⚠️ Ailedfay PIN Attemptway",
      "message": "Ossiblepay unauthorizedway accessway"
    },
    "locked_out": {
      "title": "🔒 Ystemsay Ockedlay",
      "message": "Ootay anymay attemptsway. Ockedlay orfay {lockout_text}"
    },
    "sos_triggered": {
      "title": "SOS / Duress Alertway",
      "message": "{trigger} • {mode_label}"
    },
    "sos_incident_created_actionable": {
      "title": "SOS emergencyway activeway",
      "message": "{trigger} • {source_label}"
    },
    "duress_incident_created_actionable": {
      "title": "SOS emergencyway activeway",
      "message": "{trigger} • {source_label}"
    },
    "notification_action_result": {
      "title": "RUBISE Home Alarm",
      "message": "{state_label}"
    },
    "alarm_action_disarm_accepted": {
      "title": "Isarmday acceptedway",
      "message": "Ethay alarmway asway isarmedday omfray ethay otificationnay actionway."
    },
    "alarm_action_disarm_rejected": {
      "title": "Isarmday ejectedray",
      "message": "Ethay alarmway ouldcay otnay be isarmedday omfray ethay otificationnay actionway."
    },
    "entry_delay_action_disarm_accepted": {
      "title": "Entryway elayday isarmedday",
      "message": "Ethay entry-delayway arningway asway isarmedday."
    },
    "entry_delay_action_disarm_rejected": {
      "title": "Entryway elayday isarmday ejectedray",
      "message": "Ethay entry-delayway arningway ouldcay otnay be isarmedday omfray ethay otificationnay actionway."
    },
    "sos_action_clear_accepted": {
      "title": "SOS earedclay",
      "message": "Ethay SOS incidentway asway earedclay."
    },
    "sos_action_clear_rejected": {
      "title": "SOS earclay ejectedray",
      "message": "Ethay SOS incidentway ouldcay otnay be earedclay."
    },
    "sos_action_acknowledge_accepted": {
      "title": "SOS acknowledgedway",
      "message": "Ethay SOS incidentway asway acknowledgedway. Earclay it enwhay ethay emergencyway is esolvedray."
    },
    "sos_action_acknowledge_rejected": {
      "title": "SOS acknowledgeway ejectedray",
      "message": "Ethay SOS incidentway ouldcay otnay be acknowledgedway."
    },
    "notification_action_expired": {
      "title": "Actionway expiredway",
      "message": "Isthay no-PIN otificationnay actionway ashay expiredway. Openway RUBISE Home Alarm orfay ethay urrentcay atusstay."
    },
    "notification_action_no_longer_applies": {
      "title": "Actionway no ongerlay appliesway",
      "message": "Isthay otificationnay actionway no ongerlay atchesmay ethay urrentcay alarmway or incidentway atestay."
    },
    "phone_departure_quick_arm_prompt": {
      "title": "Ickquay Armway availableway",
      "message": "{departure_entity_name} eftlay Omehay. Aptay to armway ethay alarmway in {mode_label}."
    },
    "smart_arm_confirmation": {
      "title": "Armway ethay alarmway?",
      "message": "{rule_name} asksway otay armway ethay alarmway in {mode_label}."
    },
    "phone_departure_arm_success": {
      "title": "Alarmway armedway {mode_label}",
      "message": "Alarmway armedway by onephay epartureday at {time} afterway {departure_subjects} eftlay."
    },
    "phone_departure_arm_blocked": {
      "title": "Armway equestray otnay appliedway",
      "message": "Ethay alarmway is alreadyway armedway in {current_mode}. Isarmday andway e-armray to angechay odemay."
    },
    "phone_departure_arm_failed": {
      "title": "Epartureday armway ailedfay",
      "message": "{mode_label} ouldcay otnay be equestedray afterway epartureday. Easonray: {reason_label}."
    },
    "phone_departure_arm_skipped": {
      "title": "Epartureday armway ippedskay",
      "message": "{profile_name} idday otnay equestray armingway. Easonray: {reason_label}."
    },
    "arm_request_already_armed": {
      "title": "Armway equestray otnay appliedway",
      "message": "Ethay alarmway is alreadyway armedway in {current_mode}. Isarmday andway e-armray to angechay odemay."
    },
    "sensor_anomaly": {
      "title": "⚠️ Ensorsay Ilentsay",
      "message": "{sensor} inactiveway orfay {days} aysday"
    },
    "sensor_offline": {
      "title": "📴 Ensorsay Offlineway",
      "message": "{sensor} oppedstay eportingray"
    },
    "sensor_battery_low": {
      "title": "🪫 Owlay Atterybay",
      "message": "{sensor} atterybay is owlay"
    },
    "sensor_tamper": {
      "title": "⚠️ Ensorsay Ampertay",
      "message": "{sensor} eportsray amperingtay"
    },
    "sensor_alert": {
      "title": "⚠️ Ensorsay Alertway",
      "message": "{sensor} etectedday activityway"
    },
    "sensor_alert_open": {
      "title": "⚠️ Ensorsay Alertway",
      "message": "{sensor_name} asway openedway"
    },
    "sensor_alert_motion": {
      "title": "⚠️ Ensorsay Alertway",
      "message": "{sensor_name} etectedday otionmay"
    },
    "sensor_alert_water": {
      "title": "⚠️ Ensorsay Alertway",
      "message": "{sensor_name} etectedday aterway"
    },
    "sensor_alert_smoke": {
      "title": "⚠️ Ensorsay Alertway",
      "message": "{sensor_name} etectedday okesmay"
    },
    "sensor_alert_gas": {
      "title": "⚠️ Ensorsay Alertway",
      "message": "{sensor_name} etectedday asgay"
    },
    "sensor_alert_test": {
      "title": "🧪 Esttay alertway",
      "message": "Esttay of {rule_name}. Ethay alarmway asway otnay iggeredtray."
    },
    "alarm_still_active": {
      "title": "🚨 Alarmway Illstay Activeway",
      "message": "Ethay alarmway ashay eenbay activeway orfay {duration_text}."
    },
    "alarm_still_triggered_reminder": {
      "title": "Alarmway illstay iggeredtray",
      "message": "Ethay alarmway ashay eenbay iggeredtray orfay {duration_text}. Atestlay ensorsay: {sensor}."
    },
    "alarm_still_triggered_reminder_actionable": {
      "title": "Alarmway illstay iggeredtray",
      "message": "Ethay alarmway ashay eenbay iggeredtray orfay {duration_text}. Atestlay ensorsay: {sensor}."
    },
    "alarm_escalation": {
      "title": "Alarmway escalationway",
      "message": "Ethay alarmway is illstay activeway afterway {duration_text}."
    },
    "sos_still_active_reminder": {
      "title": "SOS incidentway illstay activeway",
      "message": "Incidentway {incident_id} ashay eenbay activeway orfay {duration_text}."
    },
    "sos_still_active_reminder_actionable": {
      "title": "SOS incidentway illstay activeway",
      "message": "Incidentway {incident_id} ashay eenbay activeway orfay {duration_text}."
    },
    "duress_still_active_reminder": {
      "title": "SOS incidentway illstay activeway",
      "message": "Incidentway {incident_id} ashay eenbay activeway orfay {duration_text}."
    },
    "duress_still_active_reminder_actionable": {
      "title": "SOS incidentway illstay activeway",
      "message": "Incidentway {incident_id} ashay eenbay activeway orfay {duration_text}."
    },
    "sos_escalation": {
      "title": "SOS escalationway",
      "message": "An SOS / Duress incidentway is illstay activeway afterway {duration_text}."
    },
    "duress_escalation": {
      "title": "SOS escalationway",
      "message": "An SOS / Duress incidentway is illstay activeway afterway {duration_text}."
    },
    "alarm_action_silence_accepted": {
      "title": "Irensay ilencedsay",
      "message": "Ethay irensay asway ilencedsay. Ethay alarmway isway illstay iggeredtray."
    },
    "alarm_action_silence_rejected": {
      "title": "Irensay otnay ilencedsay",
      "message": "Ethay irensay ouldcay otnay ebay ilencedsay omfray ethay otificationnay actionway."
    },
    "armed_with_open_sensors": {
      "title": "⚠️ Armedway ithway ensorssay openway",
      "message": "{sensor} • {mode_label}"
    }
  }
}

for _lang, _templates in _NOTIFICATION_MESSAGE_OVERRIDES.items():
    MESSAGES.setdefault(_lang, {}).update(_templates)


_ESCALATION_MESSAGE_DEFAULTS = {
    "alarm_escalation": {
        "title": "Alarm escalation",
        "message": "The alarm is still active after {duration_text}.",
    },
    "sos_escalation": {
        "title": "SOS escalation",
        "message": "An SOS / Duress incident is still active after {duration_text}.",
    },
    "duress_escalation": {
        "title": "Duress escalation",
        "message": "A duress incident is still active after {duration_text}.",
    },
}
for _lang in SUPPORTED_NOTIFICATION_LANGUAGES:
    MESSAGES.setdefault(_lang, {})
    for _event_id, _template in _ESCALATION_MESSAGE_DEFAULTS.items():
        MESSAGES[_lang].setdefault(_event_id, dict(_template))

_ACTIONABLE_MESSAGE_DEFAULTS = {
    "alarm_triggered_actionable": {
        "title": "🚨 Alarm Triggered",
        "message": "{sensor} • {mode_label}",
    },
    "sos_incident_created_actionable": {
        "title": "SOS emergency active",
        "message": "{trigger} • {source_label}",
    },
    "duress_incident_created_actionable": {
        "title": "Duress incident active",
        "message": "{trigger} • {source_label}",
    },
    "notification_action_result": {
        "title": "RUBISE Home Alarm",
        "message": "{state_label}",
    },
    "alarm_action_disarm_accepted": {
        "title": "Disarm accepted",
        "message": "The alarm disarm action was accepted.",
    },
    "alarm_action_disarm_rejected": {
        "title": "Disarm rejected",
        "message": "The alarm disarm action was rejected.",
    },
    "sos_action_clear_accepted": {
        "title": "SOS cleared",
        "message": "The {incident_type_label} incident was cleared.",
    },
    "sos_action_clear_rejected": {
        "title": "SOS clear rejected",
        "message": "The {incident_type_label} incident could not be cleared.",
    },
    "sos_action_acknowledge_accepted": {
        "title": "SOS acknowledged",
        "message": "The {incident_type_label} incident was acknowledged. Clearing is still required to resolve it.",
    },
    "sos_action_acknowledge_rejected": {
        "title": "SOS acknowledge rejected",
        "message": "The {incident_type_label} incident could not be acknowledged.",
    },
    "notification_action_expired": {
        "title": "Action expired",
        "message": "That notification action has expired.",
    },
    "notification_action_no_longer_applies": {
        "title": "Action no longer applies",
        "message": "That notification action no longer applies.",
    },
}
for _lang in SUPPORTED_NOTIFICATION_LANGUAGES:
    MESSAGES.setdefault(_lang, {})
    for _event_id, _template in _ACTIONABLE_MESSAGE_DEFAULTS.items():
        MESSAGES[_lang].setdefault(_event_id, dict(_template))


# Sent only to the absent person's own phones. {absence_until_text} already
# includes "until" (see _ABSENCE_UNTIL_FORMATS). Kept outside the generated
# mirror above so a catalog sync does not drop it; a synced catalog entry wins.
# Fun styles fall back to English.
_ABSENCE_NOTICE_MESSAGES: dict[str, dict[str, tuple[str, str, str, str]]] = {
    # language: (started title, started message, ended title, ended message)
    "en": ("You're marked Absent", "Alarm alerts are paused {absence_until_text}. SOS alerts still reach you.",
           "Welcome back", "Alarm alerts are on again."),
    "fr": ("Votre absence est enregistrée",
           "Les alertes de l'alarme sont suspendues {absence_until_text}. Les alertes SOS vous parviennent toujours.",
           "Bon retour", "Les alertes de l'alarme sont de nouveau actives."),
    "es": ("Estás en modo Ausente",
           "Las alertas de alarma están en pausa {absence_until_text}. Las alertas SOS te siguen llegando.",
           "Te damos la bienvenida de nuevo", "Las alertas de alarma vuelven a estar activas."),
    "pt-PT": ("Está em modo Ausente",
              "Os alertas de alarme estão em pausa {absence_until_text}. Os alertas SOS continuam a chegar-lhe.",
              "Bom regresso", "Os alertas de alarme estão novamente ativos."),
    "pt-BR": ("Você está no modo Ausente",
              "Os alertas de alarme estão pausados {absence_until_text}. Os alertas de SOS continuam chegando para você.",
              "Que bom ter você de volta", "Os alertas de alarme estão ativos novamente."),
    "it": ("Sei in modalità Assente",
           "Gli avvisi di allarme sono in pausa {absence_until_text}. Gli avvisi SOS ti arrivano comunque.",
           "Assenza terminata", "Gli avvisi di allarme sono di nuovo attivi."),
    "de": ("Du bist als abwesend markiert",
           "Alarmmeldungen sind {absence_until_text} pausiert. SOS-Meldungen erreichen dich weiterhin.",
           "Willkommen zurück", "Alarmmeldungen sind wieder aktiv."),
    "nl": ("Je staat op afwezig",
           "Alarmmeldingen zijn {absence_until_text} gepauzeerd. SOS-meldingen bereiken je nog steeds.",
           "Welkom terug", "Alarmmeldingen staan weer aan."),
    "ru": ("Ваш статус: «Отсутствует»",
           "Тревожные уведомления приостановлены {absence_until_text}. SOS-уведомления по-прежнему приходят вам.",
           "С возвращением", "Тревожные уведомления снова включены."),
    "ja": ("不在に設定されています",
           "{absence_until_text}アラーム通知を一時停止します。SOS通知は引き続き届きます。",
           "おかえりなさい", "アラーム通知を再開しました。"),
    "pl": ("Masz status: nieobecność",
           "Powiadomienia alarmowe są wstrzymane {absence_until_text}. Powiadomienia SOS nadal do Ciebie docierają.",
           "Witaj z powrotem", "Powiadomienia alarmowe są znowu włączone."),
    "cs": ("Máte nastavenou nepřítomnost",
           "Upozornění alarmu jsou pozastavena {absence_until_text}. Upozornění SOS vám budou chodit dál.",
           "Vítejte zpět", "Upozornění alarmu jsou znovu zapnutá."),
    "ro": ("Ai statusul Absent",
           "Alertele de alarmă sunt întrerupte {absence_until_text}. Alertele SOS îți vor ajunge în continuare.",
           "Bine ai revenit", "Alertele de alarmă sunt din nou active."),
    "uk": ("У вас позначено відсутність",
           "Сповіщення про тривогу призупинено {absence_until_text}. SOS-сповіщення й надалі надходять вам.",
           "З поверненням", "Сповіщення про тривогу знову ввімкнено."),
    "tr": ("Uzakta olarak işaretlendiniz",
           "Alarm uyarıları {absence_until_text} duraklatıldı. SOS uyarıları size ulaşmaya devam eder.",
           "Tekrar hoş geldiniz", "Alarm uyarıları yeniden açık."),
    "el": ("Η κατάστασή σας: Απουσία",
           "Οι ειδοποιήσεις συναγερμού έχουν τεθεί σε παύση {absence_until_text}. "
           "Οι ειδοποιήσεις SOS εξακολουθούν να σας φτάνουν.",
           "Καλώς ήρθατε πίσω", "Οι ειδοποιήσεις συναγερμού είναι ξανά ενεργές."),
    "sv": ("Du är markerad som frånvarande",
           "Larmnotiser är pausade {absence_until_text}. SOS-notiser når dig fortfarande.",
           "Välkommen tillbaka", "Larmnotiser är på igen."),
    "nb": ("Du er markert som fraværende",
           "Alarmvarsler er satt på pause {absence_until_text}. SOS-varsler når deg fortsatt.",
           "Velkommen tilbake", "Alarmvarsler er på igjen."),
    "da": ("Du er markeret som fraværende",
           "Alarmnotifikationer er sat på pause {absence_until_text}. SOS-notifikationer når dig stadig.",
           "Velkommen tilbage", "Alarmnotifikationer er slået til igen."),
    "fi": ("Sinut on merkitty poissaolevaksi",
           "Hälytysilmoitukset ovat tauolla {absence_until_text}. SOS-ilmoitukset tavoittavat sinut edelleen.",
           "Tervetuloa takaisin", "Hälytysilmoitukset ovat taas päällä."),
    "hu": ("Távollévőként vagy megjelölve",
           "A riasztási értesítések {absence_until_text} szünetelnek. Az SOS-értesítések továbbra is eljutnak hozzád.",
           "Örülünk, hogy visszatértél", "A riasztási értesítések újra be vannak kapcsolva."),
    "sk": ("Máte nastavenú neprítomnosť",
           "Upozornenia alarmu sú pozastavené {absence_until_text}. Upozornenia SOS vám budú chodiť naďalej.",
           "Vitajte späť", "Upozornenia alarmu sú opäť zapnuté."),
    "sl": ("Označeni ste kot odsotni",
           "Opozorila alarma so začasno ustavljena {absence_until_text}. Opozorila SOS vas še vedno dosežejo.",
           "Dobrodošli nazaj", "Opozorila alarma so znova vklopljena."),
    "hr": ("Postavljena ti je odsutnost",
           "Obavijesti alarma pauzirane su {absence_until_text}. SOS obavijesti i dalje ti stižu.",
           "Odsutnost je završena", "Obavijesti alarma ponovno su uključene."),
    "sr": ("Имате подешено одсуство",
           "Упозорења о аларму су паузирана {absence_until_text}. SOS упозорења и даље стижу до вас.",
           "Одсуство је завршено", "Упозорења о аларму су поново укључена."),
    "zh-Hans": ("您已设为离开状态", "{absence_until_text}，报警通知已暂停。SOS 通知仍会发送给您。",
                "欢迎回来", "报警通知已重新开启。"),
    "zh-Hant": ("您已設為離開狀態", "{absence_until_text}，警報通知已暫停。SOS 通知仍會傳送給您。",
                "歡迎回來", "警報通知已重新開啟。"),
    "ko": ("부재 상태로 설정되었습니다", "{absence_until_text} 알람 알림이 일시 중지됩니다. SOS 알림은 계속 받습니다.",
           "다시 오신 것을 환영합니다", "알람 알림이 다시 켜졌습니다."),
    "id": ("Anda ditandai Tidak Hadir",
           "Peringatan alarm dijeda {absence_until_text}. Peringatan SOS tetap sampai kepada Anda.",
           "Selamat datang kembali", "Peringatan alarm aktif kembali."),
}
for _lang, (_started_title, _started_message, _ended_title, _ended_message) in _ABSENCE_NOTICE_MESSAGES.items():
    MESSAGES.setdefault(_lang, {})
    MESSAGES[_lang].setdefault("user_absence_started", {"title": _started_title, "message": _started_message})
    MESSAGES[_lang].setdefault("user_absence_ended", {"title": _ended_title, "message": _ended_message})


# Tells administrators that a tag was used, if they asked for that. The names
# stand on their own, so they never have to fit a sentence, and a phone that
# hides names still has the title.
_TAG_USED_TITLES: dict[str, str] = {
    "en": "Tag used",
    "fr": "Badge utilisé",
    "es": "Etiqueta usada",
    "pt-PT": "Etiqueta usada",
    "pt-BR": "Tag usada",
    "it": "Tag usato",
    "de": "Tag benutzt",
    "nl": "Tag gebruikt",
    "ru": "Использована метка",
    "ja": "タグの使用",
    "pl": "Użyto tagu",
    "cs": "Použitý štítek",
    "ro": "Etichetă folosită",
    "uk": "Використано мітку",
    "tr": "Etiket kullanıldı",
    "el": "Χρήση ετικέτας",
    "sv": "Taggen användes",
    "nb": "Brikke brukt",
    "da": "Tag brugt",
    "fi": "Tunnistetta käytettiin",
    "hu": "Címke használva",
    "sk": "Použitý štítok",
    "sl": "Uporabljena oznaka",
    "hr": "Korištena oznaka",
    "sr": "Коришћена ознака",
    "zh-Hans": "标签已使用",
    "zh-Hant": "標籤已使用",
    "ko": "태그 사용됨",
    "id": "Tag digunakan",
}
for _lang, _tag_title in _TAG_USED_TITLES.items():
    MESSAGES.setdefault(_lang, {})
    MESSAGES[_lang].setdefault("tag_used", {"title": _tag_title, "message": "{tag_name} · {tag_source}"})


_NOTIFICATION_ENUM_LABELS: dict[str, dict[str, dict[str, str]]] = {
  "en": {
    "mode_states": {
      "disarmed": "Disarmed",
      "armed_home": "Armed home",
      "armed_away": "Armed away",
      "armed_night": "Armed night",
      "armed_vacation": "Armed vacation",
      "armed_custom_bypass": "Armed custom bypass",
      "triggered": "Triggered",
      "pending": "Pending",
      "arming": "Arming",
      "arming_home": "Arming home",
      "arming_away": "Arming away",
      "sos_triggered": "SOS / Duress triggered",
      "sos_cleared": "SOS / Duress cleared"
    },
    "modes": {
      "disarmed": "Disarmed",
      "armed_home": "Home",
      "armed_away": "Away",
      "armed_night": "Night",
      "armed_vacation": "Vacation",
      "armed_custom_bypass": "Custom bypass",
      "triggered": "Triggered",
      "pending": "Pending",
      "arming": "Arming",
      "arming_home": "Arming home",
      "arming_away": "Arming away",
      "sos_triggered": "SOS / Duress triggered",
      "sos_cleared": "SOS / Duress cleared"
    },
    "severity": {
      "info": "Info",
      "warning": "Warning",
      "critical": "Critical",
      "emergency": "Emergency"
    },
    "sensor_types": {
      "door": "Door",
      "contact": "Contact",
      "window": "Window",
      "pir": "Motion (PIR)",
      "motion": "Motion",
      "rf": "RF Signal",
      "remote": "Remote / Button",
      "vibration": "Vibration",
      "smoke": "Smoke",
      "co": "Carbon monoxide",
      "water": "Water",
      "unknown": "Unknown",
      "camera": "Camera",
      "garage_door": "Garage door",
      "garage": "Garage door",
      "opening": "Opening",
      "laser": "Laser beam",
      "glass_break": "Glass break",
      "tamper": "Tamper",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Occupancy",
      "presence": "Presence",
      "heat": "Heat",
      "sound": "Sound",
      "safety": "Safety"
    },
    "actions": {
      "arm_home": "Arm home",
      "arm_away": "Arm away",
      "arm_night": "Arm night",
      "arm_vacation": "Arm vacation",
      "arm_custom_bypass": "Arm custom bypass",
      "disarm": "Disarm",
      "clear": "Clear",
      "enter": "Enter",
      "backspace": "Backspace",
      "history": "History",
      "guided_test": "Run guided alarm test"
    },
    "results": {
      "ok": "OK",
      "success": "Success",
      "failure": "Failure",
      "failed": "Failed",
      "error": "Error",
      "accepted": "Accepted",
      "rejected": "Rejected",
      "expired": "Expired",
      "cancelled": "Cancelled",
      "canceled": "Canceled",
      "no_longer_applies": "No longer applies"
    },
    "reasons": {
      "invalid_pin": "Invalid PIN",
      "pin_required": "PIN required",
      "code_required": "Code required",
      "locked_out": "Locked out",
      "lockout": "Locked out",
      "permission_denied": "Permission denied",
      "not_allowed": "Not allowed",
      "already_disarmed": "Already disarmed",
      "already_armed": "Already armed",
      "backend_error": "Backend error",
      "ha_unavailable": "Home Assistant unavailable",
      "open_sensors": "Open sensors",
      "location_fix_unconfirmed": "Location could not be confirmed"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant entity",
      "manual": "Manual",
      "keypad": "Keypad",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Card gesture",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "Service",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Duress",
      "emergency": "Emergency",
      "sos_incident": "SOS incident",
      "duress_incident": "Duress incident",
      "alarm_notification": "Alarm notification"
    }
  },
  "fr": {
    "mode_states": {
      "disarmed": "Désarmée",
      "armed_home": "Armée (domicile)",
      "armed_away": "Armée (absence)",
      "armed_night": "Armée (nuit)",
      "armed_vacation": "Armée (vacances)",
      "armed_custom_bypass": "Armée (contournement personnalisé)",
      "triggered": "Déclenchée",
      "pending": "En attente",
      "arming": "Armement en cours",
      "arming_home": "Armement (domicile)",
      "arming_away": "Armement (absence)",
      "sos_triggered": "SOS / Contrainte déclenché",
      "sos_cleared": "SOS / Contrainte clôturé"
    },
    "modes": {
      "disarmed": "Désarmée",
      "armed_home": "Domicile",
      "armed_away": "Absence",
      "armed_night": "Nuit",
      "armed_vacation": "Vacances",
      "armed_custom_bypass": "Contournement personnalisé",
      "triggered": "Déclenchée",
      "pending": "En attente",
      "arming": "Armement en cours",
      "arming_home": "Armement (domicile)",
      "arming_away": "Armement (absence)",
      "sos_triggered": "SOS / Contrainte déclenché",
      "sos_cleared": "SOS / Contrainte clôturé"
    },
    "severity": {
      "info": "Info",
      "warning": "Avertissement",
      "critical": "Critique",
      "emergency": "Urgence"
    },
    "sensor_types": {
      "door": "Porte",
      "contact": "Contact",
      "window": "Fenêtre",
      "pir": "Mouvement (IRP)",
      "motion": "Mouvement",
      "rf": "Signal RF",
      "remote": "Télécommande / bouton",
      "vibration": "Vibration",
      "smoke": "Fumée",
      "co": "Monoxyde de carbone",
      "water": "Eau",
      "unknown": "Inconnu",
      "camera": "Caméra",
      "garage_door": "Porte de garage",
      "garage": "Porte de garage",
      "opening": "Ouverture",
      "laser": "Barrière laser",
      "glass_break": "Bris de vitre",
      "tamper": "Autoprotection",
      "gas": "Gaz",
      "moisture": "Fuite d'eau",
      "leak": "Fuite d'eau",
      "occupancy": "Occupation",
      "presence": "Présence",
      "heat": "Chaleur",
      "sound": "Son",
      "safety": "Sécurité"
    },
    "actions": {
      "arm_home": "Armer (domicile)",
      "arm_away": "Armer (absence)",
      "arm_night": "Armer (nuit)",
      "arm_vacation": "Armer (vacances)",
      "arm_custom_bypass": "Armer (contournement personnalisé)",
      "disarm": "Désarmer",
      "clear": "Effacer",
      "enter": "Valider",
      "backspace": "Retour arrière",
      "history": "Historique",
      "guided_test": "Lancer un test guidé de l'alarme"
    },
    "results": {
      "ok": "OK",
      "success": "Réussite",
      "failure": "Échec",
      "failed": "Échec",
      "error": "Erreur",
      "accepted": "Acceptée",
      "rejected": "Refusée",
      "expired": "Expirée",
      "cancelled": "Annulée",
      "canceled": "Annulée",
      "no_longer_applies": "Sans objet"
    },
    "reasons": {
      "invalid_pin": "Code PIN non valide",
      "pin_required": "Code PIN requis",
      "code_required": "Code requis",
      "locked_out": "Verrouillé",
      "lockout": "Verrouillé",
      "permission_denied": "Autorisation refusée",
      "not_allowed": "Non autorisé",
      "already_disarmed": "Déjà désarmée",
      "already_armed": "Déjà armée",
      "backend_error": "Erreur du serveur",
      "ha_unavailable": "Home Assistant indisponible",
      "open_sensors": "Capteurs ouverts",
      "location_fix_unconfirmed": "La position n'a pas pu être confirmée"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entité Home Assistant",
      "manual": "Manuel",
      "keypad": "Clavier",
      "smart_card": "Carte d'alarme intelligente",
      "card_gesture": "Geste sur la carte",
      "esphome": "ESPHome",
      "esphome_panel": "Panneau ESPHome",
      "pin": "Code PIN",
      "service": "Service",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Contrainte",
      "emergency": "Urgence",
      "sos_incident": "Incident SOS",
      "duress_incident": "Incident de contrainte",
      "alarm_notification": "Notification d'alarme"
    }
  },
  "es": {
    "mode_states": {
      "disarmed": "Desarmada",
      "armed_home": "Armada (en casa)",
      "armed_away": "Armada (ausente)",
      "armed_night": "Armada (noche)",
      "armed_vacation": "Armada (vacaciones)",
      "armed_custom_bypass": "Armada (anulación personalizada)",
      "triggered": "Disparada",
      "pending": "Pendiente",
      "arming": "Armando",
      "arming_home": "Armando (en casa)",
      "arming_away": "Armando (ausente)",
      "sos_triggered": "SOS / Coacción activado",
      "sos_cleared": "SOS / Coacción cerrado"
    },
    "modes": {
      "disarmed": "Desarmada",
      "armed_home": "Casa",
      "armed_away": "Fuera",
      "armed_night": "Noche",
      "armed_vacation": "Vacaciones",
      "armed_custom_bypass": "Omisión personalizada",
      "triggered": "Disparada",
      "pending": "Pendiente",
      "arming": "Armando",
      "arming_home": "Armando (en casa)",
      "arming_away": "Armando (ausente)",
      "sos_triggered": "SOS / Coacción activado",
      "sos_cleared": "SOS / Coacción cerrado"
    },
    "severity": {
      "info": "Info",
      "warning": "Advertencia",
      "critical": "Crítica",
      "emergency": "Emergencia"
    },
    "sensor_types": {
      "door": "Puerta",
      "contact": "Contacto",
      "window": "Ventana",
      "pir": "Movimiento (PIR)",
      "motion": "Movimiento",
      "rf": "Señal RF",
      "remote": "Mando / Botón",
      "vibration": "Vibración",
      "smoke": "Humo",
      "co": "Monóxido de carbono",
      "water": "Agua",
      "unknown": "Desconocido",
      "camera": "Cámara",
      "garage_door": "Puerta de garaje",
      "garage": "Puerta de garaje",
      "opening": "Abertura",
      "laser": "Haz láser",
      "glass_break": "Rotura de cristal",
      "tamper": "Sabotaje",
      "gas": "Gas",
      "moisture": "Fuga de agua",
      "leak": "Fuga de agua",
      "occupancy": "Ocupación",
      "presence": "Presencia",
      "heat": "Calor",
      "sound": "Sonido",
      "safety": "Seguridad"
    },
    "actions": {
      "arm_home": "Armar en casa",
      "arm_away": "Armar ausente",
      "arm_night": "Armar de noche",
      "arm_vacation": "Armar en vacaciones",
      "arm_custom_bypass": "Armar con anulación personalizada",
      "disarm": "Desarmar",
      "clear": "Borrar",
      "enter": "Intro",
      "backspace": "Retroceso",
      "history": "Historial",
      "guided_test": "Ejecutar la prueba guiada de la alarma"
    },
    "results": {
      "ok": "Correcto",
      "success": "Éxito",
      "failure": "Fallo",
      "failed": "Fallido",
      "error": "Error",
      "accepted": "Aceptado",
      "rejected": "Rechazado",
      "expired": "Caducado",
      "cancelled": "Cancelado",
      "canceled": "Cancelado",
      "no_longer_applies": "Ya no se aplica"
    },
    "reasons": {
      "invalid_pin": "PIN no válido",
      "pin_required": "PIN necesario",
      "code_required": "Código necesario",
      "locked_out": "Bloqueado",
      "lockout": "Bloqueado",
      "permission_denied": "Permiso denegado",
      "not_allowed": "No permitido",
      "already_disarmed": "Ya está desarmada",
      "already_armed": "Ya está armada",
      "backend_error": "Error del backend",
      "ha_unavailable": "Home Assistant no disponible",
      "open_sensors": "Sensores abiertos",
      "location_fix_unconfirmed": "No se pudo confirmar la ubicación"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entidad de Home Assistant",
      "manual": "Manual",
      "keypad": "Teclado",
      "smart_card": "Tarjeta de alarma inteligente",
      "card_gesture": "Gesto de la tarjeta",
      "esphome": "ESPHome",
      "esphome_panel": "Panel ESPHome",
      "pin": "PIN",
      "service": "Servicio",
      "test": "Prueba"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Coacción",
      "emergency": "Emergencia",
      "sos_incident": "Incidente de SOS",
      "duress_incident": "Incidente de coacción",
      "alarm_notification": "Notificación de alarma"
    }
  },
  "pt-PT": {
    "mode_states": {
      "disarmed": "Desarmado",
      "armed_home": "Armado em casa",
      "armed_away": "Armado ausente",
      "armed_night": "Armado de noite",
      "armed_vacation": "Armado em férias",
      "armed_custom_bypass": "Armado com exclusão personalizada",
      "triggered": "Disparado",
      "pending": "Pendente",
      "arming": "A armar",
      "arming_home": "A armar em casa",
      "arming_away": "A armar ausente",
      "sos_triggered": "SOS / Coação disparado",
      "sos_cleared": "SOS / Coação terminado"
    },
    "modes": {
      "disarmed": "Desarmado",
      "armed_home": "Casa",
      "armed_away": "Fora",
      "armed_night": "Noite",
      "armed_vacation": "Férias",
      "armed_custom_bypass": "Bypass personalizado",
      "triggered": "Disparado",
      "pending": "Pendente",
      "arming": "A armar",
      "arming_home": "A armar em casa",
      "arming_away": "A armar ausente",
      "sos_triggered": "SOS / Coação disparado",
      "sos_cleared": "SOS / Coação terminado"
    },
    "severity": {
      "info": "Informação",
      "warning": "Aviso",
      "critical": "Crítico",
      "emergency": "Emergência"
    },
    "sensor_types": {
      "door": "Porta",
      "contact": "Contacto",
      "window": "Janela",
      "pir": "Movimento (PIR)",
      "motion": "Movimento",
      "rf": "Sinal RF",
      "remote": "Comando / Botão",
      "vibration": "Vibração",
      "smoke": "Fumo",
      "co": "Monóxido de carbono",
      "water": "Água",
      "unknown": "Desconhecido",
      "camera": "Câmara",
      "garage_door": "Porta de garagem",
      "garage": "Porta de garagem",
      "opening": "Abertura",
      "laser": "Feixe laser",
      "glass_break": "Vidro partido",
      "tamper": "Antissabotagem",
      "gas": "Gás",
      "moisture": "Fuga de água",
      "leak": "Fuga de água",
      "occupancy": "Ocupação",
      "presence": "Presença",
      "heat": "Calor",
      "sound": "Som",
      "safety": "Segurança"
    },
    "actions": {
      "arm_home": "Armar (casa)",
      "arm_away": "Armar (ausente)",
      "arm_night": "Armar (noite)",
      "arm_vacation": "Armar (férias)",
      "arm_custom_bypass": "Armar (personalizado)",
      "disarm": "Desarmar",
      "clear": "Limpar",
      "enter": "Enter",
      "backspace": "Apagar",
      "history": "Histórico",
      "guided_test": "Executar teste guiado do alarme"
    },
    "results": {
      "ok": "OK",
      "success": "Sucesso",
      "failure": "Falha",
      "failed": "Falhou",
      "error": "Erro",
      "accepted": "Aceite",
      "rejected": "Rejeitado",
      "expired": "Expirado",
      "cancelled": "Cancelado",
      "canceled": "Cancelado",
      "no_longer_applies": "Já não se aplica"
    },
    "reasons": {
      "invalid_pin": "PIN inválido",
      "pin_required": "PIN necessário",
      "code_required": "Código necessário",
      "locked_out": "Bloqueado",
      "lockout": "Bloqueado",
      "permission_denied": "Permissão negada",
      "not_allowed": "Não permitido",
      "already_disarmed": "Já desarmado",
      "already_armed": "Já armado",
      "backend_error": "Erro do backend",
      "ha_unavailable": "Home Assistant indisponível",
      "open_sensors": "Sensores abertos",
      "location_fix_unconfirmed": "Não foi possível confirmar a localização"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entidade do Home Assistant",
      "manual": "Manual",
      "keypad": "Teclado",
      "smart_card": "Cartão de alarme inteligente",
      "card_gesture": "Gesto do cartão",
      "esphome": "ESPHome",
      "esphome_panel": "Painel ESPHome",
      "pin": "PIN",
      "service": "Serviço",
      "test": "Teste"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Coação",
      "emergency": "Emergência",
      "sos_incident": "Incidente SOS",
      "duress_incident": "Incidente de coação",
      "alarm_notification": "Notificação de alarme"
    }
  },
  "pt-BR": {
    "mode_states": {
      "disarmed": "Desarmado",
      "armed_home": "Armado em casa",
      "armed_away": "Armado ausente",
      "armed_night": "Armado noite",
      "armed_vacation": "Armado férias",
      "armed_custom_bypass": "Armado com bypass personalizado",
      "triggered": "Disparado",
      "pending": "Pendente",
      "arming": "Armando",
      "arming_home": "Armando em casa",
      "arming_away": "Armando ausente",
      "sos_triggered": "SOS / Coação disparado",
      "sos_cleared": "SOS / Coação encerrado"
    },
    "modes": {
      "disarmed": "Desarmado",
      "armed_home": "Casa",
      "armed_away": "Fora",
      "armed_night": "Noite",
      "armed_vacation": "Férias",
      "armed_custom_bypass": "Bypass personalizado",
      "triggered": "Disparado",
      "pending": "Pendente",
      "arming": "Armando",
      "arming_home": "Armando em casa",
      "arming_away": "Armando ausente",
      "sos_triggered": "SOS / Coação disparado",
      "sos_cleared": "SOS / Coação encerrado"
    },
    "severity": {
      "info": "Info",
      "warning": "Aviso",
      "critical": "Crítico",
      "emergency": "Emergência"
    },
    "sensor_types": {
      "door": "Porta",
      "contact": "Contato",
      "window": "Janela",
      "pir": "Movimento (PIR)",
      "motion": "Movimento",
      "rf": "Sinal RF",
      "remote": "Controle remoto / Botão",
      "vibration": "Vibração",
      "smoke": "Fumaça",
      "co": "Monóxido de carbono",
      "water": "Água",
      "unknown": "Desconhecido",
      "camera": "Câmera",
      "garage_door": "Porta de garagem",
      "garage": "Porta de garagem",
      "opening": "Abertura",
      "laser": "Feixe laser",
      "glass_break": "Quebra de vidro",
      "tamper": "Violação",
      "gas": "Gás",
      "moisture": "Vazamento de água",
      "leak": "Vazamento de água",
      "occupancy": "Ocupação",
      "presence": "Presença",
      "heat": "Calor",
      "sound": "Som",
      "safety": "Segurança"
    },
    "actions": {
      "arm_home": "Armar (em casa)",
      "arm_away": "Armar (ausente)",
      "arm_night": "Armar (noite)",
      "arm_vacation": "Armar (férias)",
      "arm_custom_bypass": "Armar (bypass personalizado)",
      "disarm": "Desarmar",
      "clear": "Limpar",
      "enter": "Enter",
      "backspace": "Apagar",
      "history": "Histórico",
      "guided_test": "Executar teste guiado do alarme"
    },
    "results": {
      "ok": "OK",
      "success": "Sucesso",
      "failure": "Falha",
      "failed": "Falhou",
      "error": "Erro",
      "accepted": "Aceita",
      "rejected": "Rejeitada",
      "expired": "Expirada",
      "cancelled": "Cancelada",
      "canceled": "Cancelada",
      "no_longer_applies": "Não se aplica mais"
    },
    "reasons": {
      "invalid_pin": "PIN inválido",
      "pin_required": "PIN necessário",
      "code_required": "Código necessário",
      "locked_out": "Bloqueado",
      "lockout": "Bloqueado",
      "permission_denied": "Permissão negada",
      "not_allowed": "Não permitido",
      "already_disarmed": "Já desarmado",
      "already_armed": "Já armado",
      "backend_error": "Erro do backend",
      "ha_unavailable": "Home Assistant indisponível",
      "open_sensors": "Sensores abertos",
      "location_fix_unconfirmed": "Não foi possível confirmar a localização"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entidade do Home Assistant",
      "manual": "Manual",
      "keypad": "Teclado",
      "smart_card": "Cartão de alarme inteligente",
      "card_gesture": "Gesto no cartão",
      "esphome": "ESPHome",
      "esphome_panel": "Painel ESPHome",
      "pin": "PIN",
      "service": "Serviço",
      "test": "Teste"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Coação",
      "emergency": "Emergência",
      "sos_incident": "Incidente de SOS",
      "duress_incident": "Incidente de coação",
      "alarm_notification": "Notificação do alarme"
    }
  },
  "it": {
    "mode_states": {
      "disarmed": "Disinserito",
      "armed_home": "Inserito (casa)",
      "armed_away": "Inserito (fuori casa)",
      "armed_night": "Inserito (notte)",
      "armed_vacation": "Inserito (vacanza)",
      "armed_custom_bypass": "Inserito (bypass personalizzato)",
      "triggered": "In allarme",
      "pending": "In attesa",
      "arming": "Inserimento",
      "arming_home": "Inserimento in corso (casa)",
      "arming_away": "Inserimento in corso (fuori casa)",
      "sos_triggered": "Allarme SOS / Coercizione",
      "sos_cleared": "SOS / Coercizione terminato"
    },
    "modes": {
      "disarmed": "Disinserito",
      "armed_home": "Inserito (casa)",
      "armed_away": "Inserito (fuori casa)",
      "armed_night": "Inserito (notte)",
      "armed_vacation": "Inserito (vacanza)",
      "armed_custom_bypass": "Bypass personalizzato",
      "triggered": "In allarme",
      "pending": "In attesa",
      "arming": "Inserimento",
      "arming_home": "Inserimento in corso (casa)",
      "arming_away": "Inserimento in corso (fuori casa)",
      "sos_triggered": "Allarme SOS / Coercizione",
      "sos_cleared": "SOS / Coercizione terminato"
    },
    "severity": {
      "info": "Info",
      "warning": "Avviso",
      "critical": "Critico",
      "emergency": "Emergenza"
    },
    "sensor_types": {
      "door": "Porta",
      "contact": "Contatto",
      "window": "Finestra",
      "pir": "Movimento (PIR)",
      "motion": "Movimento",
      "rf": "Segnale RF",
      "remote": "Telecomando / Pulsante",
      "vibration": "Vibrazione",
      "smoke": "Fumo",
      "co": "Monossido di carbonio",
      "water": "Acqua",
      "unknown": "Sconosciuto",
      "camera": "Telecamera",
      "garage_door": "Porta del garage",
      "garage": "Porta del garage",
      "opening": "Apertura",
      "laser": "Barriera laser",
      "glass_break": "Rottura vetri",
      "tamper": "Manomissione",
      "gas": "Gas",
      "moisture": "Perdita d'acqua",
      "leak": "Perdita d'acqua",
      "occupancy": "Occupazione",
      "presence": "Presenza",
      "heat": "Calore",
      "sound": "Suono",
      "safety": "Sicurezza"
    },
    "actions": {
      "arm_home": "Inserisci (casa)",
      "arm_away": "Inserisci (fuori casa)",
      "arm_night": "Inserisci (notte)",
      "arm_vacation": "Inserisci (vacanza)",
      "arm_custom_bypass": "Inserisci (bypass personalizzato)",
      "disarm": "Disinserisci",
      "clear": "Cancella",
      "enter": "Invio",
      "backspace": "Indietro",
      "history": "Cronologia",
      "guided_test": "Esegui il test guidato dell'allarme"
    },
    "results": {
      "ok": "OK",
      "success": "Riuscito",
      "failure": "Errore",
      "failed": "Non riuscito",
      "error": "Errore",
      "accepted": "Accettata",
      "rejected": "Rifiutata",
      "expired": "Scaduta",
      "cancelled": "Annullata",
      "canceled": "Annullata",
      "no_longer_applies": "Non più applicabile"
    },
    "reasons": {
      "invalid_pin": "PIN non valido",
      "pin_required": "PIN richiesto",
      "code_required": "Codice richiesto",
      "locked_out": "Bloccato",
      "lockout": "Bloccato",
      "permission_denied": "Permesso negato",
      "not_allowed": "Non consentito",
      "already_disarmed": "Già disinserito",
      "already_armed": "Già inserito",
      "backend_error": "Errore del backend",
      "ha_unavailable": "Home Assistant non disponibile",
      "open_sensors": "Sensori aperti",
      "location_fix_unconfirmed": "Impossibile confermare la posizione"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entità di Home Assistant",
      "manual": "Manuale",
      "keypad": "Tastierino",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Gesto sulla scheda",
      "esphome": "ESPHome",
      "esphome_panel": "Pannello ESPHome",
      "pin": "PIN",
      "service": "Servizio",
      "test": "Prova"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Coercizione",
      "emergency": "Emergenza",
      "sos_incident": "Incidente SOS",
      "duress_incident": "Incidente di coercizione",
      "alarm_notification": "Notifica di allarme"
    }
  },
  "de": {
    "mode_states": {
      "disarmed": "Unscharf",
      "armed_home": "Scharf (Zuhause)",
      "armed_away": "Scharf (Abwesend)",
      "armed_night": "Scharf (Nacht)",
      "armed_vacation": "Scharf (Urlaub)",
      "armed_custom_bypass": "Scharf (Benutzerdefinierte Umgehung)",
      "triggered": "Ausgelöst",
      "pending": "Ausstehend",
      "arming": "Scharfschaltung",
      "arming_home": "Scharfschaltung (Zuhause)",
      "arming_away": "Scharfschaltung (Abwesend)",
      "sos_triggered": "SOS / Nötigung ausgelöst",
      "sos_cleared": "SOS / Nötigung beendet"
    },
    "modes": {
      "disarmed": "Unscharf",
      "armed_home": "Zuhause",
      "armed_away": "Abwesend",
      "armed_night": "Nacht",
      "armed_vacation": "Urlaub",
      "armed_custom_bypass": "Benutzerdefinierter Bypass",
      "triggered": "Ausgelöst",
      "pending": "Ausstehend",
      "arming": "Scharfschaltung",
      "arming_home": "Scharfschaltung (Zuhause)",
      "arming_away": "Scharfschaltung (Abwesend)",
      "sos_triggered": "SOS / Nötigung ausgelöst",
      "sos_cleared": "SOS / Nötigung beendet"
    },
    "severity": {
      "info": "Info",
      "warning": "Warnung",
      "critical": "Kritisch",
      "emergency": "Notfall"
    },
    "sensor_types": {
      "door": "Tür",
      "contact": "Kontakt",
      "window": "Fenster",
      "pir": "Bewegung (PIR)",
      "motion": "Bewegung",
      "rf": "RF-Signal",
      "remote": "Fernbedienung / Taste",
      "vibration": "Vibration",
      "smoke": "Rauch",
      "co": "Kohlenmonoxid",
      "water": "Wasser",
      "unknown": "Unbekannt",
      "camera": "Kamera",
      "garage_door": "Garagentor",
      "garage": "Garagentor",
      "opening": "Öffnung",
      "laser": "Laserschranke",
      "glass_break": "Glasbruch",
      "tamper": "Sabotage",
      "gas": "Gas",
      "moisture": "Wasserleck",
      "leak": "Wasserleck",
      "occupancy": "Belegung",
      "presence": "Anwesenheit",
      "heat": "Hitze",
      "sound": "Geräusch",
      "safety": "Sicherheit"
    },
    "actions": {
      "arm_home": "Scharf (Zuhause)",
      "arm_away": "Scharf (Abwesend)",
      "arm_night": "Scharf (Nacht)",
      "arm_vacation": "Scharf (Urlaub)",
      "arm_custom_bypass": "Scharf (Benutzerdefinierte Umgehung)",
      "disarm": "Unscharf",
      "clear": "Leeren",
      "enter": "Eingabe",
      "backspace": "Löschen",
      "history": "Verlauf",
      "guided_test": "Geführten Alarmtest starten"
    },
    "results": {
      "ok": "OK",
      "success": "Erfolgreich",
      "failure": "Fehlschlag",
      "failed": "Fehlgeschlagen",
      "error": "Fehler",
      "accepted": "Akzeptiert",
      "rejected": "Abgelehnt",
      "expired": "Abgelaufen",
      "cancelled": "Abgebrochen",
      "canceled": "Abgebrochen",
      "no_longer_applies": "Trifft nicht mehr zu"
    },
    "reasons": {
      "invalid_pin": "Ungültige PIN",
      "pin_required": "PIN erforderlich",
      "code_required": "Code erforderlich",
      "locked_out": "Gesperrt",
      "lockout": "Gesperrt",
      "permission_denied": "Berechtigung verweigert",
      "not_allowed": "Nicht erlaubt",
      "already_disarmed": "Bereits unscharf",
      "already_armed": "Bereits scharf",
      "backend_error": "Backend-Fehler",
      "ha_unavailable": "Home Assistant nicht verfügbar",
      "open_sensors": "Offene Sensoren",
      "location_fix_unconfirmed": "Standort konnte nicht bestätigt werden"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home-Assistant-Entität",
      "manual": "Manuell",
      "keypad": "Tastenfeld",
      "smart_card": "Smart-Alarm-Karte",
      "card_gesture": "Kartengeste",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome-Panel",
      "pin": "PIN",
      "service": "Dienst",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Nötigung",
      "emergency": "Notfall",
      "sos_incident": "SOS-Vorfall",
      "duress_incident": "Nötigungsvorfall",
      "alarm_notification": "Alarmbenachrichtigung"
    }
  },
  "nl": {
    "mode_states": {
      "disarmed": "Uitgeschakeld",
      "armed_home": "Ingeschakeld (thuis)",
      "armed_away": "Ingeschakeld (afwezig)",
      "armed_night": "Ingeschakeld (nacht)",
      "armed_vacation": "Ingeschakeld (vakantie)",
      "armed_custom_bypass": "Ingeschakeld (aangepaste bypass)",
      "triggered": "Geactiveerd",
      "pending": "In afwachting",
      "arming": "Schakelt in",
      "arming_home": "Thuis schakelt in",
      "arming_away": "Afwezig schakelt in",
      "sos_triggered": "SOS / dwang geactiveerd",
      "sos_cleared": "SOS / dwang beëindigd"
    },
    "modes": {
      "disarmed": "Uitgeschakeld",
      "armed_home": "Thuis",
      "armed_away": "Afwezig",
      "armed_night": "Nacht",
      "armed_vacation": "Vakantie",
      "armed_custom_bypass": "Aangepaste bypass",
      "triggered": "Geactiveerd",
      "pending": "In afwachting",
      "arming": "Schakelt in",
      "arming_home": "Thuis schakelt in",
      "arming_away": "Afwezig schakelt in",
      "sos_triggered": "SOS / dwang geactiveerd",
      "sos_cleared": "SOS / dwang beëindigd"
    },
    "severity": {
      "info": "Info",
      "warning": "Waarschuwing",
      "critical": "Kritiek",
      "emergency": "Noodgeval"
    },
    "sensor_types": {
      "door": "Deur",
      "contact": "Contact",
      "window": "Raam",
      "pir": "Beweging (PIR)",
      "motion": "Beweging",
      "rf": "RF-signaal",
      "remote": "Afstandsbediening / knop",
      "vibration": "Trilling",
      "smoke": "Rook",
      "co": "Koolmonoxide",
      "water": "Water",
      "unknown": "Onbekend",
      "camera": "Camera",
      "garage_door": "Garagedeur",
      "garage": "Garagedeur",
      "opening": "Opening",
      "laser": "Laserstraal",
      "glass_break": "Glasbreuk",
      "tamper": "Sabotage",
      "gas": "Gas",
      "moisture": "Waterlek",
      "leak": "Waterlek",
      "occupancy": "Bezetting",
      "presence": "Aanwezigheid",
      "heat": "Hitte",
      "sound": "Geluid",
      "safety": "Veiligheid"
    },
    "actions": {
      "arm_home": "Thuis inschakelen",
      "arm_away": "Afwezig inschakelen",
      "arm_night": "Nacht inschakelen",
      "arm_vacation": "Vakantie inschakelen",
      "arm_custom_bypass": "Aangepaste bypass inschakelen",
      "disarm": "Uitschakelen",
      "clear": "Wissen",
      "enter": "Enter",
      "backspace": "Backspace",
      "history": "Geschiedenis",
      "guided_test": "Begeleide alarmtest uitvoeren"
    },
    "results": {
      "ok": "OK",
      "success": "Gelukt",
      "failure": "Mislukt",
      "failed": "Mislukt",
      "error": "Fout",
      "accepted": "Geaccepteerd",
      "rejected": "Geweigerd",
      "expired": "Verlopen",
      "cancelled": "Geannuleerd",
      "canceled": "Geannuleerd",
      "no_longer_applies": "Niet meer van toepassing"
    },
    "reasons": {
      "invalid_pin": "Ongeldige PIN-code",
      "pin_required": "PIN-code vereist",
      "code_required": "Code vereist",
      "locked_out": "Vergrendeld",
      "lockout": "Vergrendeld",
      "permission_denied": "Toestemming geweigerd",
      "not_allowed": "Niet toegestaan",
      "already_disarmed": "Al uitgeschakeld",
      "already_armed": "Al ingeschakeld",
      "backend_error": "Fout in de backend",
      "ha_unavailable": "Home Assistant niet beschikbaar",
      "open_sensors": "Open sensoren",
      "location_fix_unconfirmed": "Locatie kon niet worden bevestigd"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant-entiteit",
      "manual": "Handmatig",
      "keypad": "Toetsenpaneel",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Kaartgebaar",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome-paneel",
      "pin": "PIN-code",
      "service": "Service",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Dwang",
      "emergency": "Noodgeval",
      "sos_incident": "SOS-incident",
      "duress_incident": "Dwangincident",
      "alarm_notification": "Alarmmelding"
    }
  },
  "ru": {
    "mode_states": {
      "disarmed": "Снята с охраны",
      "armed_home": "На охране (дома)",
      "armed_away": "На охране (не дома)",
      "armed_night": "На охране (ночь)",
      "armed_vacation": "На охране (отпуск)",
      "armed_custom_bypass": "На охране (особый обход)",
      "triggered": "Тревога",
      "pending": "Ожидание",
      "arming": "Постановка",
      "arming_home": "Постановка (дома)",
      "arming_away": "Постановка (не дома)",
      "sos_triggered": "SOS / принуждение: тревога",
      "sos_cleared": "SOS / принуждение: отбой"
    },
    "modes": {
      "disarmed": "Снята с охраны",
      "armed_home": "На охране (дома)",
      "armed_away": "На охране (не дома)",
      "armed_night": "На охране (ночь)",
      "armed_vacation": "На охране (отпуск)",
      "armed_custom_bypass": "Особый обход",
      "triggered": "Тревога",
      "pending": "Ожидание",
      "arming": "Постановка",
      "arming_home": "Постановка (дома)",
      "arming_away": "Постановка (не дома)",
      "sos_triggered": "SOS / принуждение: тревога",
      "sos_cleared": "SOS / принуждение: отбой"
    },
    "severity": {
      "info": "Инфо",
      "warning": "Предупреждение",
      "critical": "Критическая",
      "emergency": "Экстренная"
    },
    "sensor_types": {
      "door": "Дверь",
      "contact": "Контакт",
      "window": "Окно",
      "pir": "Движение (PIR)",
      "motion": "Движение",
      "rf": "RF-сигнал",
      "remote": "Пульт / кнопка",
      "vibration": "Вибрация",
      "smoke": "Дым",
      "co": "Угарный газ",
      "water": "Вода",
      "unknown": "Неизвестно",
      "camera": "Камера",
      "garage_door": "Гаражные ворота",
      "garage": "Гаражные ворота",
      "opening": "Проём",
      "laser": "Лазерный луч",
      "glass_break": "Разбитое стекло",
      "tamper": "Тампер",
      "gas": "Газ",
      "moisture": "Протечка",
      "leak": "Протечка",
      "occupancy": "Присутствие в помещении",
      "presence": "Присутствие",
      "heat": "Тепло",
      "sound": "Звук",
      "safety": "Безопасность"
    },
    "actions": {
      "arm_home": "Поставить на охрану (дома)",
      "arm_away": "Поставить на охрану (не дома)",
      "arm_night": "Поставить на охрану (ночь)",
      "arm_vacation": "Поставить на охрану (отпуск)",
      "arm_custom_bypass": "Поставить на охрану (особый обход)",
      "disarm": "Снять с охраны",
      "clear": "Сброс",
      "enter": "Ввод",
      "backspace": "Стереть",
      "history": "История",
      "guided_test": "Запустить пошаговую проверку сигнализации"
    },
    "results": {
      "ok": "OK",
      "success": "Успешно",
      "failure": "Сбой",
      "failed": "Не удалось",
      "error": "Ошибка",
      "accepted": "Принято",
      "rejected": "Отклонено",
      "expired": "Истекло",
      "cancelled": "Отменено",
      "canceled": "Отменено",
      "no_longer_applies": "Больше неактуально"
    },
    "reasons": {
      "invalid_pin": "Недопустимый PIN-код",
      "pin_required": "Требуется PIN-код",
      "code_required": "Требуется код",
      "locked_out": "Заблокировано",
      "lockout": "Заблокировано",
      "permission_denied": "Доступ запрещён",
      "not_allowed": "Не разрешено",
      "already_disarmed": "Уже снята с охраны",
      "already_armed": "Уже на охране",
      "backend_error": "Ошибка сервера",
      "ha_unavailable": "Home Assistant недоступен",
      "open_sensors": "Открытые датчики",
      "location_fix_unconfirmed": "Не удалось подтвердить местоположение"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Сущность Home Assistant",
      "manual": "Вручную",
      "keypad": "Клавиатура",
      "smart_card": "Умная карточка сигнализации",
      "card_gesture": "Жест на карточке",
      "esphome": "ESPHome",
      "esphome_panel": "Панель ESPHome",
      "pin": "PIN-код",
      "service": "Служба",
      "test": "Проверка"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Принуждение",
      "emergency": "Экстренная ситуация",
      "sos_incident": "Инцидент SOS",
      "duress_incident": "Инцидент принуждения",
      "alarm_notification": "Уведомление о сигнализации"
    }
  },
  "ja": {
    "mode_states": {
      "disarmed": "解除",
      "armed_home": "在宅警戒",
      "armed_away": "外出警戒",
      "armed_night": "夜間警戒",
      "armed_vacation": "休暇警戒",
      "armed_custom_bypass": "カスタムバイパス警戒",
      "triggered": "作動",
      "pending": "保留中",
      "arming": "警戒開始中",
      "arming_home": "在宅警戒開始中",
      "arming_away": "外出警戒開始中",
      "sos_triggered": "SOS / 強迫を検知",
      "sos_cleared": "SOS / 強迫を解決"
    },
    "modes": {
      "disarmed": "解除",
      "armed_home": "在宅警戒",
      "armed_away": "外出警戒",
      "armed_night": "夜間警戒",
      "armed_vacation": "休暇警戒",
      "armed_custom_bypass": "カスタムバイパス",
      "triggered": "作動",
      "pending": "保留中",
      "arming": "警戒開始中",
      "arming_home": "在宅警戒開始中",
      "arming_away": "外出警戒開始中",
      "sos_triggered": "SOS / 強迫を検知",
      "sos_cleared": "SOS / 強迫を解決"
    },
    "severity": {
      "info": "情報",
      "warning": "警告",
      "critical": "重大",
      "emergency": "緊急"
    },
    "sensor_types": {
      "door": "ドア",
      "contact": "接点",
      "window": "窓",
      "pir": "モーション(PIR)",
      "motion": "モーション",
      "rf": "RF信号",
      "remote": "リモコン / ボタン",
      "vibration": "振動",
      "smoke": "煙",
      "co": "一酸化炭素",
      "water": "水",
      "unknown": "不明",
      "camera": "カメラ",
      "garage_door": "ガレージドア",
      "garage": "ガレージドア",
      "opening": "開口部",
      "laser": "レーザービーム",
      "glass_break": "ガラス破損",
      "tamper": "改ざん",
      "gas": "ガス",
      "moisture": "水漏れ",
      "leak": "水漏れ",
      "occupancy": "在室",
      "presence": "プレゼンス",
      "heat": "熱",
      "sound": "音",
      "safety": "安全"
    },
    "actions": {
      "arm_home": "在宅警戒",
      "arm_away": "外出警戒",
      "arm_night": "夜間警戒",
      "arm_vacation": "休暇警戒",
      "arm_custom_bypass": "カスタムバイパス警戒",
      "disarm": "解除",
      "clear": "消去",
      "enter": "決定",
      "backspace": "1文字削除",
      "history": "履歴",
      "guided_test": "アラームのガイド付きテストを実行"
    },
    "results": {
      "ok": "OK",
      "success": "成功",
      "failure": "失敗",
      "failed": "失敗",
      "error": "エラー",
      "accepted": "受理",
      "rejected": "拒否",
      "expired": "期限切れ",
      "cancelled": "キャンセル",
      "canceled": "キャンセル",
      "no_longer_applies": "適用されなくなりました"
    },
    "reasons": {
      "invalid_pin": "無効な PINコード",
      "pin_required": "PINコードが必要です",
      "code_required": "コードが必要です",
      "locked_out": "ロックアウト中",
      "lockout": "ロックアウト中",
      "permission_denied": "権限がありません",
      "not_allowed": "許可されていません",
      "already_disarmed": "すでに解除されています",
      "already_armed": "すでに警戒中です",
      "backend_error": "バックエンドのエラー",
      "ha_unavailable": "Home Assistant が利用できません",
      "open_sensors": "開いているセンサー",
      "location_fix_unconfirmed": "位置情報を確認できませんでした"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant エンティティ",
      "manual": "手動",
      "keypad": "キーパッド",
      "smart_card": "スマートアラームカード",
      "card_gesture": "カードのジェスチャー",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome パネル",
      "pin": "PINコード",
      "service": "サービス",
      "test": "テスト"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "強迫",
      "emergency": "緊急",
      "sos_incident": "SOS インシデント",
      "duress_incident": "強迫インシデント",
      "alarm_notification": "アラーム通知"
    }
  },
  "pl": {
    "mode_states": {
      "disarmed": "Rozbrojony",
      "armed_home": "Uzbrojony (w domu)",
      "armed_away": "Uzbrojony (poza domem)",
      "armed_night": "Uzbrojony (noc)",
      "armed_vacation": "Uzbrojony (urlop)",
      "armed_custom_bypass": "Uzbrojony (niestandardowe pominięcie)",
      "triggered": "Wyzwolony",
      "pending": "Oczekiwanie",
      "arming": "Uzbrajanie",
      "arming_home": "Uzbrajanie (w domu)",
      "arming_away": "Uzbrajanie (poza domem)",
      "sos_triggered": "SOS / Przymus wyzwolony",
      "sos_cleared": "SOS / Przymus zamknięty"
    },
    "modes": {
      "disarmed": "Rozbrojony",
      "armed_home": "W domu",
      "armed_away": "Poza domem",
      "armed_night": "Noc",
      "armed_vacation": "Urlop",
      "armed_custom_bypass": "Niestandardowe pominięcie",
      "triggered": "Wyzwolony",
      "pending": "Oczekiwanie",
      "arming": "Uzbrajanie",
      "arming_home": "Uzbrajanie (w domu)",
      "arming_away": "Uzbrajanie (poza domem)",
      "sos_triggered": "SOS / Przymus wyzwolony",
      "sos_cleared": "SOS / Przymus zamknięty"
    },
    "severity": {
      "info": "Info",
      "warning": "Ostrzeżenie",
      "critical": "Krytyczne",
      "emergency": "Alarmowe"
    },
    "sensor_types": {
      "door": "Drzwi",
      "contact": "Kontaktron",
      "window": "Okno",
      "pir": "Ruch (PIR)",
      "motion": "Ruch",
      "rf": "Sygnał RF",
      "remote": "Pilot / Przycisk",
      "vibration": "Wibracje",
      "smoke": "Dym",
      "co": "Tlenek węgla",
      "water": "Woda",
      "unknown": "Nieznany",
      "camera": "Kamera",
      "garage_door": "Brama garażowa",
      "garage": "Brama garażowa",
      "opening": "Otwór",
      "laser": "Bariera laserowa",
      "glass_break": "Tłuczenie szkła",
      "tamper": "Sabotaż",
      "gas": "Gaz",
      "moisture": "Wyciek wody",
      "leak": "Wyciek wody",
      "occupancy": "Zajętość",
      "presence": "Obecność",
      "heat": "Ciepło",
      "sound": "Dźwięk",
      "safety": "Bezpieczeństwo"
    },
    "actions": {
      "arm_home": "Uzbrój (w domu)",
      "arm_away": "Uzbrój (poza domem)",
      "arm_night": "Uzbrój (noc)",
      "arm_vacation": "Uzbrój (urlop)",
      "arm_custom_bypass": "Uzbrój (niestandardowe pominięcie)",
      "disarm": "Rozbrój",
      "clear": "Wyczyść",
      "enter": "Enter",
      "backspace": "Usuń znak",
      "history": "Historia",
      "guided_test": "Uruchom prowadzony test alarmu"
    },
    "results": {
      "ok": "OK",
      "success": "Sukces",
      "failure": "Niepowodzenie",
      "failed": "Nieudane",
      "error": "Błąd",
      "accepted": "Zaakceptowano",
      "rejected": "Odrzucono",
      "expired": "Wygasło",
      "cancelled": "Anulowano",
      "canceled": "Anulowano",
      "no_longer_applies": "Nie dotyczy już"
    },
    "reasons": {
      "invalid_pin": "Nieprawidłowy kod PIN",
      "pin_required": "Wymagany kod PIN",
      "code_required": "Wymagany kod",
      "locked_out": "Zablokowano",
      "lockout": "Zablokowano",
      "permission_denied": "Brak uprawnień",
      "not_allowed": "Niedozwolone",
      "already_disarmed": "Już rozbrojony",
      "already_armed": "Już uzbrojony",
      "backend_error": "Błąd zaplecza",
      "ha_unavailable": "Home Assistant niedostępny",
      "open_sensors": "Otwarte czujniki",
      "location_fix_unconfirmed": "Nie udało się potwierdzić lokalizacji"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Encja Home Assistant",
      "manual": "Ręcznie",
      "keypad": "Klawiatura",
      "smart_card": "Inteligentna karta alarmu",
      "card_gesture": "Gest na karcie",
      "esphome": "ESPHome",
      "esphome_panel": "Panel ESPHome",
      "pin": "Kod PIN",
      "service": "Usługa",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Przymus",
      "emergency": "Alarm awaryjny",
      "sos_incident": "Incydent SOS",
      "duress_incident": "Incydent przymusu",
      "alarm_notification": "Powiadomienie o alarmie"
    }
  },
  "cs": {
    "mode_states": {
      "disarmed": "Odstřeženo",
      "armed_home": "Zastřeženo doma",
      "armed_away": "Zastřeženo pryč",
      "armed_night": "Zastřeženo noc",
      "armed_vacation": "Zastřeženo dovolená",
      "armed_custom_bypass": "Zastřeženo s vlastním vyřazením",
      "triggered": "Spuštěn alarm",
      "pending": "Čeká",
      "arming": "Zastřežování",
      "arming_home": "Zastřežování doma",
      "arming_away": "Zastřežování pryč",
      "sos_triggered": "SOS / nátlak spuštěn",
      "sos_cleared": "SOS / nátlak ukončen"
    },
    "modes": {
      "disarmed": "Odstřeženo",
      "armed_home": "Zastřeženo doma",
      "armed_away": "Zastřeženo pryč",
      "armed_night": "Zastřeženo noc",
      "armed_vacation": "Zastřeženo dovolená",
      "armed_custom_bypass": "Vlastní vyřazení",
      "triggered": "Spuštěn alarm",
      "pending": "Čeká",
      "arming": "Zastřežování",
      "arming_home": "Zastřežování doma",
      "arming_away": "Zastřežování pryč",
      "sos_triggered": "SOS / nátlak spuštěn",
      "sos_cleared": "SOS / nátlak ukončen"
    },
    "severity": {
      "info": "Informace",
      "warning": "Varování",
      "critical": "Kritická",
      "emergency": "Nouzová"
    },
    "sensor_types": {
      "door": "Dveře",
      "contact": "Kontakt",
      "window": "Okno",
      "pir": "Pohyb (PIR)",
      "motion": "Pohyb",
      "rf": "Signál RF",
      "remote": "Dálkový ovladač / tlačítko",
      "vibration": "Vibrace",
      "smoke": "Kouř",
      "co": "Oxid uhelnatý",
      "water": "Voda",
      "unknown": "Neznámé",
      "camera": "Kamera",
      "garage_door": "Garážová vrata",
      "garage": "Garážová vrata",
      "opening": "Otvor",
      "laser": "Laserová závora",
      "glass_break": "Rozbití skla",
      "tamper": "Sabotáž",
      "gas": "Plyn",
      "moisture": "Únik vody",
      "leak": "Únik vody",
      "occupancy": "Přítomnost osob",
      "presence": "Přítomnost",
      "heat": "Teplo",
      "sound": "Zvuk",
      "safety": "Bezpečnost"
    },
    "actions": {
      "arm_home": "Zastřežit doma",
      "arm_away": "Zastřežit pryč",
      "arm_night": "Zastřežit noc",
      "arm_vacation": "Zastřežit dovolenou",
      "arm_custom_bypass": "Zastřežit vlastní vyřazení",
      "disarm": "Odstřežit",
      "clear": "Vymazat",
      "enter": "Zadat",
      "backspace": "Smazat znak",
      "history": "Historie",
      "guided_test": "Spustit řízený test alarmu"
    },
    "results": {
      "ok": "OK",
      "success": "Úspěch",
      "failure": "Selhání",
      "failed": "Selhalo",
      "error": "Chyba",
      "accepted": "Přijato",
      "rejected": "Odmítnuto",
      "expired": "Vypršelo",
      "cancelled": "Zrušeno",
      "canceled": "Zrušeno",
      "no_longer_applies": "Již neplatí"
    },
    "reasons": {
      "invalid_pin": "Neplatný PIN",
      "pin_required": "Vyžadován PIN",
      "code_required": "Vyžadován kód",
      "locked_out": "Zablokováno",
      "lockout": "Zablokováno",
      "permission_denied": "Oprávnění zamítnuto",
      "not_allowed": "Nepovoleno",
      "already_disarmed": "Již odstřeženo",
      "already_armed": "Již zastřeženo",
      "backend_error": "Chyba serveru",
      "ha_unavailable": "Home Assistant není dostupný",
      "open_sensors": "Otevřené senzory",
      "location_fix_unconfirmed": "Polohu se nepodařilo potvrdit"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entita Home Assistantu",
      "manual": "Ručně",
      "keypad": "Klávesnice",
      "smart_card": "Chytrá karta alarmu",
      "card_gesture": "Gesto karty",
      "esphome": "ESPHome",
      "esphome_panel": "Panel ESPHome",
      "pin": "PIN",
      "service": "Služba",
      "test": "Zkouška"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Nátlak",
      "emergency": "Nouze",
      "sos_incident": "Incident SOS",
      "duress_incident": "Incident nátlaku",
      "alarm_notification": "Oznámení alarmu"
    }
  },
  "ro": {
    "mode_states": {
      "disarmed": "Dezarmat",
      "armed_home": "Armat acasă",
      "armed_away": "Armat plecat",
      "armed_night": "Armat noapte",
      "armed_vacation": "Armat vacanță",
      "armed_custom_bypass": "Armat (ocolire personalizată)",
      "triggered": "Declanșat",
      "pending": "În așteptare",
      "arming": "Se armează",
      "arming_home": "Se armează acasă",
      "arming_away": "Se armează plecat",
      "sos_triggered": "SOS / Constrângere declanșat",
      "sos_cleared": "SOS / Constrângere rezolvat"
    },
    "modes": {
      "disarmed": "Dezarmat",
      "armed_home": "Armat acasă",
      "armed_away": "Armat plecat",
      "armed_night": "Armat noapte",
      "armed_vacation": "Armat vacanță",
      "armed_custom_bypass": "Ocolire personalizată",
      "triggered": "Declanșat",
      "pending": "În așteptare",
      "arming": "Se armează",
      "arming_home": "Se armează acasă",
      "arming_away": "Se armează plecat",
      "sos_triggered": "SOS / Constrângere declanșat",
      "sos_cleared": "SOS / Constrângere rezolvat"
    },
    "severity": {
      "info": "Info",
      "warning": "Avertisment",
      "critical": "Critic",
      "emergency": "Urgență"
    },
    "sensor_types": {
      "door": "Ușă",
      "contact": "Contact",
      "window": "Fereastră",
      "pir": "Mișcare (PIR)",
      "motion": "Mișcare",
      "rf": "Semnal RF",
      "remote": "Telecomandă / Buton",
      "vibration": "Vibrații",
      "smoke": "Fum",
      "co": "Monoxid de carbon",
      "water": "Apă",
      "unknown": "Necunoscut",
      "camera": "Cameră",
      "garage_door": "Ușă de garaj",
      "garage": "Ușă de garaj",
      "opening": "Deschidere",
      "laser": "Fascicul laser",
      "glass_break": "Spargere de geam",
      "tamper": "Sabotaj",
      "gas": "Gaz",
      "moisture": "Scurgere de apă",
      "leak": "Scurgere de apă",
      "occupancy": "Ocupare",
      "presence": "Prezență",
      "heat": "Căldură",
      "sound": "Sunet",
      "safety": "Siguranță"
    },
    "actions": {
      "arm_home": "Armare Acasă",
      "arm_away": "Armare Plecat",
      "arm_night": "Armare Noapte",
      "arm_vacation": "Armare Vacanță",
      "arm_custom_bypass": "Armare cu ocolire personalizată",
      "disarm": "Dezarmare",
      "clear": "Golește",
      "enter": "Enter",
      "backspace": "Șterge caracter",
      "history": "Istoric",
      "guided_test": "Rulează testul ghidat al alarmei"
    },
    "results": {
      "ok": "OK",
      "success": "Succes",
      "failure": "Eșec",
      "failed": "Eșuat",
      "error": "Eroare",
      "accepted": "Acceptat",
      "rejected": "Respins",
      "expired": "Expirat",
      "cancelled": "Anulat",
      "canceled": "Anulat",
      "no_longer_applies": "Nu se mai aplică"
    },
    "reasons": {
      "invalid_pin": "PIN nevalid",
      "pin_required": "PIN necesar",
      "code_required": "Cod necesar",
      "locked_out": "Blocat",
      "lockout": "Blocat",
      "permission_denied": "Permisiune refuzată",
      "not_allowed": "Nepermis",
      "already_disarmed": "Deja dezarmată",
      "already_armed": "Deja armată",
      "backend_error": "Eroare de backend",
      "ha_unavailable": "Home Assistant indisponibil",
      "open_sensors": "Senzori deschiși",
      "location_fix_unconfirmed": "Locația nu a putut fi confirmată"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entitate Home Assistant",
      "manual": "Manual",
      "keypad": "Tastatură",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Gest pe card",
      "esphome": "ESPHome",
      "esphome_panel": "Panou ESPHome",
      "pin": "PIN",
      "service": "Serviciu",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Constrângere",
      "emergency": "Urgență",
      "sos_incident": "Incident SOS",
      "duress_incident": "Incident de constrângere",
      "alarm_notification": "Notificare de alarmă"
    }
  },
  "uk": {
    "mode_states": {
      "disarmed": "Знято з охорони",
      "armed_home": "Охорона: вдома",
      "armed_away": "Охорона: поза домом",
      "armed_night": "Охорона: ніч",
      "armed_vacation": "Охорона: відпустка",
      "armed_custom_bypass": "Охорона: користувацький обхід",
      "triggered": "Спрацювало",
      "pending": "Очікування",
      "arming": "Постановка на охорону",
      "arming_home": "Постановка: вдома",
      "arming_away": "Постановка: поза домом",
      "sos_triggered": "SOS / Примус: спрацювало",
      "sos_cleared": "SOS / Примус: закрито"
    },
    "modes": {
      "disarmed": "Знято з охорони",
      "armed_home": "Охорона: вдома",
      "armed_away": "Охорона: поза домом",
      "armed_night": "Охорона: ніч",
      "armed_vacation": "Охорона: відпустка",
      "armed_custom_bypass": "Користувацький обхід",
      "triggered": "Спрацювало",
      "pending": "Очікування",
      "arming": "Постановка на охорону",
      "arming_home": "Постановка: вдома",
      "arming_away": "Постановка: поза домом",
      "sos_triggered": "SOS / Примус: спрацювало",
      "sos_cleared": "SOS / Примус: закрито"
    },
    "severity": {
      "info": "Інформація",
      "warning": "Попередження",
      "critical": "Критичний",
      "emergency": "Екстрений"
    },
    "sensor_types": {
      "door": "Двері",
      "contact": "Контакт",
      "window": "Вікно",
      "pir": "Рух (PIR)",
      "motion": "Рух",
      "rf": "RF-сигнал",
      "remote": "Пульт / кнопка",
      "vibration": "Вібрація",
      "smoke": "Дим",
      "co": "Чадний газ",
      "water": "Вода",
      "unknown": "Невідомо",
      "camera": "Камера",
      "garage_door": "Гаражні двері",
      "garage": "Гаражні двері",
      "opening": "Отвір",
      "laser": "Лазерний промінь",
      "glass_break": "Розбите скло",
      "tamper": "Тампер",
      "gas": "Газ",
      "moisture": "Протікання води",
      "leak": "Протікання води",
      "occupancy": "Присутність",
      "presence": "Присутність",
      "heat": "Тепло",
      "sound": "Звук",
      "safety": "Безпека"
    },
    "actions": {
      "arm_home": "Охорона: вдома",
      "arm_away": "Охорона: поза домом",
      "arm_night": "Охорона: ніч",
      "arm_vacation": "Охорона: відпустка",
      "arm_custom_bypass": "Охорона: користувацький обхід",
      "disarm": "Зняти з охорони",
      "clear": "Очистити",
      "enter": "Ввести",
      "backspace": "Видалити символ",
      "history": "Історія",
      "guided_test": "Запустити керовану перевірку сигналізації"
    },
    "results": {
      "ok": "OK",
      "success": "Успішно",
      "failure": "Невдача",
      "failed": "Не вдалося",
      "error": "Помилка",
      "accepted": "Прийнято",
      "rejected": "Відхилено",
      "expired": "Прострочено",
      "cancelled": "Скасовано",
      "canceled": "Скасовано",
      "no_longer_applies": "Більше не застосовне"
    },
    "reasons": {
      "invalid_pin": "Недійсний PIN-код",
      "pin_required": "Потрібен PIN-код",
      "code_required": "Потрібен код",
      "locked_out": "Заблоковано",
      "lockout": "Заблоковано",
      "permission_denied": "У дозволі відмовлено",
      "not_allowed": "Не дозволено",
      "already_disarmed": "Уже знято з охорони",
      "already_armed": "Уже під охороною",
      "backend_error": "Помилка серверної частини",
      "ha_unavailable": "Home Assistant недоступний",
      "open_sensors": "Відкриті датчики",
      "location_fix_unconfirmed": "Не вдалося підтвердити розташування"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Сутність Home Assistant",
      "manual": "Вручну",
      "keypad": "Клавіатура",
      "smart_card": "Розумна картка сигналізації",
      "card_gesture": "Жест на картці",
      "esphome": "ESPHome",
      "esphome_panel": "Панель ESPHome",
      "pin": "PIN-код",
      "service": "Служба",
      "test": "Перевірка"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Примус",
      "emergency": "Екстрена ситуація",
      "sos_incident": "Інцидент SOS",
      "duress_incident": "Інцидент примусу",
      "alarm_notification": "Сповіщення про тривогу"
    }
  },
  "tr": {
    "mode_states": {
      "disarmed": "Devre dışı",
      "armed_home": "Kurulu (evde)",
      "armed_away": "Kurulu (dışarıda)",
      "armed_night": "Kurulu (gece)",
      "armed_vacation": "Kurulu (tatil)",
      "armed_custom_bypass": "Kurulu (özel atlama)",
      "triggered": "Tetiklendi",
      "pending": "Beklemede",
      "arming": "Kuruluyor",
      "arming_home": "Kuruluyor (evde)",
      "arming_away": "Kuruluyor (dışarıda)",
      "sos_triggered": "SOS / Zorlama tetiklendi",
      "sos_cleared": "SOS / Zorlama çözüldü"
    },
    "modes": {
      "disarmed": "Devre dışı",
      "armed_home": "Kurulu (evde)",
      "armed_away": "Kurulu (dışarıda)",
      "armed_night": "Kurulu (gece)",
      "armed_vacation": "Kurulu (tatil)",
      "armed_custom_bypass": "Özel atlama",
      "triggered": "Tetiklendi",
      "pending": "Beklemede",
      "arming": "Kuruluyor",
      "arming_home": "Kuruluyor (evde)",
      "arming_away": "Kuruluyor (dışarıda)",
      "sos_triggered": "SOS / Zorlama tetiklendi",
      "sos_cleared": "SOS / Zorlama çözüldü"
    },
    "severity": {
      "info": "Bilgi",
      "warning": "Dikkat",
      "critical": "Kritik",
      "emergency": "Acil durum"
    },
    "sensor_types": {
      "door": "Kapı",
      "contact": "Kontak",
      "window": "Pencere",
      "pir": "Hareket (PIR)",
      "motion": "Hareket",
      "rf": "RF Sinyali",
      "remote": "Uzaktan kumanda / Düğme",
      "vibration": "Titreşim",
      "smoke": "Duman",
      "co": "Karbon monoksit",
      "water": "Su",
      "unknown": "Bilinmiyor",
      "camera": "Kamera",
      "garage_door": "Garaj kapısı",
      "garage": "Garaj kapısı",
      "opening": "Açıklık",
      "laser": "Lazer ışını",
      "glass_break": "Cam kırılması",
      "tamper": "Kurcalama",
      "gas": "Gaz",
      "moisture": "Su sızıntısı",
      "leak": "Su sızıntısı",
      "occupancy": "Doluluk",
      "presence": "Varlık",
      "heat": "Isı",
      "sound": "Ses",
      "safety": "Güvenlik"
    },
    "actions": {
      "arm_home": "Evde kur",
      "arm_away": "Dışarıda kur",
      "arm_night": "Gece kur",
      "arm_vacation": "Tatil kur",
      "arm_custom_bypass": "Özel atlama kur",
      "disarm": "Devre dışı bırak",
      "clear": "Temizle",
      "enter": "Gir",
      "backspace": "Geri sil",
      "history": "Geçmiş",
      "guided_test": "Yönlendirmeli alarm testini çalıştır"
    },
    "results": {
      "ok": "Tamam",
      "success": "Başarılı",
      "failure": "Başarısız",
      "failed": "Başarısız",
      "error": "Hata",
      "accepted": "Kabul edildi",
      "rejected": "Reddedildi",
      "expired": "Süresi doldu",
      "cancelled": "İptal edildi",
      "canceled": "İptal edildi",
      "no_longer_applies": "Artık geçerli değil"
    },
    "reasons": {
      "invalid_pin": "Geçersiz PIN",
      "pin_required": "PIN gerekli",
      "code_required": "Kod gerekli",
      "locked_out": "Kilitlendi",
      "lockout": "Kilitlendi",
      "permission_denied": "İzin reddedildi",
      "not_allowed": "İzin verilmiyor",
      "already_disarmed": "Zaten devre dışı",
      "already_armed": "Zaten kurulu",
      "backend_error": "Arka uç hatası",
      "ha_unavailable": "Home Assistant kullanılamıyor",
      "open_sensors": "Açık sensörler",
      "location_fix_unconfirmed": "Konum doğrulanamadı"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant varlığı",
      "manual": "Elle",
      "keypad": "Tuş takımı",
      "smart_card": "Akıllı Alarm Kartı",
      "card_gesture": "Kart hareketi",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome paneli",
      "pin": "PIN",
      "service": "Hizmet",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Zorlama",
      "emergency": "Acil durum",
      "sos_incident": "SOS olayı",
      "duress_incident": "Zorlama olayı",
      "alarm_notification": "Alarm bildirimi"
    }
  },
  "el": {
    "mode_states": {
      "disarmed": "Αφοπλισμένο",
      "armed_home": "Οπλισμένο (σπίτι)",
      "armed_away": "Οπλισμένο (εκτός)",
      "armed_night": "Οπλισμένο (νύχτα)",
      "armed_vacation": "Οπλισμένο (διακοπές)",
      "armed_custom_bypass": "Οπλισμένο (προσαρμοσμένη παράκαμψη)",
      "triggered": "Ενεργοποιήθηκε",
      "pending": "Σε αναμονή",
      "arming": "Οπλισμός",
      "arming_home": "Οπλισμός (σπίτι)",
      "arming_away": "Οπλισμός (εκτός)",
      "sos_triggered": "Ενεργοποιήθηκε SOS / Καταναγκασμός",
      "sos_cleared": "Επιλύθηκε SOS / Καταναγκασμός"
    },
    "modes": {
      "disarmed": "Αφοπλισμένο",
      "armed_home": "Οπλισμένο (σπίτι)",
      "armed_away": "Οπλισμένο (εκτός)",
      "armed_night": "Οπλισμένο (νύχτα)",
      "armed_vacation": "Οπλισμένο (διακοπές)",
      "armed_custom_bypass": "Προσαρμοσμένη παράκαμψη",
      "triggered": "Ενεργοποιήθηκε",
      "pending": "Σε αναμονή",
      "arming": "Οπλισμός",
      "arming_home": "Οπλισμός (σπίτι)",
      "arming_away": "Οπλισμός (εκτός)",
      "sos_triggered": "Ενεργοποιήθηκε SOS / Καταναγκασμός",
      "sos_cleared": "Επιλύθηκε SOS / Καταναγκασμός"
    },
    "severity": {
      "info": "Πληροφορία",
      "warning": "Προειδοποίηση",
      "critical": "Κρίσιμο",
      "emergency": "Επείγον"
    },
    "sensor_types": {
      "door": "Πόρτα",
      "contact": "Επαφή",
      "window": "Παράθυρο",
      "pir": "Κίνηση (PIR)",
      "motion": "Κίνηση",
      "rf": "Σήμα RF",
      "remote": "Τηλεχειριστήριο / Κουμπί",
      "vibration": "Κραδασμός",
      "smoke": "Καπνός",
      "co": "Μονοξείδιο του άνθρακα",
      "water": "Νερό",
      "unknown": "Άγνωστο",
      "camera": "Κάμερα",
      "garage_door": "Πόρτα γκαράζ",
      "garage": "Πόρτα γκαράζ",
      "opening": "Άνοιγμα",
      "laser": "Δέσμη λέιζερ",
      "glass_break": "Θραύση γυαλιού",
      "tamper": "Παραβίαση",
      "gas": "Αέριο",
      "moisture": "Διαρροή νερού",
      "leak": "Διαρροή νερού",
      "occupancy": "Κατάληψη χώρου",
      "presence": "Παρουσία",
      "heat": "Θερμότητα",
      "sound": "Ήχος",
      "safety": "Ασφάλεια"
    },
    "actions": {
      "arm_home": "Οπλισμός: Σπίτι",
      "arm_away": "Οπλισμός: Εκτός",
      "arm_night": "Οπλισμός: Νύχτα",
      "arm_vacation": "Οπλισμός: Διακοπές",
      "arm_custom_bypass": "Οπλισμός: Προσαρμοσμένη παράκαμψη",
      "disarm": "Αφοπλισμός",
      "clear": "Εκκαθάριση",
      "enter": "Enter",
      "backspace": "Backspace",
      "history": "Ιστορικό",
      "guided_test": "Εκτέλεση καθοδηγούμενης δοκιμής συναγερμού"
    },
    "results": {
      "ok": "OK",
      "success": "Επιτυχία",
      "failure": "Αποτυχία",
      "failed": "Απέτυχε",
      "error": "Σφάλμα",
      "accepted": "Έγινε δεκτή",
      "rejected": "Απορρίφθηκε",
      "expired": "Έληξε",
      "cancelled": "Ακυρώθηκε",
      "canceled": "Ακυρώθηκε",
      "no_longer_applies": "Δεν ισχύει πλέον"
    },
    "reasons": {
      "invalid_pin": "Μη έγκυρο PIN",
      "pin_required": "Απαιτείται PIN",
      "code_required": "Απαιτείται κωδικός",
      "locked_out": "Κλειδωμένο",
      "lockout": "Κλειδωμένο",
      "permission_denied": "Η άδεια απορρίφθηκε",
      "not_allowed": "Δεν επιτρέπεται",
      "already_disarmed": "Ήδη αφοπλισμένο",
      "already_armed": "Ήδη οπλισμένο",
      "backend_error": "Σφάλμα backend",
      "ha_unavailable": "Το Home Assistant δεν είναι διαθέσιμο",
      "open_sensors": "Ανοιχτοί αισθητήρες",
      "location_fix_unconfirmed": "Δεν ήταν δυνατή η επιβεβαίωση της τοποθεσίας"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Οντότητα Home Assistant",
      "manual": "Χειροκίνητα",
      "keypad": "Πληκτρολόγιο",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Χειρονομία κάρτας",
      "esphome": "ESPHome",
      "esphome_panel": "Πάνελ ESPHome",
      "pin": "PIN",
      "service": "Υπηρεσία",
      "test": "Δοκιμή"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Καταναγκασμός",
      "emergency": "Έκτακτη ανάγκη",
      "sos_incident": "Περιστατικό SOS",
      "duress_incident": "Περιστατικό καταναγκασμού",
      "alarm_notification": "Ειδοποίηση συναγερμού"
    }
  },
  "sv": {
    "mode_states": {
      "disarmed": "Avlarmat",
      "armed_home": "Larmat hemma",
      "armed_away": "Larmat borta",
      "armed_night": "Larmat natt",
      "armed_vacation": "Larmat semester",
      "armed_custom_bypass": "Larmat med anpassad förbikoppling",
      "triggered": "Utlöst",
      "pending": "Väntar",
      "arming": "Larmar",
      "arming_home": "Larmar hemma",
      "arming_away": "Larmar borta",
      "sos_triggered": "SOS / Tvång utlöst",
      "sos_cleared": "SOS / Tvång avslutat"
    },
    "modes": {
      "disarmed": "Avlarmat",
      "armed_home": "Larmat hemma",
      "armed_away": "Larmat borta",
      "armed_night": "Larmat natt",
      "armed_vacation": "Larmat semester",
      "armed_custom_bypass": "Anpassad förbikoppling",
      "triggered": "Utlöst",
      "pending": "Väntar",
      "arming": "Larmar",
      "arming_home": "Larmar hemma",
      "arming_away": "Larmar borta",
      "sos_triggered": "SOS / Tvång utlöst",
      "sos_cleared": "SOS / Tvång avslutat"
    },
    "severity": {
      "info": "Info",
      "warning": "Varning",
      "critical": "Kritisk",
      "emergency": "Nödläge"
    },
    "sensor_types": {
      "door": "Dörr",
      "contact": "Kontakt",
      "window": "Fönster",
      "pir": "Rörelse (PIR)",
      "motion": "Rörelse",
      "rf": "RF-signal",
      "remote": "Fjärrkontroll / Knapp",
      "vibration": "Vibration",
      "smoke": "Rök",
      "co": "Kolmonoxid",
      "water": "Vatten",
      "unknown": "Okänd",
      "camera": "Kamera",
      "garage_door": "Garageport",
      "garage": "Garageport",
      "opening": "Öppning",
      "laser": "Laserstråle",
      "glass_break": "Glaskross",
      "tamper": "Sabotage",
      "gas": "Gas",
      "moisture": "Vattenläcka",
      "leak": "Vattenläcka",
      "occupancy": "Närvaro",
      "presence": "Närvaro",
      "heat": "Värme",
      "sound": "Ljud",
      "safety": "Säkerhet"
    },
    "actions": {
      "arm_home": "Larma hemma",
      "arm_away": "Larma borta",
      "arm_night": "Larma natt",
      "arm_vacation": "Larma semester",
      "arm_custom_bypass": "Larma med anpassad förbikoppling",
      "disarm": "Larma av",
      "clear": "Rensa",
      "enter": "Enter",
      "backspace": "Backsteg",
      "history": "Historik",
      "guided_test": "Kör guidat larmtest"
    },
    "results": {
      "ok": "OK",
      "success": "Lyckades",
      "failure": "Misslyckande",
      "failed": "Misslyckades",
      "error": "Fel",
      "accepted": "Godkänd",
      "rejected": "Avvisad",
      "expired": "Utgången",
      "cancelled": "Avbruten",
      "canceled": "Avbruten",
      "no_longer_applies": "Gäller inte längre"
    },
    "reasons": {
      "invalid_pin": "Ogiltig PIN",
      "pin_required": "PIN krävs",
      "code_required": "Kod krävs",
      "locked_out": "Utelåst",
      "lockout": "Utelåst",
      "permission_denied": "Behörighet nekad",
      "not_allowed": "Inte tillåtet",
      "already_disarmed": "Redan avlarmat",
      "already_armed": "Redan påslaget",
      "backend_error": "Backend-fel",
      "ha_unavailable": "Home Assistant otillgängligt",
      "open_sensors": "Öppna sensorer",
      "location_fix_unconfirmed": "Platsen kunde inte bekräftas"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant-entitet",
      "manual": "Manuell",
      "keypad": "Knappsats",
      "smart_card": "Smart larmkort",
      "card_gesture": "Kortgest",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome-panel",
      "pin": "PIN",
      "service": "Tjänst",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Tvång",
      "emergency": "Nödläge",
      "sos_incident": "SOS-incident",
      "duress_incident": "Tvångsincident",
      "alarm_notification": "Larmavisering"
    }
  },
  "nb": {
    "mode_states": {
      "disarmed": "Deaktivert",
      "armed_home": "Aktivert hjemme",
      "armed_away": "Aktivert borte",
      "armed_night": "Aktivert natt",
      "armed_vacation": "Aktivert ferie",
      "armed_custom_bypass": "Aktivert tilpasset omgåelse",
      "triggered": "Utløst",
      "pending": "Venter",
      "arming": "Aktiverer",
      "arming_home": "Aktiverer hjemme",
      "arming_away": "Aktiverer borte",
      "sos_triggered": "SOS / Tvang utløst",
      "sos_cleared": "SOS / Tvang avsluttet"
    },
    "modes": {
      "disarmed": "Deaktivert",
      "armed_home": "Aktivert hjemme",
      "armed_away": "Aktivert borte",
      "armed_night": "Aktivert natt",
      "armed_vacation": "Aktivert ferie",
      "armed_custom_bypass": "Tilpasset omgåelse",
      "triggered": "Utløst",
      "pending": "Venter",
      "arming": "Aktiverer",
      "arming_home": "Aktiverer hjemme",
      "arming_away": "Aktiverer borte",
      "sos_triggered": "SOS / Tvang utløst",
      "sos_cleared": "SOS / Tvang avsluttet"
    },
    "severity": {
      "info": "Info",
      "warning": "Advarsel",
      "critical": "Kritisk",
      "emergency": "Nød"
    },
    "sensor_types": {
      "door": "Dør",
      "contact": "Kontakt",
      "window": "Vindu",
      "pir": "Bevegelse (PIR)",
      "motion": "Bevegelse",
      "rf": "RF-signal",
      "remote": "Fjernkontroll / knapp",
      "vibration": "Vibrasjon",
      "smoke": "Røyk",
      "co": "Karbonmonoksid",
      "water": "Vann",
      "unknown": "Ukjent",
      "camera": "Kamera",
      "garage_door": "Garasjeport",
      "garage": "Garasjeport",
      "opening": "Åpning",
      "laser": "Laserstråle",
      "glass_break": "Knust glass",
      "tamper": "Sabotasje",
      "gas": "Gass",
      "moisture": "Vannlekkasje",
      "leak": "Vannlekkasje",
      "occupancy": "Tilstedeværelse",
      "presence": "Nærvær",
      "heat": "Varme",
      "sound": "Lyd",
      "safety": "Sikkerhet"
    },
    "actions": {
      "arm_home": "Aktiver hjemme",
      "arm_away": "Aktiver borte",
      "arm_night": "Aktiver natt",
      "arm_vacation": "Aktiver ferie",
      "arm_custom_bypass": "Aktiver tilpasset omgåelse",
      "disarm": "Deaktiver",
      "clear": "Tøm",
      "enter": "Enter",
      "backspace": "Slett",
      "history": "Historikk",
      "guided_test": "Kjør guidet alarmtest"
    },
    "results": {
      "ok": "OK",
      "success": "Vellykket",
      "failure": "Feil",
      "failed": "Mislyktes",
      "error": "Feil",
      "accepted": "Godtatt",
      "rejected": "Avvist",
      "expired": "Utløpt",
      "cancelled": "Avbrutt",
      "canceled": "Avbrutt",
      "no_longer_applies": "Gjelder ikke lenger"
    },
    "reasons": {
      "invalid_pin": "Ugyldig PIN",
      "pin_required": "PIN kreves",
      "code_required": "Kode kreves",
      "locked_out": "Utestengt",
      "lockout": "Utestengt",
      "permission_denied": "Tillatelse nektet",
      "not_allowed": "Ikke tillatt",
      "already_disarmed": "Allerede deaktivert",
      "already_armed": "Allerede aktivert",
      "backend_error": "Backend-feil",
      "ha_unavailable": "Home Assistant utilgjengelig",
      "open_sensors": "Åpne sensorer",
      "location_fix_unconfirmed": "Posisjonen kunne ikke bekreftes"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant-entitet",
      "manual": "Manuell",
      "keypad": "Tastatur",
      "smart_card": "Smart alarmkort",
      "card_gesture": "Kortgest",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome-panel",
      "pin": "PIN",
      "service": "Tjeneste",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Tvang",
      "emergency": "Nød",
      "sos_incident": "SOS-hendelse",
      "duress_incident": "Tvangshendelse",
      "alarm_notification": "Alarmvarsel"
    }
  },
  "da": {
    "mode_states": {
      "disarmed": "Frakoblet",
      "armed_home": "Tilkoblet hjemme",
      "armed_away": "Tilkoblet ude",
      "armed_night": "Tilkoblet nat",
      "armed_vacation": "Tilkoblet ferie",
      "armed_custom_bypass": "Tilkoblet med tilpasset omgåelse",
      "triggered": "Udløst",
      "pending": "Afventer",
      "arming": "Tilkobler",
      "arming_home": "Tilkobler hjemme",
      "arming_away": "Tilkobler ude",
      "sos_triggered": "SOS / Tvang udløst",
      "sos_cleared": "SOS / Tvang afsluttet"
    },
    "modes": {
      "disarmed": "Frakoblet",
      "armed_home": "Tilkoblet hjemme",
      "armed_away": "Tilkoblet ude",
      "armed_night": "Tilkoblet nat",
      "armed_vacation": "Tilkoblet ferie",
      "armed_custom_bypass": "Tilpasset omgåelse",
      "triggered": "Udløst",
      "pending": "Afventer",
      "arming": "Tilkobler",
      "arming_home": "Tilkobler hjemme",
      "arming_away": "Tilkobler ude",
      "sos_triggered": "SOS / Tvang udløst",
      "sos_cleared": "SOS / Tvang afsluttet"
    },
    "severity": {
      "info": "Info",
      "warning": "Advarsel",
      "critical": "Kritisk",
      "emergency": "Nødsituation"
    },
    "sensor_types": {
      "door": "Dør",
      "contact": "Kontakt",
      "window": "Vindue",
      "pir": "Bevægelse (PIR)",
      "motion": "Bevægelse",
      "rf": "RF-signal",
      "remote": "Fjernbetjening / knap",
      "vibration": "Vibration",
      "smoke": "Røg",
      "co": "Kulilte",
      "water": "Vand",
      "unknown": "Ukendt",
      "camera": "Kamera",
      "garage_door": "Garageport",
      "garage": "Garageport",
      "opening": "Åbning",
      "laser": "Laserstråle",
      "glass_break": "Glasknusning",
      "tamper": "Sabotage",
      "gas": "Gas",
      "moisture": "Vandlækage",
      "leak": "Vandlækage",
      "occupancy": "Tilstedeværelse",
      "presence": "Nærvær",
      "heat": "Varme",
      "sound": "Lyd",
      "safety": "Sikkerhed"
    },
    "actions": {
      "arm_home": "Tilkobl hjemme",
      "arm_away": "Tilkobl ude",
      "arm_night": "Tilkobl nat",
      "arm_vacation": "Tilkobl ferie",
      "arm_custom_bypass": "Tilkobl med tilpasset omgåelse",
      "disarm": "Frakobl",
      "clear": "Ryd",
      "enter": "Enter",
      "backspace": "Slet",
      "history": "Historik",
      "guided_test": "Kør guidet alarmtest"
    },
    "results": {
      "ok": "OK",
      "success": "Lykkedes",
      "failure": "Fejl",
      "failed": "Mislykkedes",
      "error": "Fejl",
      "accepted": "Accepteret",
      "rejected": "Afvist",
      "expired": "Udløbet",
      "cancelled": "Annulleret",
      "canceled": "Annulleret",
      "no_longer_applies": "Gælder ikke længere"
    },
    "reasons": {
      "invalid_pin": "Ugyldig PIN",
      "pin_required": "PIN påkrævet",
      "code_required": "Kode påkrævet",
      "locked_out": "Udelukket",
      "lockout": "Udelukket",
      "permission_denied": "Tilladelse nægtet",
      "not_allowed": "Ikke tilladt",
      "already_disarmed": "Allerede frakoblet",
      "already_armed": "Allerede tilkoblet",
      "backend_error": "Backendfejl",
      "ha_unavailable": "Home Assistant utilgængelig",
      "open_sensors": "Åbne sensorer",
      "location_fix_unconfirmed": "Placeringen kunne ikke bekræftes"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant-entitet",
      "manual": "Manuel",
      "keypad": "Tastatur",
      "smart_card": "Smart alarmkort",
      "card_gesture": "Kortbevægelse",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome-panel",
      "pin": "PIN",
      "service": "Tjeneste",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Tvang",
      "emergency": "Nødsituation",
      "sos_incident": "SOS-hændelse",
      "duress_incident": "Tvangshændelse",
      "alarm_notification": "Alarmunderretning"
    }
  },
  "fi": {
    "mode_states": {
      "disarmed": "Viritys poistettu",
      "armed_home": "Viritetty kotona",
      "armed_away": "Viritetty poissa",
      "armed_night": "Viritetty yöksi",
      "armed_vacation": "Viritetty lomalle",
      "armed_custom_bypass": "Viritetty mukautetulla ohituksella",
      "triggered": "Lauennut",
      "pending": "Odottaa",
      "arming": "Viritetään",
      "arming_home": "Viritetään kotona",
      "arming_away": "Viritetään poissa",
      "sos_triggered": "SOS / Pakko lauennut",
      "sos_cleared": "SOS / Pakko suljettu"
    },
    "modes": {
      "disarmed": "Viritys poistettu",
      "armed_home": "Viritetty kotona",
      "armed_away": "Viritetty poissa",
      "armed_night": "Viritetty yöksi",
      "armed_vacation": "Viritetty lomalle",
      "armed_custom_bypass": "Mukautettu ohitus",
      "triggered": "Lauennut",
      "pending": "Odottaa",
      "arming": "Viritetään",
      "arming_home": "Viritetään kotona",
      "arming_away": "Viritetään poissa",
      "sos_triggered": "SOS / Pakko lauennut",
      "sos_cleared": "SOS / Pakko suljettu"
    },
    "severity": {
      "info": "Info",
      "warning": "Varoitus",
      "critical": "Kriittinen",
      "emergency": "Hätä"
    },
    "sensor_types": {
      "door": "Ovi",
      "contact": "Kontakti",
      "window": "Ikkuna",
      "pir": "Liike (PIR)",
      "motion": "Liike",
      "rf": "RF-signaali",
      "remote": "Kaukosäädin / painike",
      "vibration": "Tärinä",
      "smoke": "Savu",
      "co": "Hiilimonoksidi",
      "water": "Vesi",
      "unknown": "Tuntematon",
      "camera": "Kamera",
      "garage_door": "Autotallin ovi",
      "garage": "Autotallin ovi",
      "opening": "Aukko",
      "laser": "Lasersäde",
      "glass_break": "Lasin rikkoutuminen",
      "tamper": "Peukalointi",
      "gas": "Kaasu",
      "moisture": "Vesivuoto",
      "leak": "Vesivuoto",
      "occupancy": "Läsnäolo",
      "presence": "Läsnäolo",
      "heat": "Lämpö",
      "sound": "Ääni",
      "safety": "Turvallisuus"
    },
    "actions": {
      "arm_home": "Viritä kotona",
      "arm_away": "Viritä poissa",
      "arm_night": "Viritä yöksi",
      "arm_vacation": "Viritä lomalle",
      "arm_custom_bypass": "Viritä mukautetulla ohituksella",
      "disarm": "Poista viritys",
      "clear": "Tyhjennä",
      "enter": "Enter",
      "backspace": "Askelpalautin",
      "history": "Historia",
      "guided_test": "Suorita ohjattu hälytystesti"
    },
    "results": {
      "ok": "OK",
      "success": "Onnistui",
      "failure": "Epäonnistui",
      "failed": "Epäonnistui",
      "error": "Virhe",
      "accepted": "Hyväksytty",
      "rejected": "Hylätty",
      "expired": "Vanhentunut",
      "cancelled": "Peruttu",
      "canceled": "Peruttu",
      "no_longer_applies": "Ei enää päde"
    },
    "reasons": {
      "invalid_pin": "Virheellinen PIN",
      "pin_required": "PIN vaaditaan",
      "code_required": "Koodi vaaditaan",
      "locked_out": "Lukittu",
      "lockout": "Lukittu",
      "permission_denied": "Oikeus evätty",
      "not_allowed": "Ei sallittu",
      "already_disarmed": "Viritys on jo poistettu",
      "already_armed": "Jo viritetty",
      "backend_error": "Taustajärjestelmän virhe",
      "ha_unavailable": "Home Assistant ei saatavilla",
      "open_sensors": "Avoimet anturit",
      "location_fix_unconfirmed": "Sijaintia ei voitu vahvistaa"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant -entiteetti",
      "manual": "Manuaalinen",
      "keypad": "Näppäimistö",
      "smart_card": "Älyhälytyskortti",
      "card_gesture": "Kortin ele",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome-paneeli",
      "pin": "PIN",
      "service": "Palvelu",
      "test": "Testi"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Pakko",
      "emergency": "Hätätilanne",
      "sos_incident": "SOS-tapahtuma",
      "duress_incident": "Pakkotapahtuma",
      "alarm_notification": "Hälytysilmoitus"
    }
  },
  "hu": {
    "mode_states": {
      "disarmed": "Hatástalanítva",
      "armed_home": "Élesítve otthon",
      "armed_away": "Élesítve távol",
      "armed_night": "Élesítve éjszaka",
      "armed_vacation": "Élesítve szabadság",
      "armed_custom_bypass": "Élesítve egyéni kihagyással",
      "triggered": "Riasztás",
      "pending": "Függőben",
      "arming": "Élesítés folyamatban",
      "arming_home": "Élesítés folyamatban (otthon)",
      "arming_away": "Élesítés folyamatban (távol)",
      "sos_triggered": "SOS / Kényszer riasztás",
      "sos_cleared": "SOS / Kényszer lezárva"
    },
    "modes": {
      "disarmed": "Hatástalanítva",
      "armed_home": "Élesítve otthon",
      "armed_away": "Élesítve távol",
      "armed_night": "Élesítve éjszaka",
      "armed_vacation": "Élesítve szabadság",
      "armed_custom_bypass": "Egyéni kihagyás",
      "triggered": "Riasztás",
      "pending": "Függőben",
      "arming": "Élesítés",
      "arming_home": "Élesítés folyamatban (otthon)",
      "arming_away": "Élesítés folyamatban (távol)",
      "sos_triggered": "SOS / Kényszer riasztás",
      "sos_cleared": "SOS / Kényszer lezárva"
    },
    "severity": {
      "info": "Infó",
      "warning": "Figyelmeztetés",
      "critical": "Kritikus",
      "emergency": "Vészhelyzet"
    },
    "sensor_types": {
      "door": "Ajtó",
      "contact": "Érintkező",
      "window": "Ablak",
      "pir": "Mozgás (PIR)",
      "motion": "Mozgás",
      "rf": "RF-jel",
      "remote": "Távirányító / gomb",
      "vibration": "Rezgés",
      "smoke": "Füst",
      "co": "Szén-monoxid",
      "water": "Víz",
      "unknown": "Ismeretlen",
      "camera": "Kamera",
      "garage_door": "Garázsajtó",
      "garage": "Garázsajtó",
      "opening": "Nyílás",
      "laser": "Lézersorompó",
      "glass_break": "Üvegtörés",
      "tamper": "Szabotázs",
      "gas": "Gáz",
      "moisture": "Vízszivárgás",
      "leak": "Vízszivárgás",
      "occupancy": "Jelenlét (foglaltság)",
      "presence": "Jelenlét",
      "heat": "Hő",
      "sound": "Hang",
      "safety": "Biztonság"
    },
    "actions": {
      "arm_home": "Élesítés otthon",
      "arm_away": "Élesítés távol",
      "arm_night": "Élesítés éjszaka",
      "arm_vacation": "Élesítés szabadság",
      "arm_custom_bypass": "Élesítés egyéni kihagyással",
      "disarm": "Hatástalanítás",
      "clear": "Törlés",
      "enter": "Enter",
      "backspace": "Visszatörlés",
      "history": "Előzmények",
      "guided_test": "Vezetett riasztópróba futtatása"
    },
    "results": {
      "ok": "OK",
      "success": "Sikeres",
      "failure": "Hiba",
      "failed": "Sikertelen",
      "error": "Hiba",
      "accepted": "Elfogadva",
      "rejected": "Elutasítva",
      "expired": "Lejárt",
      "cancelled": "Megszakítva",
      "canceled": "Megszakítva",
      "no_longer_applies": "Már nem érvényes"
    },
    "reasons": {
      "invalid_pin": "Érvénytelen PIN",
      "pin_required": "PIN szükséges",
      "code_required": "Kód szükséges",
      "locked_out": "Zárolva",
      "lockout": "Zárolva",
      "permission_denied": "Az engedély megtagadva",
      "not_allowed": "Nem engedélyezett",
      "already_disarmed": "Már hatástalanítva",
      "already_armed": "Már élesítve",
      "backend_error": "Háttérrendszeri hiba",
      "ha_unavailable": "A Home Assistant nem elérhető",
      "open_sensors": "Nyitott érzékelők",
      "location_fix_unconfirmed": "A tartózkodási helyet nem sikerült megerősíteni"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant entitás",
      "manual": "Kézi",
      "keypad": "Billentyűzet",
      "smart_card": "Okos riasztókártya",
      "card_gesture": "Kártyagesztus",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "Szolgáltatás",
      "test": "Teszt"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Kényszer",
      "emergency": "Vészhelyzet",
      "sos_incident": "SOS-incidens",
      "duress_incident": "Kényszerincidens",
      "alarm_notification": "Riasztási értesítés"
    }
  },
  "sk": {
    "mode_states": {
      "disarmed": "Odstrážené",
      "armed_home": "Zastrážené doma",
      "armed_away": "Zastrážené preč",
      "armed_night": "Zastrážené na noc",
      "armed_vacation": "Zastrážené na dovolenku",
      "armed_custom_bypass": "Zastrážené s vlastným vyradením",
      "triggered": "Alarm spustený",
      "pending": "Čaká",
      "arming": "Zastrážovanie",
      "arming_home": "Zastrážovanie doma",
      "arming_away": "Zastrážovanie preč",
      "sos_triggered": "SOS / Nátlak spustený",
      "sos_cleared": "SOS / Nátlak uzavretý"
    },
    "modes": {
      "disarmed": "Odstrážené",
      "armed_home": "Zastrážené doma",
      "armed_away": "Zastrážené preč",
      "armed_night": "Zastrážené na noc",
      "armed_vacation": "Zastrážené na dovolenku",
      "armed_custom_bypass": "Vlastné vyradenie",
      "triggered": "Alarm spustený",
      "pending": "Čaká",
      "arming": "Zastrážovanie",
      "arming_home": "Zastrážovanie doma",
      "arming_away": "Zastrážovanie preč",
      "sos_triggered": "SOS / Nátlak spustený",
      "sos_cleared": "SOS / Nátlak uzavretý"
    },
    "severity": {
      "info": "Informácia",
      "warning": "Varovanie",
      "critical": "Kritická",
      "emergency": "Núdzová"
    },
    "sensor_types": {
      "door": "Dvere",
      "contact": "Kontakt",
      "window": "Okno",
      "pir": "Pohyb (PIR)",
      "motion": "Pohyb",
      "rf": "RF signál",
      "remote": "Diaľkový ovládač / tlačidlo",
      "vibration": "Vibrácie",
      "smoke": "Dym",
      "co": "Oxid uhoľnatý",
      "water": "Voda",
      "unknown": "Neznáme",
      "camera": "Kamera",
      "garage_door": "Garážové dvere",
      "garage": "Garážové dvere",
      "opening": "Otvor",
      "laser": "Laserový lúč",
      "glass_break": "Rozbitie skla",
      "tamper": "Sabotáž",
      "gas": "Plyn",
      "moisture": "Únik vody",
      "leak": "Únik vody",
      "occupancy": "Obsadenosť",
      "presence": "Prítomnosť",
      "heat": "Teplo",
      "sound": "Zvuk",
      "safety": "Bezpečnosť"
    },
    "actions": {
      "arm_home": "Zastrážiť doma",
      "arm_away": "Zastrážiť preč",
      "arm_night": "Zastrážiť na noc",
      "arm_vacation": "Zastrážiť na dovolenku",
      "arm_custom_bypass": "Zastrážiť s vlastným vyradením",
      "disarm": "Odstrážiť",
      "clear": "Vymazať",
      "enter": "Enter",
      "backspace": "Backspace",
      "history": "História",
      "guided_test": "Spustiť sprievodný test alarmu"
    },
    "results": {
      "ok": "OK",
      "success": "Úspech",
      "failure": "Zlyhanie",
      "failed": "Zlyhalo",
      "error": "Chyba",
      "accepted": "Prijaté",
      "rejected": "Odmietnuté",
      "expired": "Vypršalo",
      "cancelled": "Zrušené",
      "canceled": "Zrušené",
      "no_longer_applies": "Už neplatí"
    },
    "reasons": {
      "invalid_pin": "Neplatný PIN",
      "pin_required": "Vyžaduje sa PIN",
      "code_required": "Vyžaduje sa kód",
      "locked_out": "Zamknuté",
      "lockout": "Zamknuté",
      "permission_denied": "Povolenie zamietnuté",
      "not_allowed": "Nepovolené",
      "already_disarmed": "Už odstrážené",
      "already_armed": "Už zastrážené",
      "backend_error": "Chyba backendu",
      "ha_unavailable": "Home Assistant nedostupný",
      "open_sensors": "Otvorené senzory",
      "location_fix_unconfirmed": "Polohu sa nepodarilo potvrdiť"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entita Home Assistant",
      "manual": "Ručne",
      "keypad": "Klávesnica",
      "smart_card": "Inteligentná karta alarmu",
      "card_gesture": "Gesto karty",
      "esphome": "ESPHome",
      "esphome_panel": "Panel ESPHome",
      "pin": "PIN",
      "service": "Služba",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Nátlak",
      "emergency": "Núdza",
      "sos_incident": "Incident SOS",
      "duress_incident": "Incident nátlaku",
      "alarm_notification": "Upozornenie alarmu"
    }
  },
  "sl": {
    "mode_states": {
      "disarmed": "Izklopljeno",
      "armed_home": "Vklopljeno – doma",
      "armed_away": "Vklopljeno – odsoten",
      "armed_night": "Vklopljeno – ponoči",
      "armed_vacation": "Vklopljeno – dopust",
      "armed_custom_bypass": "Vklopljeno – prilagojena izključitev",
      "triggered": "Alarm sprožen",
      "pending": "Čaka",
      "arming": "Vklapljanje",
      "arming_home": "Vklapljanje – doma",
      "arming_away": "Vklapljanje – odsoten",
      "sos_triggered": "SOS / Prisila sprožena",
      "sos_cleared": "SOS / Prisila zaključena"
    },
    "modes": {
      "disarmed": "Izklopljeno",
      "armed_home": "Vklopljeno – doma",
      "armed_away": "Vklopljeno – odsoten",
      "armed_night": "Vklopljeno – ponoči",
      "armed_vacation": "Vklopljeno – dopust",
      "armed_custom_bypass": "Prilagojena izključitev",
      "triggered": "Sprožen",
      "pending": "Čaka",
      "arming": "Vklapljanje",
      "arming_home": "Vklapljanje – doma",
      "arming_away": "Vklapljanje – odsoten",
      "sos_triggered": "SOS / Prisila sprožena",
      "sos_cleared": "SOS / Prisila zaključena"
    },
    "severity": {
      "info": "Informacija",
      "warning": "Opozorilo",
      "critical": "Kritično",
      "emergency": "Nujno"
    },
    "sensor_types": {
      "door": "Vrata",
      "contact": "Kontakt",
      "window": "Okno",
      "pir": "Gibanje (PIR)",
      "motion": "Gibanje",
      "rf": "RF signal",
      "remote": "Daljinec / Gumb",
      "vibration": "Vibracije",
      "smoke": "Dim",
      "co": "Ogljikov monoksid",
      "water": "Voda",
      "unknown": "Neznano",
      "camera": "Kamera",
      "garage_door": "Garažna vrata",
      "garage": "Garažna vrata",
      "opening": "Odprtina",
      "laser": "Laserski žarek",
      "glass_break": "Razbitje stekla",
      "tamper": "Sabotaža",
      "gas": "Plin",
      "moisture": "Uhajanje vode",
      "leak": "Uhajanje vode",
      "occupancy": "Zasedenost",
      "presence": "Prisotnost",
      "heat": "Toplota",
      "sound": "Zvok",
      "safety": "Varnost"
    },
    "actions": {
      "arm_home": "Vklopi – doma",
      "arm_away": "Vklopi – odsoten",
      "arm_night": "Vklopi – ponoči",
      "arm_vacation": "Vklopi – dopust",
      "arm_custom_bypass": "Vklopi – prilagojena izključitev",
      "disarm": "Izklopi",
      "clear": "Počisti",
      "enter": "Enter",
      "backspace": "Backspace",
      "history": "Zgodovina",
      "guided_test": "Zaženi vodeni preizkus alarma"
    },
    "results": {
      "ok": "V redu",
      "success": "Uspeh",
      "failure": "Neuspeh",
      "failed": "Ni uspelo",
      "error": "Napaka",
      "accepted": "Sprejeto",
      "rejected": "Zavrnjeno",
      "expired": "Poteklo",
      "cancelled": "Preklicano",
      "canceled": "Preklicano",
      "no_longer_applies": "Se ne uporablja več"
    },
    "reasons": {
      "invalid_pin": "Neveljaven PIN",
      "pin_required": "Zahtevan PIN",
      "code_required": "Zahtevana koda",
      "locked_out": "Zaklenjeno",
      "lockout": "Zaklenjeno",
      "permission_denied": "Dovoljenje zavrnjeno",
      "not_allowed": "Ni dovoljeno",
      "already_disarmed": "Že izklopljeno",
      "already_armed": "Že vklopljeno",
      "backend_error": "Napaka zaledja",
      "ha_unavailable": "Home Assistant ni na voljo",
      "open_sensors": "Odprti senzorji",
      "location_fix_unconfirmed": "Lokacije ni bilo mogoče potrditi"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entiteta Home Assistant",
      "manual": "Ročno",
      "keypad": "Tipkovnica",
      "smart_card": "Pametna kartica alarma",
      "card_gesture": "Poteza na kartici",
      "esphome": "ESPHome",
      "esphome_panel": "Plošča ESPHome",
      "pin": "PIN",
      "service": "Storitev",
      "test": "Preizkus"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Prisila",
      "emergency": "Nujni primer",
      "sos_incident": "Dogodek SOS",
      "duress_incident": "Dogodek prisile",
      "alarm_notification": "Obvestilo alarma"
    }
  },
  "hr": {
    "mode_states": {
      "disarmed": "Razoružano",
      "armed_home": "Naoružano – kod kuće",
      "armed_away": "Naoružano – odsutan",
      "armed_night": "Naoružano – noć",
      "armed_vacation": "Naoružano – odmor",
      "armed_custom_bypass": "Naoružano – prilagođeno zaobilaženje",
      "triggered": "Okinut",
      "pending": "Na čekanju",
      "arming": "Naoružavanje",
      "arming_home": "Naoružavanje – kod kuće",
      "arming_away": "Naoružavanje – odsutan",
      "sos_triggered": "SOS / Prisila okinuta",
      "sos_cleared": "SOS / Prisila zatvorena"
    },
    "modes": {
      "disarmed": "Razoružano",
      "armed_home": "Naoružano – kod kuće",
      "armed_away": "Naoružano – odsutan",
      "armed_night": "Naoružano – noć",
      "armed_vacation": "Naoružano – odmor",
      "armed_custom_bypass": "Prilagođeno zaobilaženje",
      "triggered": "Okinut",
      "pending": "Na čekanju",
      "arming": "Naoružavanje",
      "arming_home": "Naoružavanje – kod kuće",
      "arming_away": "Naoružavanje – odsutan",
      "sos_triggered": "SOS / Prisila okinuta",
      "sos_cleared": "SOS / Prisila zatvorena"
    },
    "severity": {
      "info": "Informacija",
      "warning": "Upozorenje",
      "critical": "Kritično",
      "emergency": "Hitno"
    },
    "sensor_types": {
      "door": "Vrata",
      "contact": "Kontakt",
      "window": "Prozor",
      "pir": "Kretanje (PIR)",
      "motion": "Kretanje",
      "rf": "RF signal",
      "remote": "Daljinski / tipka",
      "vibration": "Vibracija",
      "smoke": "Dim",
      "co": "Ugljikov monoksid",
      "water": "Voda",
      "unknown": "Nepoznato",
      "camera": "Kamera",
      "garage_door": "Garažna vrata",
      "garage": "Garažna vrata",
      "opening": "Otvor",
      "laser": "Laserska zraka",
      "glass_break": "Razbijanje stakla",
      "tamper": "Sabotaža",
      "gas": "Plin",
      "moisture": "Curenje vode",
      "leak": "Curenje vode",
      "occupancy": "Prisutnost u prostoru",
      "presence": "Prisutnost",
      "heat": "Toplina",
      "sound": "Zvuk",
      "safety": "Sigurnost"
    },
    "actions": {
      "arm_home": "Naoružaj – kod kuće",
      "arm_away": "Naoružaj – odsutan",
      "arm_night": "Naoružaj – noć",
      "arm_vacation": "Naoružaj – odmor",
      "arm_custom_bypass": "Naoružaj – prilagođeno zaobilaženje",
      "disarm": "Razoružaj",
      "clear": "Očisti",
      "enter": "Enter",
      "backspace": "Backspace",
      "history": "Povijest",
      "guided_test": "Pokreni vođeni test alarma"
    },
    "results": {
      "ok": "U redu",
      "success": "Uspjeh",
      "failure": "Neuspjeh",
      "failed": "Neuspjelo",
      "error": "Pogreška",
      "accepted": "Prihvaćeno",
      "rejected": "Odbijeno",
      "expired": "Isteklo",
      "cancelled": "Otkazano",
      "canceled": "Otkazano",
      "no_longer_applies": "Više ne vrijedi"
    },
    "reasons": {
      "invalid_pin": "Nevaljan PIN",
      "pin_required": "Potreban PIN",
      "code_required": "Potreban kod",
      "locked_out": "Zaključano",
      "lockout": "Zaključano",
      "permission_denied": "Dozvola odbijena",
      "not_allowed": "Nije dopušteno",
      "already_disarmed": "Već razoružano",
      "already_armed": "Već naoružano",
      "backend_error": "Pogreška pozadinskog sustava",
      "ha_unavailable": "Home Assistant nedostupan",
      "open_sensors": "Otvoreni senzori",
      "location_fix_unconfirmed": "Lokacija se nije mogla potvrditi"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entitet Home Assistanta",
      "manual": "Ručno",
      "keypad": "Tipkovnica",
      "smart_card": "Pametna kartica alarma",
      "card_gesture": "Gesta kartice",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "Usluga",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Prisila",
      "emergency": "Hitni slučaj",
      "sos_incident": "SOS događaj",
      "duress_incident": "Događaj prisile",
      "alarm_notification": "Obavijest o alarmu"
    }
  },
  "sr": {
    "mode_states": {
      "disarmed": "Деактивиран",
      "armed_home": "Активиран – код куће",
      "armed_away": "Активиран – одсутан",
      "armed_night": "Активиран – ноћ",
      "armed_vacation": "Активиран – одмор",
      "armed_custom_bypass": "Активиран – прилагођено заобилажење",
      "triggered": "Окинут",
      "pending": "На чекању",
      "arming": "Активирање",
      "arming_home": "Активирање – код куће",
      "arming_away": "Активирање – одсутан",
      "sos_triggered": "SOS / принуда окинута",
      "sos_cleared": "SOS / принуда поништена"
    },
    "modes": {
      "disarmed": "Деактивиран",
      "armed_home": "Активиран – код куће",
      "armed_away": "Активиран – одсутан",
      "armed_night": "Активиран – ноћ",
      "armed_vacation": "Активиран – одмор",
      "armed_custom_bypass": "Прилагођено заобилажење",
      "triggered": "Окинут",
      "pending": "На чекању",
      "arming": "Активирање",
      "arming_home": "Активирање – код куће",
      "arming_away": "Активирање – одсутан",
      "sos_triggered": "SOS / принуда окинута",
      "sos_cleared": "SOS / принуда поништена"
    },
    "severity": {
      "info": "Информација",
      "warning": "Упозорење",
      "critical": "Критично",
      "emergency": "Хитно"
    },
    "sensor_types": {
      "door": "Врата",
      "contact": "Контакт",
      "window": "Прозор",
      "pir": "Покрет (PIR)",
      "motion": "Покрет",
      "rf": "RF сигнал",
      "remote": "Даљински / дугме",
      "vibration": "Вибрација",
      "smoke": "Дим",
      "co": "Угљен-моноксид",
      "water": "Вода",
      "unknown": "Непознато",
      "camera": "Камера",
      "garage_door": "Гаражна врата",
      "garage": "Гаражна врата",
      "opening": "Отвор",
      "laser": "Ласерски сноп",
      "glass_break": "Разбијање стакла",
      "tamper": "Саботажа",
      "gas": "Гас",
      "moisture": "Цурење воде",
      "leak": "Цурење воде",
      "occupancy": "Присутност",
      "presence": "Присутност",
      "heat": "Топлота",
      "sound": "Звук",
      "safety": "Безбедност"
    },
    "actions": {
      "arm_home": "Активирај – код куће",
      "arm_away": "Активирај – одсутан",
      "arm_night": "Активирај – ноћ",
      "arm_vacation": "Активирај – одмор",
      "arm_custom_bypass": "Активирај са прилагођеним заобилажењем",
      "disarm": "Деактивирај",
      "clear": "Очисти",
      "enter": "Унеси",
      "backspace": "Брисање уназад",
      "history": "Историја",
      "guided_test": "Покрени вођени тест аларма"
    },
    "results": {
      "ok": "У реду",
      "success": "Успех",
      "failure": "Неуспех",
      "failed": "Неуспело",
      "error": "Грешка",
      "accepted": "Прихваћено",
      "rejected": "Одбијено",
      "expired": "Истекло",
      "cancelled": "Отказано",
      "canceled": "Отказано",
      "no_longer_applies": "Више не важи"
    },
    "reasons": {
      "invalid_pin": "Неисправан PIN",
      "pin_required": "Потребан PIN",
      "code_required": "Потребан код",
      "locked_out": "Закључано",
      "lockout": "Закључано",
      "permission_denied": "Дозвола одбијена",
      "not_allowed": "Није дозвољено",
      "already_disarmed": "Већ деактивирано",
      "already_armed": "Већ активирано",
      "backend_error": "Грешка позадинског система",
      "ha_unavailable": "Home Assistant недоступан",
      "open_sensors": "Отворени сензори",
      "location_fix_unconfirmed": "Локација није могла бити потврђена"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Ентитет Home Assistant-а",
      "manual": "Ручно",
      "keypad": "Тастатура",
      "smart_card": "Паметна картица аларма",
      "card_gesture": "Гестикулација картице",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome панел",
      "pin": "PIN",
      "service": "Услуга",
      "test": "Тест"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Принуда",
      "emergency": "Хитан случај",
      "sos_incident": "SOS догађај",
      "duress_incident": "Догађај принуде",
      "alarm_notification": "Обавештење о аларму"
    }
  },
  "zh-Hans": {
    "mode_states": {
      "disarmed": "已撤防",
      "armed_home": "在家布防",
      "armed_away": "离家布防",
      "armed_night": "夜间布防",
      "armed_vacation": "度假布防",
      "armed_custom_bypass": "自定义旁路布防",
      "triggered": "已触发",
      "pending": "等待中",
      "arming": "布防中",
      "arming_home": "在家布防中",
      "arming_away": "离家布防中",
      "sos_triggered": "SOS／胁迫已触发",
      "sos_cleared": "SOS／胁迫已解除"
    },
    "modes": {
      "disarmed": "已撤防",
      "armed_home": "在家布防",
      "armed_away": "离家布防",
      "armed_night": "夜间布防",
      "armed_vacation": "度假布防",
      "armed_custom_bypass": "自定义旁路",
      "triggered": "已触发",
      "pending": "等待中",
      "arming": "布防中",
      "arming_home": "在家布防中",
      "arming_away": "离家布防中",
      "sos_triggered": "SOS／胁迫已触发",
      "sos_cleared": "SOS／胁迫已解除"
    },
    "severity": {
      "info": "信息",
      "warning": "警告",
      "critical": "严重",
      "emergency": "紧急"
    },
    "sensor_types": {
      "door": "门",
      "contact": "触点",
      "window": "窗",
      "pir": "移动（PIR）",
      "motion": "移动",
      "rf": "RF 信号",
      "remote": "遥控器／按钮",
      "vibration": "振动",
      "smoke": "烟雾",
      "co": "一氧化碳",
      "water": "水",
      "unknown": "未知",
      "camera": "摄像头",
      "garage_door": "车库门",
      "garage": "车库门",
      "opening": "开口",
      "laser": "激光束",
      "glass_break": "玻璃破碎",
      "tamper": "防拆",
      "gas": "燃气",
      "moisture": "漏水",
      "leak": "漏水",
      "occupancy": "有人",
      "presence": "存在",
      "heat": "热",
      "sound": "声音",
      "safety": "安全"
    },
    "actions": {
      "arm_home": "在家布防",
      "arm_away": "离家布防",
      "arm_night": "夜间布防",
      "arm_vacation": "度假布防",
      "arm_custom_bypass": "自定义旁路布防",
      "disarm": "撤防",
      "clear": "清除",
      "enter": "确认",
      "backspace": "退格",
      "history": "历史",
      "guided_test": "运行警报引导测试"
    },
    "results": {
      "ok": "正常",
      "success": "成功",
      "failure": "失败",
      "failed": "失败",
      "error": "错误",
      "accepted": "已接受",
      "rejected": "已拒绝",
      "expired": "已过期",
      "cancelled": "已取消",
      "canceled": "已取消",
      "no_longer_applies": "已不再适用"
    },
    "reasons": {
      "invalid_pin": "无效的 PIN",
      "pin_required": "需要 PIN",
      "code_required": "需要代码",
      "locked_out": "已锁定",
      "lockout": "已锁定",
      "permission_denied": "权限被拒绝",
      "not_allowed": "不允许",
      "already_disarmed": "已处于撤防状态",
      "already_armed": "已处于布防状态",
      "backend_error": "后端错误",
      "ha_unavailable": "Home Assistant 不可用",
      "open_sensors": "传感器未关闭",
      "location_fix_unconfirmed": "无法确认位置"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant 实体",
      "manual": "手动",
      "keypad": "键盘",
      "smart_card": "智能警报卡片",
      "card_gesture": "卡片手势",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome 面板",
      "pin": "PIN",
      "service": "服务",
      "test": "测试"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "胁迫",
      "emergency": "紧急情况",
      "sos_incident": "SOS 事件",
      "duress_incident": "胁迫事件",
      "alarm_notification": "警报通知"
    }
  },
  "zh-Hant": {
    "mode_states": {
      "disarmed": "已撤防",
      "armed_home": "在家設防",
      "armed_away": "離家設防",
      "armed_night": "夜間設防",
      "armed_vacation": "度假設防",
      "armed_custom_bypass": "自訂略過設防",
      "triggered": "已觸發",
      "pending": "等待中",
      "arming": "正在設防",
      "arming_home": "正在設防（在家）",
      "arming_away": "正在設防（離家）",
      "sos_triggered": "SOS／脅迫已觸發",
      "sos_cleared": "SOS／脅迫已解除"
    },
    "modes": {
      "disarmed": "已撤防",
      "armed_home": "在家設防",
      "armed_away": "離家設防",
      "armed_night": "夜間設防",
      "armed_vacation": "度假設防",
      "armed_custom_bypass": "自訂略過",
      "triggered": "已觸發",
      "pending": "等待中",
      "arming": "正在設防",
      "arming_home": "正在設防（在家）",
      "arming_away": "正在設防（離家）",
      "sos_triggered": "SOS／脅迫已觸發",
      "sos_cleared": "SOS／脅迫已解除"
    },
    "severity": {
      "info": "資訊",
      "warning": "警告",
      "critical": "嚴重",
      "emergency": "緊急"
    },
    "sensor_types": {
      "door": "門",
      "contact": "接點",
      "window": "窗",
      "pir": "移動（PIR）",
      "motion": "移動",
      "rf": "RF 訊號",
      "remote": "遙控器／按鈕",
      "vibration": "振動",
      "smoke": "煙霧",
      "co": "一氧化碳",
      "water": "水",
      "unknown": "未知",
      "camera": "攝影機",
      "garage_door": "車庫門",
      "garage": "車庫門",
      "opening": "開口",
      "laser": "雷射光束",
      "glass_break": "玻璃破碎",
      "tamper": "防拆",
      "gas": "瓦斯",
      "moisture": "漏水",
      "leak": "漏水",
      "occupancy": "有人佔用",
      "presence": "在場",
      "heat": "熱",
      "sound": "聲音",
      "safety": "安全"
    },
    "actions": {
      "arm_home": "在家設防",
      "arm_away": "離家設防",
      "arm_night": "夜間設防",
      "arm_vacation": "度假設防",
      "arm_custom_bypass": "自訂略過設防",
      "disarm": "撤防",
      "clear": "清除",
      "enter": "輸入",
      "backspace": "退格",
      "history": "歷程記錄",
      "guided_test": "執行引導式警報測試"
    },
    "results": {
      "ok": "確定",
      "success": "成功",
      "failure": "失敗",
      "failed": "失敗",
      "error": "錯誤",
      "accepted": "已接受",
      "rejected": "已拒絕",
      "expired": "已過期",
      "cancelled": "已取消",
      "canceled": "已取消",
      "no_longer_applies": "已不適用"
    },
    "reasons": {
      "invalid_pin": "無效的 PIN",
      "pin_required": "需要 PIN",
      "code_required": "需要密碼",
      "locked_out": "已鎖定",
      "lockout": "已鎖定",
      "permission_denied": "權限被拒",
      "not_allowed": "不允許",
      "already_disarmed": "已撤防",
      "already_armed": "已設防",
      "backend_error": "後端錯誤",
      "ha_unavailable": "Home Assistant 無法使用",
      "open_sensors": "開啟的感測器",
      "location_fix_unconfirmed": "無法確認位置"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant 實體",
      "manual": "手動",
      "keypad": "鍵盤",
      "smart_card": "智慧警報卡片",
      "card_gesture": "卡片手勢",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome 面板",
      "pin": "PIN",
      "service": "服務",
      "test": "測試"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "脅迫",
      "emergency": "緊急",
      "sos_incident": "SOS 事件",
      "duress_incident": "脅迫事件",
      "alarm_notification": "警報通知"
    }
  },
  "ko": {
    "mode_states": {
      "disarmed": "해제됨",
      "armed_home": "재택 경비",
      "armed_away": "외출 경비",
      "armed_night": "야간 경비",
      "armed_vacation": "휴가 경비",
      "armed_custom_bypass": "사용자 지정 우회 경비",
      "triggered": "경보 발령",
      "pending": "대기 중",
      "arming": "경비 설정 중",
      "arming_home": "재택 경비 설정 중",
      "arming_away": "외출 경비 설정 중",
      "sos_triggered": "SOS / 강요 발령",
      "sos_cleared": "SOS / 강요 종료"
    },
    "modes": {
      "disarmed": "해제됨",
      "armed_home": "재택 경비",
      "armed_away": "외출 경비",
      "armed_night": "야간 경비",
      "armed_vacation": "휴가 경비",
      "armed_custom_bypass": "사용자 지정 우회",
      "triggered": "경보 발령",
      "pending": "대기 중",
      "arming": "경비 설정 중",
      "arming_home": "재택 경비 설정 중",
      "arming_away": "외출 경비 설정 중",
      "sos_triggered": "SOS / 강요 발령",
      "sos_cleared": "SOS / 강요 종료"
    },
    "severity": {
      "info": "정보",
      "warning": "경고",
      "critical": "심각",
      "emergency": "긴급"
    },
    "sensor_types": {
      "door": "문",
      "contact": "접점",
      "window": "창문",
      "pir": "움직임 (PIR)",
      "motion": "움직임",
      "rf": "RF 신호",
      "remote": "리모컨 / 버튼",
      "vibration": "진동",
      "smoke": "연기",
      "co": "일산화탄소",
      "water": "물",
      "unknown": "알 수 없음",
      "camera": "카메라",
      "garage_door": "차고 문",
      "garage": "차고 문",
      "opening": "개구부",
      "laser": "레이저 빔",
      "glass_break": "유리 깨짐",
      "tamper": "변조",
      "gas": "가스",
      "moisture": "누수",
      "leak": "누수",
      "occupancy": "재실",
      "presence": "재실",
      "heat": "열",
      "sound": "소리",
      "safety": "안전"
    },
    "actions": {
      "arm_home": "재택 경비",
      "arm_away": "외출 경비",
      "arm_night": "야간 경비",
      "arm_vacation": "휴가 경비",
      "arm_custom_bypass": "사용자 지정 우회 경비",
      "disarm": "경비 해제",
      "clear": "지우기",
      "enter": "입력",
      "backspace": "지우기",
      "history": "기록",
      "guided_test": "경보 안내 테스트 실행"
    },
    "results": {
      "ok": "확인",
      "success": "성공",
      "failure": "실패",
      "failed": "실패함",
      "error": "오류",
      "accepted": "수락됨",
      "rejected": "거부됨",
      "expired": "만료됨",
      "cancelled": "취소됨",
      "canceled": "취소됨",
      "no_longer_applies": "더 이상 적용되지 않음"
    },
    "reasons": {
      "invalid_pin": "잘못된 PIN",
      "pin_required": "PIN 필요",
      "code_required": "코드 필요",
      "locked_out": "잠김",
      "lockout": "잠김",
      "permission_denied": "권한 거부됨",
      "not_allowed": "허용되지 않음",
      "already_disarmed": "이미 해제됨",
      "already_armed": "이미 경비 중",
      "backend_error": "백엔드 오류",
      "ha_unavailable": "Home Assistant 사용 불가",
      "open_sensors": "열린 센서",
      "location_fix_unconfirmed": "위치를 확인할 수 없었습니다"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant 엔티티",
      "manual": "수동",
      "keypad": "키패드",
      "smart_card": "스마트 경보 카드",
      "card_gesture": "카드 제스처",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome 패널",
      "pin": "PIN",
      "service": "서비스",
      "test": "테스트"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "강요",
      "emergency": "긴급 상황",
      "sos_incident": "SOS 사건",
      "duress_incident": "강요 사건",
      "alarm_notification": "경보 알림"
    }
  },
  "id": {
    "mode_states": {
      "disarmed": "Tidak siaga",
      "armed_home": "Siaga di rumah",
      "armed_away": "Siaga keluar",
      "armed_night": "Siaga malam",
      "armed_vacation": "Siaga liburan",
      "armed_custom_bypass": "Siaga bypass kustom",
      "triggered": "Terpicu",
      "pending": "Tertunda",
      "arming": "Menyiagakan",
      "arming_home": "Menyiagakan di rumah",
      "arming_away": "Menyiagakan keluar",
      "sos_triggered": "SOS / Paksaan terpicu",
      "sos_cleared": "SOS / Paksaan dibatalkan"
    },
    "modes": {
      "disarmed": "Tidak siaga",
      "armed_home": "Siaga di rumah",
      "armed_away": "Siaga keluar",
      "armed_night": "Siaga malam",
      "armed_vacation": "Siaga liburan",
      "armed_custom_bypass": "Bypass kustom",
      "triggered": "Terpicu",
      "pending": "Tertunda",
      "arming": "Menyiagakan",
      "arming_home": "Menyiagakan di rumah",
      "arming_away": "Menyiagakan keluar",
      "sos_triggered": "SOS / Paksaan terpicu",
      "sos_cleared": "SOS / Paksaan dibatalkan"
    },
    "severity": {
      "info": "Info",
      "warning": "Peringatan",
      "critical": "Kritis",
      "emergency": "Darurat"
    },
    "sensor_types": {
      "door": "Pintu",
      "contact": "Kontak",
      "window": "Jendela",
      "pir": "Gerakan (PIR)",
      "motion": "Gerakan",
      "rf": "Sinyal RF",
      "remote": "Remote / Tombol",
      "vibration": "Getaran",
      "smoke": "Asap",
      "co": "Karbon monoksida",
      "water": "Air",
      "unknown": "Tidak diketahui",
      "camera": "Kamera",
      "garage_door": "Pintu garasi",
      "garage": "Pintu garasi",
      "opening": "Bukaan",
      "laser": "Sinar laser",
      "glass_break": "Kaca pecah",
      "tamper": "Sabotase",
      "gas": "Gas",
      "moisture": "Kebocoran air",
      "leak": "Kebocoran air",
      "occupancy": "Hunian",
      "presence": "Kehadiran",
      "heat": "Panas",
      "sound": "Suara",
      "safety": "Keselamatan"
    },
    "actions": {
      "arm_home": "Siagakan di rumah",
      "arm_away": "Siagakan keluar",
      "arm_night": "Siagakan malam",
      "arm_vacation": "Siagakan liburan",
      "arm_custom_bypass": "Siagakan bypass kustom",
      "disarm": "Matikan siaga",
      "clear": "Hapus",
      "enter": "Enter",
      "backspace": "Backspace",
      "history": "Riwayat",
      "guided_test": "Jalankan uji alarm terpandu"
    },
    "results": {
      "ok": "OK",
      "success": "Berhasil",
      "failure": "Kegagalan",
      "failed": "Gagal",
      "error": "Kesalahan",
      "accepted": "Diterima",
      "rejected": "Ditolak",
      "expired": "Kedaluwarsa",
      "cancelled": "Dibatalkan",
      "canceled": "Dibatalkan",
      "no_longer_applies": "Tidak lagi berlaku"
    },
    "reasons": {
      "invalid_pin": "PIN tidak valid",
      "pin_required": "PIN diperlukan",
      "code_required": "Kode diperlukan",
      "locked_out": "Terkunci",
      "lockout": "Terkunci",
      "permission_denied": "Izin ditolak",
      "not_allowed": "Tidak diizinkan",
      "already_disarmed": "Sudah tidak siaga",
      "already_armed": "Sudah siaga",
      "backend_error": "Kesalahan backend",
      "ha_unavailable": "Home Assistant tidak tersedia",
      "open_sensors": "Sensor terbuka",
      "location_fix_unconfirmed": "Lokasi tidak dapat dikonfirmasi"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Entitas HA",
      "manual": "Manual",
      "keypad": "Keypad",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Gestur kartu",
      "esphome": "ESPHome",
      "esphome_panel": "Panel ESPHome",
      "pin": "PIN",
      "service": "Layanan",
      "test": "Uji"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Paksaan",
      "emergency": "Darurat",
      "sos_incident": "Insiden SOS",
      "duress_incident": "Insiden paksaan",
      "alarm_notification": "Notifikasi alarm"
    }
  },
  "x-orcish": {
    "mode_states": {
      "disarmed": "Stood down",
      "armed_home": "Guardin', mob in",
      "armed_away": "Guardin', mob out",
      "armed_night": "Night guard on",
      "armed_vacation": "Guardin', gone raidin'",
      "armed_custom_bypass": "Own-way guard on",
      "triggered": "TRIGGERED",
      "pending": "Hangin' on",
      "arming": "Settin' guard",
      "arming_home": "Settin' guard, mob in",
      "arming_away": "Settin' guard, mob out",
      "sos_triggered": "SOS / Duress TRIGGERED",
      "sos_cleared": "SOS / Duress cleared"
    },
    "modes": {
      "disarmed": "Stood down",
      "armed_home": "Guardin', mob in",
      "armed_away": "Guardin', mob out",
      "armed_night": "Night guard on",
      "armed_vacation": "Guardin', gone raidin'",
      "armed_custom_bypass": "Own-way skip",
      "triggered": "TRIGGERED",
      "pending": "Hangin' on",
      "arming": "Settin' guard",
      "arming_home": "Settin' guard, mob in",
      "arming_away": "Settin' guard, mob out",
      "sos_triggered": "SOS / Duress TRIGGERED",
      "sos_cleared": "SOS / Duress cleared"
    },
    "severity": {
      "info": "Da Gossip",
      "warning": "Watch It",
      "critical": "Real Bad",
      "emergency": "Emergency"
    },
    "sensor_types": {
      "door": "Door",
      "contact": "Contact",
      "window": "Winda",
      "pir": "Motion (PIR)",
      "motion": "Motion",
      "rf": "RF Signal",
      "remote": "Remote / Button",
      "vibration": "Shakin'",
      "smoke": "Smoke",
      "co": "Carbon monoxide",
      "water": "Water",
      "unknown": "Dunno",
      "camera": "Camera",
      "garage_door": "Cart shed door",
      "garage": "Cart shed door",
      "opening": "Openin'",
      "laser": "Laser beam",
      "glass_break": "Glass smash",
      "tamper": "Tamper",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Sumone inside",
      "presence": "Sumone about",
      "heat": "Heat",
      "sound": "Racket",
      "safety": "Safety"
    },
    "actions": {
      "arm_home": "Guard, mob in",
      "arm_away": "Guard, mob out",
      "arm_night": "Night guard",
      "arm_vacation": "Guard, gone raidin'",
      "arm_custom_bypass": "Guard own-way skip",
      "disarm": "Stand Down",
      "clear": "Wipe",
      "enter": "Enter",
      "backspace": "Rub Out",
      "history": "Old Scraps",
      "guided_test": "Run guided alarm test"
    },
    "results": {
      "ok": "OK",
      "success": "Nailed it",
      "failure": "Failure",
      "failed": "Failed",
      "error": "Cock-up",
      "accepted": "Taken",
      "rejected": "Turned away",
      "expired": "Ran out",
      "cancelled": "Called off",
      "canceled": "Called off",
      "no_longer_applies": "Don't fit no more"
    },
    "reasons": {
      "invalid_pin": "Duff PIN",
      "pin_required": "PIN needed",
      "code_required": "Code needed",
      "locked_out": "Locked out",
      "lockout": "Locked out",
      "permission_denied": "No okay",
      "not_allowed": "Not allowed",
      "already_disarmed": "Already disarmed",
      "already_armed": "Already on guard",
      "backend_error": "Engine cock-up",
      "ha_unavailable": "Home Assistant ain't about",
      "open_sensors": "Open snitches",
      "location_fix_unconfirmed": "Spot couldn't be confirmed"
    },
    "sources": {
      "rf_bridge": "RF Bridge Gubbinz",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant entity",
      "manual": "By hand",
      "keypad": "Keypad",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Card wiggle",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "Service",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Duress",
      "emergency": "Emergency",
      "sos_incident": "SOS trouble",
      "duress_incident": "Duress trouble",
      "alarm_notification": "Alarm shout"
    }
  },
  "x-uwu": {
    "mode_states": {
      "disarmed": "disarmed, so chill",
      "armed_home": "armed home, comfy",
      "armed_away": "armed away, byee",
      "armed_night": "armed night, zzz",
      "armed_vacation": "armed vacation, yay",
      "armed_custom_bypass": "armed custom bypass",
      "triggered": "TRIGGERED!! >_<",
      "pending": "waiting owo",
      "arming": "arming, hold on...",
      "arming_home": "arming home, tee hee",
      "arming_away": "arming away, hurry!",
      "sos_triggered": "SOS / Duress triggered!!",
      "sos_cleared": "SOS / Duress cleared, phew"
    },
    "modes": {
      "disarmed": "disarmed, so chill",
      "armed_home": "armed home, comfy",
      "armed_away": "armed away, byee",
      "armed_night": "armed night, zzz",
      "armed_vacation": "armed vacation, yay",
      "armed_custom_bypass": "custom bypass",
      "triggered": "TRIGGERED!! >_<",
      "pending": "waiting owo",
      "arming": "arming, hold on...",
      "arming_home": "arming home, tee hee",
      "arming_away": "arming away, hurry!",
      "sos_triggered": "SOS / Duress triggered!!",
      "sos_cleared": "SOS / Duress cleared, phew"
    },
    "severity": {
      "info": "psst",
      "warning": "uh ohh",
      "critical": "critical!! >_<",
      "emergency": "EMERGENCY!!"
    },
    "sensor_types": {
      "door": "door",
      "contact": "contact",
      "window": "window",
      "pir": "wiggles (PIR)",
      "motion": "wiggles",
      "rf": "RF signal",
      "remote": "remote / button",
      "vibration": "shaky shaky",
      "smoke": "smoke",
      "co": "carbon monoxide",
      "water": "water",
      "unknown": "idk owo",
      "camera": "camera, say cheese",
      "garage_door": "big garage door",
      "garage": "big garage door",
      "opening": "opening",
      "laser": "pew pew laser",
      "glass_break": "glass break",
      "tamper": "tamper, rude!",
      "gas": "gas",
      "moisture": "water leak",
      "leak": "water leak",
      "occupancy": "someones in here owo",
      "presence": "presence owo",
      "heat": "hot hot",
      "sound": "noises",
      "safety": "safety"
    },
    "actions": {
      "arm_home": "arm home",
      "arm_away": "arm away",
      "arm_night": "arm night",
      "arm_vacation": "arm vacation",
      "arm_custom_bypass": "arm custom bypass",
      "disarm": "disarm pls",
      "clear": "poof",
      "enter": "boop",
      "backspace": "oops, back",
      "history": "old stories",
      "guided_test": "lets do a lil guided alarm test"
    },
    "results": {
      "ok": "okii",
      "success": "yay it worked",
      "failure": "failed T_T",
      "failed": "failed T_T",
      "error": "oopsie",
      "accepted": "accepted",
      "rejected": "rejected",
      "expired": "expired",
      "cancelled": "cancelled",
      "canceled": "canceled",
      "no_longer_applies": "old news"
    },
    "reasons": {
      "invalid_pin": "nuu wrong PIN",
      "pin_required": "PIN first pls",
      "code_required": "need a code",
      "locked_out": "locked out, oopsie",
      "lockout": "locked out, oopsie",
      "permission_denied": "no permission, sowwy",
      "not_allowed": "not allowed, nuh uh",
      "already_disarmed": "already disarmed",
      "already_armed": "already armed",
      "backend_error": "backend oopsie",
      "ha_unavailable": "cant reach Home Assistant T_T",
      "open_sensors": "open sensors",
      "location_fix_unconfirmed": "not sure where they r"
    },
    "sources": {
      "rf_bridge": "RF Bridge pals",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant entity",
      "manual": "by hand",
      "keypad": "keypad",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "card gesture",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "service",
      "test": "test it"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "duress",
      "emergency": "EMERGENCY!!",
      "sos_incident": "SOS incident",
      "duress_incident": "duress incident",
      "alarm_notification": "alarm notif"
    }
  },
  "x-medieval-peasant": {
    "mode_states": {
      "disarmed": "Stood down",
      "armed_home": "Guarding, folk home",
      "armed_away": "Guarding, all away",
      "armed_night": "Guarding the night",
      "armed_vacation": "Guarding, on pilgrimage",
      "armed_custom_bypass": "Guarding, own way",
      "triggered": "Triggered",
      "pending": "Waiting",
      "arming": "Setting the watch",
      "arming_home": "Setting home watch",
      "arming_away": "Setting away watch",
      "sos_triggered": "SOS / Duress raised",
      "sos_cleared": "SOS / Duress over"
    },
    "modes": {
      "disarmed": "Stood down",
      "armed_home": "Guarding, folk home",
      "armed_away": "Guarding, all away",
      "armed_night": "Guarding the night",
      "armed_vacation": "Guarding, on pilgrimage",
      "armed_custom_bypass": "Own-way bypass",
      "triggered": "Triggered",
      "pending": "Waiting",
      "arming": "Setting the watch",
      "arming_home": "Setting home watch",
      "arming_away": "Setting away watch",
      "sos_triggered": "SOS / Duress raised",
      "sos_cleared": "SOS / Duress over"
    },
    "severity": {
      "info": "Tidings",
      "warning": "Beware",
      "critical": "Most Dire",
      "emergency": "Calamity"
    },
    "sensor_types": {
      "door": "Door",
      "contact": "Touch lookout",
      "window": "Window",
      "pir": "Stirring (PIR)",
      "motion": "Stirring",
      "rf": "RF Signal",
      "remote": "Hand token / Button",
      "vibration": "Shaking",
      "smoke": "Smoke",
      "co": "Carbon monoxide",
      "water": "Water",
      "unknown": "Who knows",
      "camera": "Camera",
      "garage_door": "Barn door",
      "garage": "Barn door",
      "opening": "Opening",
      "laser": "Laser beam",
      "glass_break": "Glass smashing",
      "tamper": "Meddling",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Someone within",
      "presence": "Folk about",
      "heat": "Heat",
      "sound": "Noise",
      "safety": "Safety"
    },
    "actions": {
      "arm_home": "Guard home",
      "arm_away": "Guard away",
      "arm_night": "Guard night",
      "arm_vacation": "Guard pilgrimage",
      "arm_custom_bypass": "Arm own-way bypass",
      "disarm": "Stand Easy",
      "clear": "Sweep Away",
      "enter": "Enter",
      "backspace": "Rub Out",
      "history": "Chronicle",
      "guided_test": "Run the guided alarm trial"
    },
    "results": {
      "ok": "Aye",
      "success": "Success",
      "failure": "Failure",
      "failed": "Failed",
      "error": "Mishap",
      "accepted": "Taken",
      "rejected": "Refused",
      "expired": "Run out",
      "cancelled": "Called off",
      "canceled": "Called off",
      "no_longer_applies": "Fits no more"
    },
    "reasons": {
      "invalid_pin": "No good PIN",
      "pin_required": "PIN needed",
      "code_required": "Code needed",
      "locked_out": "Barred out",
      "lockout": "Barred out",
      "permission_denied": "Leave refused",
      "not_allowed": "Not allowed",
      "already_disarmed": "Already disarmed",
      "already_armed": "Already on watch",
      "backend_error": "Engine mishap",
      "ha_unavailable": "Home Assistant not at hand",
      "open_sensors": "Open lookouts",
      "location_fix_unconfirmed": "Whereabouts could not be confirmed"
    },
    "sources": {
      "rf_bridge": "RF Bridge Ford",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant entity",
      "manual": "By hand",
      "keypad": "Keypad",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Card gesture",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "Service",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Duress",
      "emergency": "Calamity",
      "sos_incident": "SOS trouble",
      "duress_incident": "Duress trouble",
      "alarm_notification": "Alarm cry"
    }
  },
  "x-galactic-wise": {
    "mode_states": {
      "disarmed": "Disarmed",
      "armed_home": "Armed home",
      "armed_away": "Armed away",
      "armed_night": "Armed night",
      "armed_vacation": "Armed vacation",
      "armed_custom_bypass": "Armed custom bypass",
      "triggered": "Triggered",
      "pending": "Pending",
      "arming": "Arming",
      "arming_home": "Arming home",
      "arming_away": "Arming away",
      "sos_triggered": "SOS / Duress triggered",
      "sos_cleared": "SOS / Duress cleared"
    },
    "modes": {
      "disarmed": "Disarmed",
      "armed_home": "Armed home",
      "armed_away": "Armed away",
      "armed_night": "Armed night",
      "armed_vacation": "Armed vacation",
      "armed_custom_bypass": "Custom bypass",
      "triggered": "Triggered",
      "pending": "Pending",
      "arming": "Arming",
      "arming_home": "Arming home",
      "arming_away": "Arming away",
      "sos_triggered": "SOS / Duress triggered",
      "sos_cleared": "SOS / Duress cleared"
    },
    "severity": {
      "info": "Info",
      "warning": "Warning",
      "critical": "Critical",
      "emergency": "Emergency"
    },
    "sensor_types": {
      "door": "Door",
      "contact": "Contact",
      "window": "Window",
      "pir": "Motion (PIR)",
      "motion": "Motion",
      "rf": "RF Signal",
      "remote": "Remote / Button",
      "vibration": "Vibration",
      "smoke": "Smoke",
      "co": "Carbon monoxide",
      "water": "Water",
      "unknown": "Unknown",
      "camera": "Camera",
      "garage_door": "Garage door",
      "garage": "Garage door",
      "opening": "Opening",
      "laser": "Laser beam",
      "glass_break": "Glass break",
      "tamper": "Tamper",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Occupancy",
      "presence": "Presence",
      "heat": "Heat",
      "sound": "Sound",
      "safety": "Safety"
    },
    "actions": {
      "arm_home": "Arm home",
      "arm_away": "Arm away",
      "arm_night": "Arm night",
      "arm_vacation": "Arm vacation",
      "arm_custom_bypass": "Arm custom bypass",
      "disarm": "Disarm",
      "clear": "Clear",
      "enter": "Enter",
      "backspace": "Back, go one",
      "history": "History",
      "guided_test": "The guided alarm test, run"
    },
    "results": {
      "ok": "OK",
      "success": "Success",
      "failure": "Failure",
      "failed": "Failed",
      "error": "Error",
      "accepted": "Accepted",
      "rejected": "Rejected, it was",
      "expired": "Expired",
      "cancelled": "Cancelled",
      "canceled": "Canceled",
      "no_longer_applies": "Applies no longer, it does"
    },
    "reasons": {
      "invalid_pin": "Invalid, the PIN is",
      "pin_required": "Required, a PIN is",
      "code_required": "Required, a code is",
      "locked_out": "Locked out",
      "lockout": "Locked out",
      "permission_denied": "Denied, permission is",
      "not_allowed": "Allowed, it is not",
      "already_disarmed": "Already disarmed, it is",
      "already_armed": "Already armed, it is",
      "backend_error": "Backend error",
      "ha_unavailable": "Unavailable, Home Assistant is",
      "open_sensors": "Open sensors",
      "location_fix_unconfirmed": "Confirmed, the location could not be"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant entity",
      "manual": "Manual",
      "keypad": "Keypad",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Card gesture",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "Service",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Duress",
      "emergency": "Emergency",
      "sos_incident": "SOS incident",
      "duress_incident": "Duress incident",
      "alarm_notification": "Alarm notification"
    }
  },
  "x-shakespearean": {
    "mode_states": {
      "disarmed": "Disarmed",
      "armed_home": "Armed home",
      "armed_away": "Armed away",
      "armed_night": "Armed night",
      "armed_vacation": "Armed vacation",
      "armed_custom_bypass": "Armed custom bypass",
      "triggered": "Triggered",
      "pending": "Pending",
      "arming": "Arming",
      "arming_home": "Arming home",
      "arming_away": "Arming away",
      "sos_triggered": "SOS / Duress triggered",
      "sos_cleared": "SOS / Duress cleared"
    },
    "modes": {
      "disarmed": "Disarmed",
      "armed_home": "Armed home",
      "armed_away": "Armed away",
      "armed_night": "Armed night",
      "armed_vacation": "Armed vacation",
      "armed_custom_bypass": "Custom bypass",
      "triggered": "Triggered",
      "pending": "Pending",
      "arming": "Arming",
      "arming_home": "Arming home",
      "arming_away": "Arming away",
      "sos_triggered": "SOS / Duress triggered",
      "sos_cleared": "SOS / Duress cleared"
    },
    "severity": {
      "info": "Info",
      "warning": "Warning",
      "critical": "Critical",
      "emergency": "Emergency"
    },
    "sensor_types": {
      "door": "Door",
      "contact": "Contact",
      "window": "Window",
      "pir": "Motion (PIR)",
      "motion": "Motion",
      "rf": "RF Signal",
      "remote": "Remote / Button",
      "vibration": "Vibration",
      "smoke": "Smoke",
      "co": "Carbon monoxide",
      "water": "Water",
      "unknown": "Unknown",
      "camera": "Camera",
      "garage_door": "Garage door",
      "garage": "Garage door",
      "opening": "Opening",
      "laser": "Laser beam",
      "glass_break": "Glass break",
      "tamper": "Tamper",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Occupancy",
      "presence": "Presence",
      "heat": "Heat",
      "sound": "Sound",
      "safety": "Safety"
    },
    "actions": {
      "arm_home": "Arm home",
      "arm_away": "Arm away",
      "arm_night": "Arm night",
      "arm_vacation": "Arm vacation",
      "arm_custom_bypass": "Arm custom bypass",
      "disarm": "Disarm",
      "clear": "Clear",
      "enter": "Enter",
      "backspace": "Backspace",
      "history": "History",
      "guided_test": "Rehearse the alarm with a guide"
    },
    "results": {
      "ok": "OK",
      "success": "Success",
      "failure": "Failure",
      "failed": "Failed",
      "error": "Error",
      "accepted": "Accepted",
      "rejected": "Rejected",
      "expired": "Expired",
      "cancelled": "Cancelled",
      "canceled": "Canceled",
      "no_longer_applies": "No longer applies"
    },
    "reasons": {
      "invalid_pin": "A false PIN",
      "pin_required": "Thy PIN is required",
      "code_required": "Code required",
      "locked_out": "Locked out",
      "lockout": "Locked out",
      "permission_denied": "Permission denied",
      "not_allowed": "Not allowed",
      "already_disarmed": "Already disarmed",
      "already_armed": "Already armed",
      "backend_error": "Backend error",
      "ha_unavailable": "Home Assistant unavailable",
      "open_sensors": "Open sensors",
      "location_fix_unconfirmed": "The location could not be confirmed"
    },
    "sources": {
      "rf_bridge": "RF Bridge",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant entity",
      "manual": "Manual",
      "keypad": "Keypad",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Card gesture",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "Service",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Duress",
      "emergency": "Emergency",
      "sos_incident": "SOS incident",
      "duress_incident": "Duress incident",
      "alarm_notification": "Alarm notification"
    }
  },
  "x-pirate": {
    "mode_states": {
      "disarmed": "Disarmed, arr",
      "armed_home": "Armed, home",
      "armed_away": "Armed, ashore",
      "armed_night": "Armed, night",
      "armed_vacation": "Armed, shore leave",
      "armed_custom_bypass": "Armed, custom skip",
      "triggered": "TRIGGERED!",
      "pending": "Holdin' breath",
      "arming": "Battenin' down",
      "arming_home": "Arming, home",
      "arming_away": "Arming, away",
      "sos_triggered": "SOS / Duress triggered!",
      "sos_cleared": "SOS / Duress stood down, all calm"
    },
    "modes": {
      "disarmed": "Disarmed, arr",
      "armed_home": "Armed, home",
      "armed_away": "Armed, ashore",
      "armed_night": "Armed, night",
      "armed_vacation": "Armed, shore leave",
      "armed_custom_bypass": "Custom skip",
      "triggered": "TRIGGERED!",
      "pending": "Holdin' breath",
      "arming": "Battenin' down",
      "arming_home": "Arming, home",
      "arming_away": "Arming, away",
      "sos_triggered": "SOS / Duress triggered!",
      "sos_cleared": "SOS / Duress stood down, all calm"
    },
    "severity": {
      "info": "Gossip",
      "warning": "Heads up",
      "critical": "Critical, arr",
      "emergency": "Mayday"
    },
    "sensor_types": {
      "door": "Door",
      "contact": "Contact",
      "window": "Porthole",
      "pir": "Motion (PIR)",
      "motion": "Stirrin'",
      "rf": "RF Signal",
      "remote": "Remote / Button",
      "vibration": "Wobble",
      "smoke": "Smoke",
      "co": "Carbon monoxide",
      "water": "Water",
      "unknown": "Who knows",
      "camera": "Spyglass cam",
      "garage_door": "Garage hatch",
      "garage": "Garage hatch",
      "opening": "Openin'",
      "laser": "Laser beam",
      "glass_break": "Glass smash",
      "tamper": "Meddlin'",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Bums in seats",
      "presence": "Presence",
      "heat": "Heat",
      "sound": "Racket",
      "safety": "Safety"
    },
    "actions": {
      "arm_home": "Arm home",
      "arm_away": "Arm away",
      "arm_night": "Arm night",
      "arm_vacation": "Arm vacation",
      "arm_custom_bypass": "Arm custom skip",
      "disarm": "Stand down",
      "clear": "Swab",
      "enter": "Enter",
      "backspace": "Rub out",
      "history": "Ship's Log",
      "guided_test": "Run guided alarm drill"
    },
    "results": {
      "ok": "Aye!",
      "success": "Huzzah",
      "failure": "Flop",
      "failed": "Flopped",
      "error": "Blunder",
      "accepted": "Taken aboard",
      "rejected": "Refused",
      "expired": "Gone stale",
      "cancelled": "Called off",
      "canceled": "Cancelled",
      "no_longer_applies": "No longer fits"
    },
    "reasons": {
      "invalid_pin": "Bad PIN",
      "pin_required": "PIN needed",
      "code_required": "Code needed",
      "locked_out": "Locked in the brig",
      "lockout": "Locked in the brig",
      "permission_denied": "Leave denied",
      "not_allowed": "No leave",
      "already_disarmed": "Already stood down",
      "already_armed": "Already armed",
      "backend_error": "Backend blunder",
      "ha_unavailable": "Home Assistant unavailable",
      "open_sensors": "Open snitches",
      "location_fix_unconfirmed": "Whereabouts couldn't be confirmed"
    },
    "sources": {
      "rf_bridge": "RF Bridge Mast",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant entity",
      "manual": "Hand",
      "keypad": "Keypad",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Card gesture",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "Service",
      "test": "Try it"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Duress",
      "emergency": "Mayday",
      "sos_incident": "SOS incident",
      "duress_incident": "Duress incident",
      "alarm_notification": "Alarm parrot"
    }
  },
  "x-caveman": {
    "mode_states": {
      "disarmed": "Guard sleeping",
      "armed_home": "Guard, tribe home",
      "armed_away": "Guard, tribe gone",
      "armed_night": "Guard, night",
      "armed_vacation": "Guard, long trip",
      "armed_custom_bypass": "Guard, own way",
      "triggered": "DANGER!",
      "pending": "Wait",
      "arming": "Guard coming",
      "arming_home": "Home guard coming",
      "arming_away": "Away guard coming",
      "sos_triggered": "SOS / Duress yell!",
      "sos_cleared": "SOS / Duress done"
    },
    "modes": {
      "disarmed": "Guard sleeping",
      "armed_home": "Guard, tribe home",
      "armed_away": "Guard, tribe gone",
      "armed_night": "Guard, night",
      "armed_vacation": "Guard, long trip",
      "armed_custom_bypass": "Own skip",
      "triggered": "DANGER!",
      "pending": "Wait",
      "arming": "Guard coming",
      "arming_home": "Home guard coming",
      "arming_away": "Away guard coming",
      "sos_triggered": "SOS / Duress yell!",
      "sos_cleared": "SOS / Duress done"
    },
    "severity": {
      "info": "Know",
      "warning": "Careful",
      "critical": "Big Danger",
      "emergency": "HELP NOW"
    },
    "sensor_types": {
      "door": "Door",
      "contact": "Touch piece",
      "window": "Window",
      "pir": "Move (PIR)",
      "motion": "Move",
      "rf": "RF Call",
      "remote": "Far Stick / Button",
      "vibration": "Shake",
      "smoke": "Smoke",
      "co": "Bad air (carbon monoxide)",
      "water": "Water",
      "unknown": "Who know",
      "camera": "Seeing eye",
      "garage_door": "Cart cave door",
      "garage": "Cart cave door",
      "opening": "Hole",
      "laser": "Light string",
      "glass_break": "Shiny break",
      "tamper": "Meddle",
      "gas": "Gas",
      "moisture": "Water leak",
      "leak": "Water leak",
      "occupancy": "Someone there",
      "presence": "Someone here",
      "heat": "Hot",
      "sound": "Noise",
      "safety": "Safety"
    },
    "actions": {
      "arm_home": "Guard cave",
      "arm_away": "Guard away",
      "arm_night": "Guard night",
      "arm_vacation": "Guard rest trip",
      "arm_custom_bypass": "Guard own way skip",
      "disarm": "Stop guard",
      "clear": "Wipe",
      "enter": "Go",
      "backspace": "Rub out",
      "history": "Old Days",
      "guided_test": "Try alarm drill"
    },
    "results": {
      "ok": "OK",
      "success": "Good",
      "failure": "Fail",
      "failed": "Failed",
      "error": "Oof, bad",
      "accepted": "Taken",
      "rejected": "Refused",
      "expired": "Too old",
      "cancelled": "Stopped",
      "canceled": "Stopped",
      "no_longer_applies": "No more fit"
    },
    "reasons": {
      "invalid_pin": "Bad PIN",
      "pin_required": "Need PIN",
      "code_required": "Need code",
      "locked_out": "Locked out",
      "lockout": "Locked out",
      "permission_denied": "No leave given",
      "not_allowed": "Not allowed",
      "already_disarmed": "Already disarmed",
      "already_armed": "Already armed",
      "backend_error": "Backend oof",
      "ha_unavailable": "Home Assistant gone",
      "open_sensors": "Open watch rocks",
      "location_fix_unconfirmed": "Place could not be proven"
    },
    "sources": {
      "rf_bridge": "RF Bridge Air",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant thing",
      "manual": "Hand",
      "keypad": "Button stone",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Card hand move",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome panel",
      "pin": "PIN",
      "service": "Helper",
      "test": "Test"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Duress",
      "emergency": "HELP NOW",
      "sos_incident": "SOS happening",
      "duress_incident": "Duress happening",
      "alarm_notification": "Alarm signal"
    }
  },
  "x-pig-latin": {
    "mode_states": {
      "disarmed": "Isarmedday",
      "armed_home": "Armedway omehay",
      "armed_away": "Armedway awayway",
      "armed_night": "Armedway ightnay",
      "armed_vacation": "Armedway acationvay",
      "armed_custom_bypass": "Armedway ustomcay ypassbay",
      "triggered": "Iggeredtray",
      "pending": "Endingpay",
      "arming": "Armingway",
      "arming_home": "Armingway omehay",
      "arming_away": "Armingway awayway",
      "sos_triggered": "SOS / Duress iggeredtray",
      "sos_cleared": "SOS / Duress earedclay"
    },
    "modes": {
      "disarmed": "Isarmedday",
      "armed_home": "Armedway omehay",
      "armed_away": "Armedway awayway",
      "armed_night": "Armedway ightnay",
      "armed_vacation": "Armedway acationvay",
      "armed_custom_bypass": "Ustomcay ypassbay",
      "triggered": "Iggeredtray",
      "pending": "Endingpay",
      "arming": "Armingway",
      "arming_home": "Armingway omehay",
      "arming_away": "Armingway awayway",
      "sos_triggered": "SOS / Duress iggeredtray",
      "sos_cleared": "SOS / Duress earedclay"
    },
    "severity": {
      "info": "Infoway",
      "warning": "Arningway",
      "critical": "Iticalcray",
      "emergency": "Emergencyway"
    },
    "sensor_types": {
      "door": "Oorday",
      "contact": "Ontactcay",
      "window": "Indowway",
      "pir": "Otionmay (PIR)",
      "motion": "Otionmay",
      "rf": "RF Ignalsay",
      "remote": "Emoteray / Uttonbay",
      "vibration": "Ibrationvay",
      "smoke": "Okesmay",
      "co": "Arboncay onoxidemay",
      "water": "Aterway",
      "unknown": "Unknownway",
      "camera": "Ameracay",
      "garage_door": "Aragegay oorday",
      "garage": "Aragegay oorday",
      "opening": "Openingway",
      "laser": "Aserlay eambay",
      "glass_break": "Assglay eakbray",
      "tamper": "Ampertay",
      "gas": "Asgay",
      "moisture": "Aterway eaklay",
      "leak": "Aterway eaklay",
      "occupancy": "Occupancyway",
      "presence": "Esencepray",
      "heat": "Eathay",
      "sound": "Oundsay",
      "safety": "Afetysay"
    },
    "actions": {
      "arm_home": "Armway omehay",
      "arm_away": "Armway awayway",
      "arm_night": "Armway ightnay",
      "arm_vacation": "Armway acationvay",
      "arm_custom_bypass": "Armway ustomcay ypassbay",
      "disarm": "Isarmday",
      "clear": "Earclay",
      "enter": "Enterway",
      "backspace": "Ackspacebay",
      "history": "Istoryhay",
      "guided_test": "Unray uidedgay alarmway esttay"
    },
    "results": {
      "ok": "OK",
      "success": "Uccesssay",
      "failure": "Ailurefay",
      "failed": "Ailedfay",
      "error": "Errorway",
      "accepted": "Acceptedway",
      "rejected": "Ejectedray",
      "expired": "Expiredway",
      "cancelled": "Ancelledcay",
      "canceled": "Anceledcay",
      "no_longer_applies": "No ongerlay appliesway"
    },
    "reasons": {
      "invalid_pin": "Invalidway PIN",
      "pin_required": "PIN equiredray",
      "code_required": "Odecay equiredray",
      "locked_out": "Ockedlay outway",
      "lockout": "Ockedlay outway",
      "permission_denied": "Ermissionpay eniedday",
      "not_allowed": "Otnay allowedway",
      "already_disarmed": "Alreadyway isarmedday",
      "already_armed": "Alreadyway armedway",
      "backend_error": "Ackendbay errorway",
      "ha_unavailable": "Home Assistant unavailableway",
      "open_sensors": "Openway ensorssay",
      "location_fix_unconfirmed": "Ocationlay ouldcay otnay ebay onfirmedcay"
    },
    "sources": {
      "rf_bridge": "RF Bridge Idgebray",
      "mqtt": "MQTT",
      "ha_entity": "Home Assistant entityway",
      "manual": "Anualmay",
      "keypad": "Eypadkay",
      "smart_card": "Smart Alarm Card",
      "card_gesture": "Ardcay esturegay",
      "esphome": "ESPHome",
      "esphome_panel": "ESPHome anelpay",
      "pin": "PIN",
      "service": "Ervicesay",
      "test": "Esttay"
    },
    "incident_types": {
      "sos": "SOS",
      "duress": "Uressday",
      "emergency": "Emergencyway",
      "sos_incident": "SOS incidentway",
      "duress_incident": "Uressday incidentway",
      "alarm_notification": "Alarmway otificationnay"
    }
  }
}

_NOTIFICATION_ACTION_LABELS: dict[str, dict[str, str]] = {
  "en": {
    "acknowledge": "Acknowledge",
    "arm": "Arm",
    "arm_now": "Arm now",
    "clear": "Clear",
    "clear_with_pin": "Clear with PIN",
    "disarm": "Disarm",
    "disarm_with_pin": "Disarm with PIN",
    "false_alarm": "False alarm",
    "false_alarm_with_pin": "False alarm (PIN)",
    "open": "Open action",
    "open_rubise": "Open RUBISE",
    "silence": "Silence action",
    "silence_siren": "Silence siren",
    "silence_siren_with_pin": "Silence siren (PIN)"
  },
  "fr": {
    "acknowledge": "Acquitter",
    "arm": "Armer",
    "arm_now": "Armer maintenant",
    "clear": "Clôturer",
    "clear_with_pin": "Clôturer avec le code PIN",
    "disarm": "Désarmer",
    "disarm_with_pin": "Désarmer avec le code PIN",
    "false_alarm": "Fausse alarme",
    "false_alarm_with_pin": "Fausse alarme (PIN)",
    "open": "Action d'ouverture",
    "open_rubise": "Ouvrir RUBISE",
    "silence": "Action de mise en silence",
    "silence_siren": "Couper la sirène",
    "silence_siren_with_pin": "Couper la sirène (PIN)"
  },
  "es": {
    "acknowledge": "Reconocer",
    "arm": "Armar",
    "arm_now": "Armar ahora",
    "clear": "Cerrar",
    "clear_with_pin": "Cerrar con PIN",
    "disarm": "Desarmar",
    "disarm_with_pin": "Desarmar con PIN",
    "false_alarm": "Falsa alarma",
    "false_alarm_with_pin": "Falsa alarma (PIN)",
    "open": "Acción de abrir",
    "open_rubise": "Abrir RUBISE",
    "silence": "Acción de silenciar",
    "silence_siren": "Silenciar sirena",
    "silence_siren_with_pin": "Silenciar sirena (PIN)"
  },
  "pt-PT": {
    "acknowledge": "Confirmar a receção",
    "arm": "Armar",
    "arm_now": "Armar agora",
    "clear": "Encerrar",
    "clear_with_pin": "Encerrar com PIN",
    "disarm": "Desarmar",
    "disarm_with_pin": "Desarmar com PIN",
    "false_alarm": "Falso alarme",
    "false_alarm_with_pin": "Falso alarme (PIN)",
    "open": "Ação Abrir",
    "open_rubise": "Abrir RUBISE",
    "silence": "Ação Silenciar",
    "silence_siren": "Silenciar sirene",
    "silence_siren_with_pin": "Silenciar sirene (PIN)"
  },
  "pt-BR": {
    "acknowledge": "Reconhecer",
    "arm": "Armar",
    "arm_now": "Armar agora",
    "clear": "Encerrar",
    "clear_with_pin": "Encerrar com PIN",
    "disarm": "Desarmar",
    "disarm_with_pin": "Desarmar com PIN",
    "false_alarm": "Alarme falso",
    "false_alarm_with_pin": "Alarme falso (PIN)",
    "open": "Ação Abrir",
    "open_rubise": "Abrir o RUBISE",
    "silence": "Ação Silenciar",
    "silence_siren": "Silenciar sirene",
    "silence_siren_with_pin": "Silenciar sirene (PIN)"
  },
  "it": {
    "acknowledge": "Prendi in carico",
    "arm": "Inserisci",
    "arm_now": "Inserisci ora",
    "clear": "Chiudi",
    "clear_with_pin": "Chiudi con PIN",
    "disarm": "Disinserisci",
    "disarm_with_pin": "Disinserisci con PIN",
    "false_alarm": "Falso allarme",
    "false_alarm_with_pin": "Falso allarme (PIN)",
    "open": "Azione Apri",
    "open_rubise": "Apri RUBISE",
    "silence": "Azione Silenzia",
    "silence_siren": "Silenzia la sirena",
    "silence_siren_with_pin": "Silenzia la sirena (PIN)"
  },
  "de": {
    "acknowledge": "Bestätigen",
    "arm": "Scharf",
    "arm_now": "Jetzt scharf",
    "clear": "Abschließen",
    "clear_with_pin": "Mit PIN abschließen",
    "disarm": "Unscharf",
    "disarm_with_pin": "Mit PIN unscharf schalten",
    "false_alarm": "Fehlalarm",
    "false_alarm_with_pin": "Fehlalarm (PIN)",
    "open": "Aktion „Öffnen“",
    "open_rubise": "RUBISE öffnen",
    "silence": "Aktion „Stummschalten“",
    "silence_siren": "Sirene stummschalten",
    "silence_siren_with_pin": "Sirene stummschalten (PIN)"
  },
  "nl": {
    "acknowledge": "Bevestigen",
    "arm": "Inschakelen",
    "arm_now": "Nu inschakelen",
    "clear": "Afsluiten",
    "clear_with_pin": "Afsluiten met PIN-code",
    "disarm": "Uitschakelen",
    "disarm_with_pin": "Uitschakelen met PIN-code",
    "false_alarm": "Vals alarm",
    "false_alarm_with_pin": "Vals alarm (PIN)",
    "open": "Actie openen",
    "open_rubise": "RUBISE openen",
    "silence": "Actie stilzetten",
    "silence_siren": "Sirene stilzetten",
    "silence_siren_with_pin": "Sirene stilzetten (PIN)"
  },
  "ru": {
    "acknowledge": "Подтвердить",
    "arm": "Поставить на охрану",
    "arm_now": "Поставить на охрану сейчас",
    "clear": "Закрыть",
    "clear_with_pin": "Закрыть с PIN-кодом",
    "disarm": "Снять с охраны",
    "disarm_with_pin": "Снять с охраны с PIN-кодом",
    "false_alarm": "Ложная тревога",
    "false_alarm_with_pin": "Ложная тревога (PIN)",
    "open": "Действие «Открыть»",
    "open_rubise": "Открыть RUBISE",
    "silence": "Действие «Отключить звук»",
    "silence_siren": "Отключить сирену",
    "silence_siren_with_pin": "Отключить сирену (PIN)"
  },
  "ja": {
    "acknowledge": "確認",
    "arm": "警戒",
    "arm_now": "今すぐ警戒",
    "clear": "解決",
    "clear_with_pin": "PINコードで解決",
    "disarm": "解除",
    "disarm_with_pin": "PINコードで解除",
    "false_alarm": "誤報",
    "false_alarm_with_pin": "誤報 (PIN)",
    "open": "開くアクション",
    "open_rubise": "RUBISE を開く",
    "silence": "サイレンを停止するアクション",
    "silence_siren": "サイレンを停止",
    "silence_siren_with_pin": "サイレンを停止 (PIN)"
  },
  "pl": {
    "acknowledge": "Potwierdź odbiór",
    "arm": "Uzbrój",
    "arm_now": "Uzbrój teraz",
    "clear": "Zamknij",
    "clear_with_pin": "Zamknij kodem PIN",
    "disarm": "Rozbrój",
    "disarm_with_pin": "Rozbrój kodem PIN",
    "false_alarm": "Fałszywy alarm",
    "false_alarm_with_pin": "Fałszywy alarm (PIN)",
    "open": "Akcja otwarcia",
    "open_rubise": "Otwórz RUBISE",
    "silence": "Akcja wyciszenia",
    "silence_siren": "Wycisz syrenę",
    "silence_siren_with_pin": "Wycisz syrenę (PIN)"
  },
  "cs": {
    "acknowledge": "Potvrdit",
    "arm": "Zastřežit",
    "arm_now": "Zastřežit hned",
    "clear": "Uzavřít",
    "clear_with_pin": "Uzavřít PINem",
    "disarm": "Odstřežit",
    "disarm_with_pin": "Odstřežit PINem",
    "false_alarm": "Falešný poplach",
    "false_alarm_with_pin": "Falešný poplach (PIN)",
    "open": "Akce otevřít",
    "open_rubise": "Otevřít RUBISE",
    "silence": "Akce ztlumit",
    "silence_siren": "Ztlumit sirénu",
    "silence_siren_with_pin": "Ztlumit sirénu (PIN)"
  },
  "ro": {
    "acknowledge": "Confirmă",
    "arm": "Armează",
    "arm_now": "Armează acum",
    "clear": "Rezolvă",
    "clear_with_pin": "Rezolvă cu PIN",
    "disarm": "Dezarmează",
    "disarm_with_pin": "Dezarmează cu PIN",
    "false_alarm": "Alarmă falsă",
    "false_alarm_with_pin": "Alarmă falsă (PIN)",
    "open": "Acțiunea Deschide",
    "open_rubise": "Deschide RUBISE",
    "silence": "Acțiunea Oprește sirena",
    "silence_siren": "Oprește sirena",
    "silence_siren_with_pin": "Oprește sirena (PIN)"
  },
  "uk": {
    "acknowledge": "Взяти до відома",
    "arm": "Поставити на охорону",
    "arm_now": "Поставити на охорону зараз",
    "clear": "Закрити",
    "clear_with_pin": "Закрити з PIN-кодом",
    "disarm": "Зняти з охорони",
    "disarm_with_pin": "Зняти з охорони за PIN-кодом",
    "false_alarm": "Хибна тривога",
    "false_alarm_with_pin": "Хибна тривога (PIN)",
    "open": "Дія «Відкрити»",
    "open_rubise": "Відкрити RUBISE",
    "silence": "Дія «Вимкнути звук»",
    "silence_siren": "Вимкнути сирену",
    "silence_siren_with_pin": "Вимкнути сирену (PIN)"
  },
  "tr": {
    "acknowledge": "Kabul et",
    "arm": "Kur",
    "arm_now": "Şimdi kur",
    "clear": "Çöz",
    "clear_with_pin": "PIN ile çöz",
    "disarm": "Devre dışı bırak",
    "disarm_with_pin": "PIN ile devre dışı bırak",
    "false_alarm": "Yanlış alarm",
    "false_alarm_with_pin": "Yanlış alarm (PIN)",
    "open": "Aç eylemi",
    "open_rubise": "RUBISE'ı aç",
    "silence": "Sustur eylemi",
    "silence_siren": "Sireni sustur",
    "silence_siren_with_pin": "Sireni sustur (PIN)"
  },
  "el": {
    "acknowledge": "Επιβεβαίωση λήψης",
    "arm": "Οπλισμός",
    "arm_now": "Οπλισμός τώρα",
    "clear": "Επίλυση",
    "clear_with_pin": "Επίλυση με PIN",
    "disarm": "Αφοπλισμός",
    "disarm_with_pin": "Αφοπλισμός με PIN",
    "false_alarm": "Ψευδής συναγερμός",
    "false_alarm_with_pin": "Ψευδής συναγερμός (PIN)",
    "open": "Ενέργεια ανοίγματος",
    "open_rubise": "Άνοιγμα RUBISE",
    "silence": "Ενέργεια σίγασης",
    "silence_siren": "Σίγαση σειρήνας",
    "silence_siren_with_pin": "Σίγαση σειρήνας (PIN)"
  },
  "sv": {
    "acknowledge": "Kvittera",
    "arm": "Larma på",
    "arm_now": "Larma på nu",
    "clear": "Avsluta",
    "clear_with_pin": "Avsluta med PIN",
    "disarm": "Larma av",
    "disarm_with_pin": "Larma av med PIN",
    "false_alarm": "Falsklarm",
    "false_alarm_with_pin": "Falsklarm (PIN)",
    "open": "Öppna-åtgärd",
    "open_rubise": "Öppna RUBISE",
    "silence": "Tysta-åtgärd",
    "silence_siren": "Tysta sirenen",
    "silence_siren_with_pin": "Tysta sirenen (PIN)"
  },
  "nb": {
    "acknowledge": "Kvitter",
    "arm": "Aktiver",
    "arm_now": "Aktiver nå",
    "clear": "Avslutt",
    "clear_with_pin": "Avslutt med PIN",
    "disarm": "Deaktiver",
    "disarm_with_pin": "Deaktiver med PIN",
    "false_alarm": "Falsk alarm",
    "false_alarm_with_pin": "Falsk alarm (PIN)",
    "open": "Åpne-handling",
    "open_rubise": "Åpne RUBISE",
    "silence": "Demp-handling",
    "silence_siren": "Demp sirene",
    "silence_siren_with_pin": "Demp sirene (PIN)"
  },
  "da": {
    "acknowledge": "Kvittér",
    "arm": "Tilkobl",
    "arm_now": "Tilkobl nu",
    "clear": "Afslut",
    "clear_with_pin": "Afslut med PIN",
    "disarm": "Frakobl",
    "disarm_with_pin": "Frakobl med PIN",
    "false_alarm": "Falsk alarm",
    "false_alarm_with_pin": "Falsk alarm (PIN)",
    "open": "Åbn-handling",
    "open_rubise": "Åbn RUBISE",
    "silence": "Dæmp-handling",
    "silence_siren": "Dæmp sirene",
    "silence_siren_with_pin": "Dæmp sirene (PIN)"
  },
  "fi": {
    "acknowledge": "Kuittaa",
    "arm": "Viritä",
    "arm_now": "Viritä nyt",
    "clear": "Sulje",
    "clear_with_pin": "Sulje PIN-koodilla",
    "disarm": "Poista viritys",
    "disarm_with_pin": "Poista viritys PIN-koodilla",
    "false_alarm": "Väärä hälytys",
    "false_alarm_with_pin": "Väärä hälytys (PIN)",
    "open": "Avaa-toiminto",
    "open_rubise": "Avaa RUBISE",
    "silence": "Vaimenna-toiminto",
    "silence_siren": "Vaimenna sireeni",
    "silence_siren_with_pin": "Vaimenna sireeni (PIN)"
  },
  "hu": {
    "acknowledge": "Tudomásulvétel",
    "arm": "Élesítés",
    "arm_now": "Élesítés most",
    "clear": "Lezárás",
    "clear_with_pin": "Lezárás PIN-nel",
    "disarm": "Hatástalanítás",
    "disarm_with_pin": "Hatástalanítás PIN-nel",
    "false_alarm": "Téves riasztás",
    "false_alarm_with_pin": "Téves riasztás (PIN)",
    "open": "Megnyitás művelet",
    "open_rubise": "RUBISE megnyitása",
    "silence": "Elnémítás művelet",
    "silence_siren": "Sziréna elnémítása",
    "silence_siren_with_pin": "Sziréna elnémítása (PIN)"
  },
  "sk": {
    "acknowledge": "Potvrdiť",
    "arm": "Zastrážiť",
    "arm_now": "Zastrážiť teraz",
    "clear": "Uzavrieť",
    "clear_with_pin": "Uzavrieť pomocou PIN",
    "disarm": "Odstrážiť",
    "disarm_with_pin": "Odstrážiť s PIN",
    "false_alarm": "Falošný poplach",
    "false_alarm_with_pin": "Falošný poplach (PIN)",
    "open": "Akcia Otvoriť",
    "open_rubise": "Otvoriť RUBISE",
    "silence": "Akcia Umlčať",
    "silence_siren": "Umlčať sirénu",
    "silence_siren_with_pin": "Umlčať sirénu (PIN)"
  },
  "sl": {
    "acknowledge": "Potrdi",
    "arm": "Vklopi",
    "arm_now": "Vklopi zdaj",
    "clear": "Zaključi",
    "clear_with_pin": "Zaključi s PIN",
    "disarm": "Izklopi",
    "disarm_with_pin": "Izklopi s PIN",
    "false_alarm": "Lažni alarm",
    "false_alarm_with_pin": "Lažni alarm (PIN)",
    "open": "Dejanje odpiranja",
    "open_rubise": "Odpri RUBISE",
    "silence": "Dejanje utišanja",
    "silence_siren": "Utišaj sireno",
    "silence_siren_with_pin": "Utišaj sireno (PIN)"
  },
  "hr": {
    "acknowledge": "Potvrdi primitak",
    "arm": "Naoružaj",
    "arm_now": "Naoružaj odmah",
    "clear": "Zatvori",
    "clear_with_pin": "Zatvori PIN-om",
    "disarm": "Razoružaj",
    "disarm_with_pin": "Razoružaj PIN-om",
    "false_alarm": "Lažni alarm",
    "false_alarm_with_pin": "Lažni alarm (PIN)",
    "open": "Radnja otvaranja",
    "open_rubise": "Otvori RUBISE",
    "silence": "Radnja utišavanja",
    "silence_siren": "Utišaj sirenu",
    "silence_siren_with_pin": "Utišaj sirenu (PIN)"
  },
  "sr": {
    "acknowledge": "Потврди пријем",
    "arm": "Активирај",
    "arm_now": "Активирај сада",
    "clear": "Очисти",
    "clear_with_pin": "Очисти PIN-ом",
    "disarm": "Деактивирај",
    "disarm_with_pin": "Деактивирај PIN-ом",
    "false_alarm": "Лажни аларм",
    "false_alarm_with_pin": "Лажни аларм (PIN)",
    "open": "Радња отварања",
    "open_rubise": "Отвори RUBISE",
    "silence": "Радња утишавања",
    "silence_siren": "Утишај сирену",
    "silence_siren_with_pin": "Утишај сирену (PIN)"
  },
  "zh-Hans": {
    "acknowledge": "确认",
    "arm": "布防",
    "arm_now": "立即布防",
    "clear": "解除",
    "clear_with_pin": "使用 PIN 解除",
    "disarm": "撤防",
    "disarm_with_pin": "使用 PIN 撤防",
    "false_alarm": "误报",
    "false_alarm_with_pin": "误报 (PIN)",
    "open": "打开操作",
    "open_rubise": "打开 RUBISE",
    "silence": "静音操作",
    "silence_siren": "静音警笛",
    "silence_siren_with_pin": "静音警笛 (PIN)"
  },
  "zh-Hant": {
    "acknowledge": "確認",
    "arm": "設防",
    "arm_now": "立即設防",
    "clear": "解除",
    "clear_with_pin": "以 PIN 解除",
    "disarm": "撤防",
    "disarm_with_pin": "以 PIN 撤防",
    "false_alarm": "誤報",
    "false_alarm_with_pin": "誤報 (PIN)",
    "open": "開啟動作",
    "open_rubise": "開啟 RUBISE",
    "silence": "靜音動作",
    "silence_siren": "靜音警報器",
    "silence_siren_with_pin": "靜音警報器 (PIN)"
  },
  "ko": {
    "acknowledge": "확인",
    "arm": "경비 설정",
    "arm_now": "지금 경비 설정",
    "clear": "종료",
    "clear_with_pin": "PIN으로 종료",
    "disarm": "경비 해제",
    "disarm_with_pin": "PIN으로 경비 해제",
    "false_alarm": "오경보",
    "false_alarm_with_pin": "오경보 (PIN)",
    "open": "열기 동작",
    "open_rubise": "RUBISE 열기",
    "silence": "사이렌 끄기 동작",
    "silence_siren": "사이렌 끄기",
    "silence_siren_with_pin": "사이렌 끄기 (PIN)"
  },
  "id": {
    "acknowledge": "Akui",
    "arm": "Siagakan",
    "arm_now": "Siagakan sekarang",
    "clear": "Hapus",
    "clear_with_pin": "Hapus dengan PIN",
    "disarm": "Matikan siaga",
    "disarm_with_pin": "Matikan siaga dengan PIN",
    "false_alarm": "Alarm palsu",
    "false_alarm_with_pin": "Alarm palsu (PIN)",
    "open": "Tindakan buka",
    "open_rubise": "Buka RUBISE",
    "silence": "Tindakan bungkam",
    "silence_siren": "Bungkam sirene",
    "silence_siren_with_pin": "Bungkam sirene (PIN)"
  },
  "x-orcish": {
    "acknowledge": "Heard Ya",
    "arm": "Set Guard",
    "arm_now": "Set Guard now",
    "clear": "Wipe",
    "clear_with_pin": "Clear wiv PIN",
    "disarm": "Stand Down",
    "disarm_with_pin": "Stand down wiv PIN",
    "false_alarm": "False alarm",
    "false_alarm_with_pin": "False alarm (PIN)",
    "open": "Open doin'",
    "open_rubise": "Open RUBISE",
    "silence": "Hush doin'",
    "silence_siren": "Hush siren",
    "silence_siren_with_pin": "Hush siren (PIN)"
  },
  "x-uwu": {
    "acknowledge": "i saw it",
    "arm": "arm",
    "arm_now": "arm now",
    "clear": "poof",
    "clear_with_pin": "clear w PIN",
    "disarm": "disarm pls",
    "disarm_with_pin": "disarm w PIN",
    "false_alarm": "false alarm",
    "false_alarm_with_pin": "false alarm (PIN)",
    "open": "open button",
    "open_rubise": "open RUBISE",
    "silence": "silence button",
    "silence_siren": "shush siren",
    "silence_siren_with_pin": "shush siren (PIN)"
  },
  "x-medieval-peasant": {
    "acknowledge": "Heard Ye",
    "arm": "Arm",
    "arm_now": "Arm now",
    "clear": "Sweep Away",
    "clear_with_pin": "Clear with PIN",
    "disarm": "Stand Easy",
    "disarm_with_pin": "Disarm with PIN",
    "false_alarm": "False alarm",
    "false_alarm_with_pin": "False alarm (PIN)",
    "open": "Open button",
    "open_rubise": "Open RUBISE",
    "silence": "Hush button",
    "silence_siren": "Hush siren",
    "silence_siren_with_pin": "Hush siren (PIN)"
  },
  "x-galactic-wise": {
    "acknowledge": "Acknowledge",
    "arm": "Arm",
    "arm_now": "Arm now",
    "clear": "Clear",
    "clear_with_pin": "Clear with PIN",
    "disarm": "Disarm",
    "disarm_with_pin": "Disarm with PIN",
    "false_alarm": "False, the alarm was",
    "false_alarm_with_pin": "False, the alarm was (PIN)",
    "open": "Open action",
    "open_rubise": "Open RUBISE",
    "silence": "Silence action",
    "silence_siren": "Silence the siren",
    "silence_siren_with_pin": "Silence the siren (PIN)"
  },
  "x-shakespearean": {
    "acknowledge": "Acknowledge",
    "arm": "Arm",
    "arm_now": "Arm now",
    "clear": "Clear",
    "clear_with_pin": "Clear with PIN",
    "disarm": "Disarm",
    "disarm_with_pin": "Disarm with PIN",
    "false_alarm": "A false alarm",
    "false_alarm_with_pin": "A false alarm (PIN)",
    "open": "Open action",
    "open_rubise": "Open RUBISE",
    "silence": "Silence action",
    "silence_siren": "Hush the siren",
    "silence_siren_with_pin": "Hush the siren (PIN)"
  },
  "x-pirate": {
    "acknowledge": "I hear ye",
    "arm": "Arm",
    "arm_now": "Arm right now",
    "clear": "Swab",
    "clear_with_pin": "Stand down with PIN",
    "disarm": "Stand down",
    "disarm_with_pin": "Disarm with PIN",
    "false_alarm": "False alarm",
    "false_alarm_with_pin": "False alarm (PIN)",
    "open": "Open button",
    "open_rubise": "Open RUBISE",
    "silence": "Silence button",
    "silence_siren": "Hush siren",
    "silence_siren_with_pin": "Hush siren (PIN)"
  },
  "x-caveman": {
    "acknowledge": "Me heard",
    "arm": "Guard",
    "arm_now": "Guard now",
    "clear": "Wipe",
    "clear_with_pin": "Wipe with PIN",
    "disarm": "Stop guard",
    "disarm_with_pin": "Stop guard with PIN",
    "false_alarm": "False alarm",
    "false_alarm_with_pin": "False alarm (PIN)",
    "open": "Open deed",
    "open_rubise": "Open RUBISE",
    "silence": "Hush deed",
    "silence_siren": "Make siren quiet",
    "silence_siren_with_pin": "Make siren quiet (PIN)"
  },
  "x-pig-latin": {
    "acknowledge": "Acknowledgeway",
    "arm": "Armway",
    "arm_now": "Armway ownay",
    "clear": "Earclay",
    "clear_with_pin": "Earclay ithway PIN",
    "disarm": "Isarmday",
    "disarm_with_pin": "Isarmday ithway PIN",
    "false_alarm": "Alsefay alarmway",
    "false_alarm_with_pin": "Alsefay alarmway (PIN)",
    "open": "Openway actionway",
    "open_rubise": "Openway RUBISE",
    "silence": "Ilencesay actionway",
    "silence_siren": "Ilencesay irensay",
    "silence_siren_with_pin": "Ilencesay irensay (PIN)"
  }
}

def get_notification_action_label(lang: str | None, action: str, fallback: str | None = None) -> str:
    """Return a localized mobile notification action label."""
    normalized = get_notification_language(lang)
    action_key = str(action or "").strip()
    labels = _NOTIFICATION_ACTION_LABELS.get(normalized) or {}
    fallback_labels = _NOTIFICATION_ACTION_LABELS.get(FALLBACK_NOTIFICATION_LANGUAGE) or {}
    return str(labels.get(action_key) or fallback_labels.get(action_key) or fallback or action_key)

_REMINDER_TITLES: dict[str, str] = {
  "en": "🚨 Alarm Still Active",
  "fr": "🚨 Alarme toujours active",
  "es": "🚨 La alarma sigue activa",
  "pt-PT": "🚨 Alarme ainda ativo",
  "pt-BR": "🚨 Alarme ainda ativo",
  "it": "🚨 Allarme ancora attivo",
  "de": "🚨 Alarm weiterhin aktiv",
  "nl": "🚨 Alarm nog steeds actief",
  "ru": "🚨 Тревога продолжается",
  "ja": "🚨 アラームが作動中",
  "pl": "🚨 Alarm nadal aktywny",
  "cs": "🚨 Alarm stále aktivní",
  "ro": "🚨 Alarma este încă activă",
  "uk": "🚨 Тривога триває",
  "tr": "🚨 Alarm Hâlâ Etkin",
  "el": "🚨 Ο συναγερμός είναι ακόμη ενεργός",
  "sv": "🚨 Larmet fortfarande aktivt",
  "nb": "🚨 Alarmen er fortsatt aktiv",
  "da": "🚨 Alarm stadig aktiv",
  "fi": "🚨 Hälytys yhä aktiivinen",
  "hu": "🚨 A riasztó még aktív",
  "sk": "🚨 Alarm stále aktívny",
  "sl": "🚨 Alarm je še vedno aktiven",
  "hr": "🚨 Alarm je još aktivan",
  "sr": "🚨 Аларм је и даље активан",
  "zh-Hans": "🚨 警报仍在进行",
  "zh-Hant": "🚨 警報仍在進行中",
  "ko": "🚨 경보가 계속 활성 중",
  "id": "🚨 Alarm Masih Aktif",
  "x-orcish": "🚨 Alarm Still Goin'",
  "x-uwu": "🚨 alarm still active!! >_<",
  "x-medieval-peasant": "🚨 Alarm Still Ringing",
  "x-galactic-wise": "🚨 Active still, the alarm is",
  "x-shakespearean": "🚨 Peril Bell Yet Soundeth!",
  "x-pirate": "🚨 Alarm Still Ringin'!",
  "x-caveman": "🚨 Alarm Still Roaring",
  "x-pig-latin": "🚨 Alarmway Illstay Activeway"
}
def build_notification(
    event_type: str,
    context: dict,
    language: str = "en",
) -> tuple[str, str]:
    """Return (title, message) for the given event type and language.

    Unknown languages and missing templates fall back to English. Legacy ids
    such as "pt" and "pt_br" normalize to "pt-PT" and "pt-BR".
    """
    normalized = get_notification_language(language)
    lang_dict = MESSAGES.get(normalized) or MESSAGES[FALLBACK_NOTIFICATION_LANGUAGE]
    template = lang_dict.get(event_type) or MESSAGES[FALLBACK_NOTIFICATION_LANGUAGE].get(event_type) or {}
    title = template.get("title", event_type)
    duration_seconds = _duration_seconds(context.get("duration"))
    remaining_seconds = _duration_seconds(context.get("remaining_seconds"))
    duration_text = context.get("duration_text") or format_notification_duration(duration_seconds, normalized)
    remaining_text = context.get("remaining_text") or format_notification_duration(remaining_seconds, normalized)
    lockout_text = context.get("lockout_text") or format_notification_duration(
        remaining_seconds if remaining_seconds is not None else duration_seconds,
        normalized,
    )

    safe_ctx = {
        k: context.get(k, "?")
        for k in (
            "sensor", "sensor_name", "sensor_id", "mode", "days", "duration", "zone",
            "zone_name", "trigger", "source", "state",
            "incident_id", "incident_type", "action", "result", "reason", "alarm_state",
            "device_name", "user_name", "time", "date", "remaining_seconds",
        )
    }
    raw_trigger = str(context.get("trigger") or "").strip()
    if raw_trigger:
        # SOS trigger values are source-type ids ("pin", "card_gesture").
        safe_ctx["trigger"] = get_notification_label(normalized, "sources", raw_trigger, raw_trigger)
    safe_ctx.update({
        "duration_text": duration_text,
        "remaining_text": remaining_text,
        "lockout_text": lockout_text,
    })
    safe_ctx.update({
        "mode_label": resolve_mode_label(normalized, context),
        "armed_mode_label": get_notification_label(normalized, "modes", str(context.get("armed_mode") or context.get("mode") or ""), str(context.get("armed_mode") or context.get("mode") or "")),
        "alarm_state_label": get_notification_label(normalized, "mode_states", str(context.get("alarm_state") or context.get("state") or ""), str(context.get("alarm_state") or context.get("state") or "")),
        "sensor_type_label": get_notification_label(normalized, "sensor_types", str(context.get("sensor_type") or ""), str(context.get("sensor_type") or "")),
        "severity_label": get_notification_label(normalized, "severity", str(context.get("severity") or ""), str(context.get("severity") or "")),
        "incident_type_label": get_notification_label(normalized, "incident_types", str(context.get("incident_type") or ""), str(context.get("incident_type") or "")),
        "source_label": get_notification_label(normalized, "sources", str(context.get("source") or ""), str(context.get("source") or "")),
        "state_label": get_notification_label(normalized, "states", str(context.get("state") or ""), str(context.get("state") or "")),
        "action_label": get_notification_label(normalized, "actions", str(context.get("action") or ""), str(context.get("action") or "")),
        "result_label": get_notification_label(normalized, "results", str(context.get("result") or ""), str(context.get("result") or "")),
        "reason_label": get_notification_label(normalized, "reasons", str(context.get("reason") or ""), str(context.get("reason") or "")),
    })
    try:
        message = template.get("message", "").format_map(safe_ctx)
    except Exception:
        message = template.get("message", "")

    if context.get("is_reminder") and event_type == "alarm_triggered":
        title = _REMINDER_TITLES.get(normalized) or _REMINDER_TITLES[FALLBACK_NOTIFICATION_LANGUAGE]
        sensor = context.get("sensor", "?")
        duration = context.get("duration")
        message = f"{sensor} • {format_notification_duration(duration, normalized)}" if duration is not None else sensor

    return title, message
