from homeassistant.components import frontend
from homeassistant.core import HomeAssistant

PANEL_NAME   = "alarm-history"
PANEL_TITLE  = "Alarm History"
PANEL_ICON   = "mdi:alarm-light"
ELEMENT_NAME = "home-alarm-history"
MODULE_URL   = "/home_alarm_static/history/panel.js?v=118"

# Runtime guard key (unchanged — __init__.py references this name)
_PANEL_GUARD_KEY = "home_alarm_history_panel_registered"


async def async_register_history_panel_if_enabled(
    hass: HomeAssistant,
    storage,
) -> None:
    """Conditionally register the Alarm History native custom panel.

    Reads `ui_panels.history_panel_enabled` from storage.  When False
    (the default), the history panel is simply not added to the sidebar.
    A UI reload is required for changes to take effect.

    The JS module is served from /home_alarm_static/history/ (covered by
    the unconditional static path registered by __init__.py).
    This function is idempotent — safe to call on every config-entry reload.
    """
    enabled = storage.data.get("ui_panels", {}).get("history_panel_enabled", False)
    if not enabled:
        return

    if hass.data.get(_PANEL_GUARD_KEY):
        return
    hass.data[_PANEL_GUARD_KEY] = True

    frontend.async_register_built_in_panel(
        hass,
        component_name="custom",
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        frontend_url_path=PANEL_NAME,
        config={
            "_panel_custom": {
                "name": ELEMENT_NAME,
                "module_url": MODULE_URL,
            }
        },
        require_admin=False,
    )


# Keep the old name for backward-compat with any external callers
async def async_register_panel(hass: HomeAssistant) -> None:
    """Legacy entry point: register native history panel unconditionally."""
    if hass.data.get(_PANEL_GUARD_KEY):
        return
    hass.data[_PANEL_GUARD_KEY] = True

    frontend.async_register_built_in_panel(
        hass,
        component_name="custom",
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        frontend_url_path=PANEL_NAME,
        config={
            "_panel_custom": {
                "name": ELEMENT_NAME,
                "module_url": MODULE_URL,
            }
        },
        require_admin=False,
    )
