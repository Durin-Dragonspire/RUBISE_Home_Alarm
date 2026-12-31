from __future__ import annotations

import asyncio
from pathlib import Path
import re

import voluptuous as vol

from homeassistant import config_entries
from homeassistant.core import callback
from homeassistant.config_entries import ConfigEntry
from homeassistant.helpers.selector import selector

from .const import DOMAIN, STORAGE_KEY, hash_pin
from .legal_acceptance import DISCLAIMER_URL, acceptance_record
from .options_flow import HomeAlarmOptionsFlow


class HomeAlarmConfigFlow(config_entries.ConfigFlow, domain=DOMAIN):
    """Config flow for RUBISE Home Alarm."""

    VERSION = 1

    def __init__(self) -> None:
        self._admin_pin_hash: str | None = None
        self._keeps_existing_data = False

    async def _has_existing_data(self) -> bool:
        """Whether an earlier installation left its users and settings behind."""
        path = Path(self.hass.config.path(".storage", STORAGE_KEY))
        return await asyncio.to_thread(path.exists)

    async def async_step_user(self, user_input=None):
        """Handle the initial setup step.

        This integration is a single-instance alarm system.
        All operational configuration lives in internal storage,
        not in the config entry itself.
        """
        if self._async_current_entries():
            return self.async_abort(reason="single_instance_allowed")
        if await self._has_existing_data():
            return await self.async_step_existing_data()

        errors: dict[str, str] = {}
        if user_input is not None:
            admin_pin = str(user_input.get("admin_pin") or "").strip()
            confirmation = str(user_input.get("admin_pin_confirmation") or "").strip()
            if not re.fullmatch(r"\d{6,12}", admin_pin):
                errors["admin_pin"] = "admin_pin_format"
            elif admin_pin in {"000000", "111111", "123456", "654321"}:
                errors["admin_pin"] = "admin_pin_weak"
            if confirmation != admin_pin:
                errors["admin_pin_confirmation"] = "admin_pin_mismatch"
            if not errors:
                self._admin_pin_hash = await asyncio.to_thread(hash_pin, admin_pin)
                return await self.async_step_disclaimer()

        return self.async_show_form(
            step_id="user",
            data_schema=vol.Schema({
                vol.Required("admin_pin"): selector({"text": {"type": "password"}}),
                vol.Required("admin_pin_confirmation"): selector({"text": {"type": "password"}}),
            }),
            errors=errors,
        )

    async def async_step_existing_data(self, user_input=None):
        """Explain that the saved users keep their PINs; a new one is not asked."""
        if user_input is None:
            return self.async_show_form(step_id="existing_data", data_schema=vol.Schema({}))
        self._keeps_existing_data = True
        return await self.async_step_disclaimer()

    async def async_step_disclaimer(self, user_input=None):
        """Ask the administrator to accept the safety notice and disclaimer."""
        if self._admin_pin_hash is None and not self._keeps_existing_data:
            return await self.async_step_user()
        errors: dict[str, str] = {}
        if user_input is not None:
            if user_input.get("accept_disclaimer") is True:
                data = acceptance_record()
                if not self._keeps_existing_data:
                    data = {"initial_admin_pin_hash": self._admin_pin_hash, **data}
                return self.async_create_entry(title="RUBISE Home Alarm", data=data)
            errors["accept_disclaimer"] = "disclaimer_required"
        return self.async_show_form(
            step_id="disclaimer",
            data_schema=vol.Schema({
                vol.Required("accept_disclaimer", default=False): selector({"boolean": {}}),
            }),
            errors=errors,
            description_placeholders={"url": DISCLAIMER_URL},
        )

    @staticmethod
    @callback
    def async_get_options_flow(
        config_entry: ConfigEntry,
    ) -> HomeAlarmOptionsFlow:
        """Return the options flow handler (HA 2025 pattern)."""
        return HomeAlarmOptionsFlow()
