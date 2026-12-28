import logging

from homeassistant.components import frontend
from homeassistant.core import HomeAssistant

_LOGGER = logging.getLogger(__name__)

PANEL_NAME    = "home-alarm"
PANEL_TITLE   = "RUBISE Home Alarm"
# The miniature RUBISE Heartguard, from the "rubise" icon set that
# www/home_alarm/rubise_icons.js registers on every Home Assistant page.
PANEL_ICON    = "rubise:heartguard"
# Used when that icon set could not be added, so the sidebar never shows a
# blank icon.
PANEL_FALLBACK_ICON = "mdi:shield-home"
MODULE_URL    = "/home_alarm_static/home_alarm/panel.js?v=487"
ELEMENT_NAME  = "home-alarm-panel"
BRAND_ICONS_URL = "/home_alarm_static/home_alarm/rubise_icons.js?v=2"

# Runtime guard — panels must only be registered once per HA runtime
_PANEL_GUARD_KEY = "home_alarm_native_panel_registered"
_BRAND_ICONS_KEY = "home_alarm_brand_icons_registered"


def register_brand_icons(hass: HomeAssistant) -> bool:
    """Load the RUBISE icon set on every Home Assistant page.

    Returns whether the icon set is available. Idempotent; a failure only
    affects the sidebar icon, never the integration setup.
    """
    if hass.data.get(_BRAND_ICONS_KEY):
        return True
    try:
        frontend.add_extra_js_url(hass, BRAND_ICONS_URL)
    except Exception:  # noqa: BLE001 - the icon is cosmetic
        _LOGGER.debug("home_alarm: the RUBISE sidebar icon could not be added")
        return False
    hass.data[_BRAND_ICONS_KEY] = True
    return True


def remove_brand_icons(hass: HomeAssistant) -> None:
    """Stop loading the RUBISE icon set, for example when the entry unloads."""
    if not hass.data.pop(_BRAND_ICONS_KEY, None):
        return
    try:
        frontend.remove_extra_js_url(hass, BRAND_ICONS_URL)
    except Exception:  # noqa: BLE001 - nothing to undo
        _LOGGER.debug("home_alarm: the RUBISE sidebar icon was already removed")


async def async_register_panel(hass: HomeAssistant, enabled: bool = True) -> None:
    """Register the native Lit configuration panel in the HA sidebar.

    The JS module is served from the existing /home_alarm_static/ static path
    (registered unconditionally by __init__.py).  This function is
    idempotent — safe to call on every config-entry reload.

    Config is nested under '_panel_custom' because newer HA versions
    (partial-panel-resolver / load-custom-panel) read from
    panel.config._panel_custom, not panel.config directly.
    """
    if not enabled:
        return
    if hass.data.get(_PANEL_GUARD_KEY):
        return
    hass.data[_PANEL_GUARD_KEY] = True
    version = await _async_integration_version(hass)
    icon = PANEL_ICON if register_brand_icons(hass) else PANEL_FALLBACK_ICON

    frontend.async_register_built_in_panel(
        hass,
        component_name="custom",
        sidebar_title=PANEL_TITLE,
        sidebar_icon=icon,
        frontend_url_path=PANEL_NAME,
        config={
            "_panel_custom": {
                "name": ELEMENT_NAME,
                "module_url": MODULE_URL,
                "embed_iframe": False,
                "trust_external_script": False,
            },
            # Shown with the copyright and license in the System tab.
            "rubise_version": version,
        },
        require_admin=True,
    )


async def _async_integration_version(hass: HomeAssistant) -> str:
    """Return the version from manifest.json, or "" when it is unavailable."""
    try:
        from homeassistant.loader import async_get_integration

        integration = await async_get_integration(hass, "home_alarm")
        return str(integration.version or "")
    except Exception:  # noqa: BLE001 - the panel must register regardless
        return ""
