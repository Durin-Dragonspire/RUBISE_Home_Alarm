"""Repair flows: reliable-command receipt storage and the safety notice."""

from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.components.repairs import (
    ConfirmRepairFlow,
    RepairsFlow,
    RepairsFlowResult,
)
from homeassistant.core import HomeAssistant

from .const import DOMAIN
from .legal_acceptance import DISCLAIMER_URL, ISSUE_ID as DISCLAIMER_ISSUE_ID, record_acceptance
from .mobile_reliable_commands import (
    DIRECT_COMMAND_DEFAULT_TARGET_RECORDS,
    DIRECT_COMMAND_MAX_TARGET_RECORDS,
    DIRECT_COMMAND_MIN_TARGET_RECORDS,
    service_for,
)

ISSUE_ID = "direct_command_receipt_archive_capacity"


def _service(hass: HomeAssistant):
    protocol = hass.data.get(DOMAIN, {}).get("mobile_protocol_manager")
    return service_for(protocol) if protocol is not None else None


class CommandReceiptCapacityRepairFlow(RepairsFlow):
    """Offer only explicit, bounded receipt maintenance operations."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> RepairsFlowResult:
        # HA can pass issue metadata to the initial step before the form is submitted.
        if user_input is not None and "action" in user_input:
            action = user_input["action"]
            if action == "clean_expired":
                service = _service(self.hass)
                if service is None:
                    return self.async_abort(reason="integration_not_loaded")
                status = await service.async_maintenance(force=True)
                if status["total_records"] >= status["target_records"]:
                    return self.async_abort(reason="capacity_remains")
                return self.async_create_entry(title="", data={})
            if action == "trim_to_target":
                return await self.async_step_confirm_trim()
            return await self.async_step_change_target()
        service = _service(self.hass)
        status = service.safe_status() if service is not None else {}
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema({
                vol.Required("action"): vol.In({
                    "clean_expired": "Clean expired receipts",
                    "trim_to_target": "Trim terminal receipts to target",
                    "change_target": "Change receipt target",
                })
            }),
            description_placeholders={
                "total": str(status.get("total_records", 0)),
                "terminal": str(status.get("terminal_records", 0)),
                "active": str(status.get("active_records", 0)),
                "oldest": str(status.get("oldest_receipt_at") or "none"),
                "expiring": str(status.get("expiring_next_24_hours", 0)),
                "percent": str(status.get("usage_percent", 0)),
                "target": str(status.get("target_records", 0)),
                "hard": str(status.get("hard_limit_records", 0)),
            },
        )

    async def async_step_confirm_trim(
        self, user_input: dict[str, Any] | None = None
    ) -> RepairsFlowResult:
        if user_input is None:
            return self.async_show_form(
                step_id="confirm_trim", data_schema=vol.Schema({})
            )
        service = _service(self.hass)
        if service is None:
            return self.async_abort(reason="integration_not_loaded")
        await service.async_trim_to_target(actor={"source": "ha_repair"})
        return self.async_create_entry(title="", data={})

    async def async_step_change_target(
        self, user_input: dict[str, Any] | None = None
    ) -> RepairsFlowResult:
        domain_data = self.hass.data.get(DOMAIN, {})
        entry = domain_data.get("config_entry")
        if entry is None:
            return self.async_abort(reason="integration_not_loaded")
        if user_input is None:
            current = int(
                getattr(entry, "options", {}).get(
                    "direct_command_receipt_target_records",
                    DIRECT_COMMAND_DEFAULT_TARGET_RECORDS,
                )
            )
            return self.async_show_form(
                step_id="change_target",
                data_schema=vol.Schema({
                    vol.Required("target_records", default=current): vol.All(
                        vol.Coerce(int),
                        vol.Range(
                            min=DIRECT_COMMAND_MIN_TARGET_RECORDS,
                            max=DIRECT_COMMAND_MAX_TARGET_RECORDS,
                        ),
                    )
                }),
            )
        options = dict(getattr(entry, "options", {}) or {})
        options["direct_command_receipt_target_records"] = int(
            user_input["target_records"]
        )
        self.hass.config_entries.async_update_entry(entry, options=options)
        service = _service(self.hass)
        if service is not None:
            await service.async_target_changed()
        return self.async_create_entry(title="", data={})


class SafetyDisclaimerRepairFlow(RepairsFlow):
    """Record acceptance of the safety notice for an existing installation."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> RepairsFlowResult:
        entry = self.hass.data.get(DOMAIN, {}).get("config_entry")
        if entry is None:
            return self.async_abort(reason="integration_not_loaded")
        errors: dict[str, str] = {}
        if user_input is not None and "accept_disclaimer" in user_input:
            if user_input["accept_disclaimer"] is True:
                record_acceptance(self.hass, entry)
                return self.async_create_entry(title="", data={})
            errors["accept_disclaimer"] = "disclaimer_required"
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema({vol.Required("accept_disclaimer", default=False): bool}),
            errors=errors,
            description_placeholders={"url": DISCLAIMER_URL},
        )


async def async_create_fix_flow(
    hass: HomeAssistant,
    issue_id: str,
    data: dict[str, str | int | float | None] | None,
) -> RepairsFlow:
    """Create a fix flow for a RUBISE Repair issue."""
    if issue_id == ISSUE_ID:
        return CommandReceiptCapacityRepairFlow()
    if issue_id == DISCLAIMER_ISSUE_ID:
        return SafetyDisclaimerRepairFlow()
    return ConfirmRepairFlow()
