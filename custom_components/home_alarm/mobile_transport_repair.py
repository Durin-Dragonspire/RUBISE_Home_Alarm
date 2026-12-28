"""Owner-authorized repair of missing HA transport, never device authority."""

from .mobile_device_manager import MobileDeviceError
from .mobile_setup import MobileSetupService
from .notification_targets import is_rubise_native_app_id
from .storage_transaction import storage_config_transaction


async def repair_transport(devices, authorize, *, expected_webhook, webhook=None):
    return await devices._registration_recovery_transaction(
        lambda: _repair_transport(devices, authorize, expected_webhook=expected_webhook, webhook=webhook)
    )


async def _repair_transport(devices, authorize, *, expected_webhook, webhook=None):
    """Probe without writes, or bind one verified replacement durably.

    The caller creates HA's encrypted registration. Its secret never enters
    RUBISE storage. Repeated commit requests are safe after a lost response.
    """
    async with storage_config_transaction(devices.storage, fallback_lock=devices._role_request_lock):
        principal = authorize()
        record = MobileSetupService(devices.storage, devices)._record(principal)
        current = record.get("ha_registration_id")
        if current != expected_webhook and (not webhook or current != webhook):
            raise MobileDeviceError("setup_session_changed")
        entries = devices.hass.config_entries.async_entries("mobile_app")

        def matches(candidate):
            return [entry for entry in entries
                    if entry.data.get("webhook_id") == candidate
                    and entry.data.get("device_id") == record.get("installation_id")
                    and entry.data.get("user_id") == principal.ha_user_id
                    and is_rubise_native_app_id(entry.data.get("app_id"))]

        if not webhook:
            if len(matches(current)) > 1:
                raise MobileDeviceError("registration_transport_unconfirmed")
            if not matches(current) and any(
                    entry.data.get("device_id") == record.get("installation_id")
                    for entry in entries):
                raise MobileDeviceError("registration_transport_unconfirmed")
            return {"status": "registered" if len(matches(current)) == 1 else "missing"}
        if len(matches(webhook)) != 1:
            raise MobileDeviceError("registration_identity_mismatch")
        if sum(entry.data.get("device_id") == record.get("installation_id") for entry in entries) != 1:
            raise MobileDeviceError("registration_transport_unconfirmed")
        app_data = matches(webhook)[0].data.get("app_data") or {}
        if app_data.get("profile_id", principal.profile_id) != principal.profile_id:
            raise MobileDeviceError("registration_identity_mismatch")
        if current != webhook and matches(current):
            raise MobileDeviceError("registration_transport_still_active")
        if any(other.get("device_id") != record["device_id"]
               and other.get("ha_registration_id") == webhook
               for other in devices.data["devices"].values() if isinstance(other, dict)):
            raise MobileDeviceError("installation_already_registered")
        live = devices.data["devices"][record["device_id"]]
        target = devices.storage.data.get("notifications", {}).get("devices", {}).get(record.get("native_target_id"))
        if isinstance(target, dict) and (
                target.get("rubise_mobile_device_id") != record["device_id"]
                or target.get("lifecycle_state", "active") != "active"):
            raise MobileDeviceError("setup_notification_target_unavailable")
        if (current == webhook and isinstance(target, dict)
                and target.get("mobile_app_webhook_id") == webhook
                and target.get("mobile_app_config_entry_id") == matches(webhook)[0].entry_id):
            return {"status": "repaired"}
        rollback = devices._capture_registration_rollback(notifications=True)
        try:
            live["ha_registration_id"] = webhook
            if isinstance(target, dict):
                target["mobile_app_app_id"] = matches(webhook)[0].data["app_id"]
                target["mobile_app_config_entry_id"] = matches(webhook)[0].entry_id
                target["mobile_app_webhook_id"] = webhook
            from .notifications import reconcile_rubise_native_notification_targets
            reconcile_rubise_native_notification_targets(devices.hass, devices.storage)
            MobileSetupService(devices.storage, devices)._target(live, devices.storage.data.get("notifications", {}))
            await devices._persist("mobile_notification_transport_repaired", reconcile_targets=False,
                                   changed_domains={"mobile_app", "notifications"})
        except BaseException:
            rollback()
            raise
        return {"status": "repaired"}
