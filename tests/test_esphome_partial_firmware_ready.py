"""A device whose firmware leaves out optional actions still becomes ready."""
from __future__ import annotations

import types
import unittest

from tests.esphome_builder_harness import load_builder_namespace, make_module
from tests.test_esphome_nonrelay_transport_probe import _Services, _class_methods


def _manager(offered: set[str], *, sos_key: str = "sos_cleared"):
    """A manager double with the real synchronization code and a list of calls."""
    namespace = _class_methods(
        "_async_sync_current_security_state",
        "_device_offers_action",
        "_may_have_fingerprint_reader",
    )
    namespace["withhold_duress_from_node"] = lambda *_args: None
    calls: list[str] = []

    async def deliver(device, key, _payload, **_options):
        calls.append(key)
        return ("esphome", f"{device['esphome_node_name']}_{key}") in offered

    manager = types.SimpleNamespace(
        hass=types.SimpleNamespace(services=_Services(offered)),
        calls=calls,
        storage=types.SimpleNamespace(get_sos_runtime=dict, get_sos_config=dict),
        _call_device_service=deliver,
        _recovery_key=lambda device: device["managed_id"],
        _current_alarm_state_payload=dict,
        _current_command_policy_payload=dict,
        _command_policy_fingerprint=lambda _policy: (),
        _current_alarm_trigger_payload=lambda: None,
        _current_sos_payload=lambda: (sos_key, {}),
    )
    for name in ("_async_sync_current_security_state", "_device_offers_action", "_may_have_fingerprint_reader"):
        if name in namespace:
            setattr(manager, name, types.MethodType(namespace[name], manager))
    return manager


PANEL = {
    "managed_id": "panel-1", "role": "alarm_panel", "esphome_node_name": "panel",
    "services": {"outgoing": ["alarm_state_update", "command_policy_update", "sos_triggered", "sos_cleared"]},
}


def _offered(node: str, *keys: str) -> set:
    return {("esphome", f"{node}_{key}") for key in keys}


class PartialFirmwareReadyTests(unittest.IsolatedAsyncioTestCase):
    async def test_panel_without_sos_actions_is_synchronized(self):
        for sos_key in ("sos_cleared", "sos_triggered"):
            with self.subTest(sos_key=sos_key):
                manager = _manager(_offered("panel", "alarm_state_update", "command_policy_update"), sos_key=sos_key)
                self.assertTrue(await manager._async_sync_current_security_state(PANEL))
                self.assertNotIn(sos_key, manager.calls)

    async def test_sos_still_reaches_a_device_that_offers_it(self):
        manager = _manager(_offered("panel", "alarm_state_update", "command_policy_update", "sos_triggered"), sos_key="sos_triggered")
        self.assertTrue(await manager._async_sync_current_security_state(PANEL))
        self.assertIn("sos_triggered", manager.calls)

    async def test_missing_alarm_state_or_policy_still_fails(self):
        for offered in ((), ("alarm_state_update",), ("command_policy_update",)):
            with self.subTest(offered=offered):
                self.assertFalse(await _manager(_offered("panel", *offered))._async_sync_current_security_state(PANEL))


class ReaderProbeTests(unittest.IsolatedAsyncioTestCase):
    async def _probe(self, offered: set[str], capabilities: dict | None = None):
        methods = _class_methods(
            "_handle_transport_probe", "_record_transport_probe",
            "_device_offers_action", "_may_have_fingerprint_reader",
        )
        device = {
            "managed_id": "reader-1", "role": "credential_reader", "enabled": True,
            "esphome_node_name": "reader", "ha_device_id": "ha-reader",
            "owner_incarnation_id": "owner-1", "capabilities": capabilities,
            "services": {"outgoing": ["reader_feedback", "fingerprint_status_request"]},
        }
        refreshes: list = []
        manager = types.SimpleNamespace(
            storage=types.SimpleNamespace(find_managed_esphome_device=lambda _id: device),
            hass=types.SimpleNamespace(services=_Services(offered)),
            _transport_runtime={},
            _cancel_node_recovery=lambda _device: None,
            _schedule_fingerprint_status_refresh=refreshes.append,
        )
        for name in ("_record_transport_probe", "_device_offers_action", "_may_have_fingerprint_reader"):
            if name in methods:
                setattr(manager, name, types.MethodType(methods[name], manager))
        await methods["_handle_transport_probe"](manager, device, types.SimpleNamespace(data={"boot_id": "A"}))
        return manager._transport_runtime["reader-1"]["synchronization"], len(refreshes)

    async def test_discovered_reader_without_a_fingerprint_module_is_ready(self):
        self.assertEqual(("ready", 0), await self._probe(_offered("reader", "reader_feedback")))

    async def test_reader_that_offers_fingerprint_is_asked_first(self):
        self.assertEqual(
            ("pending", 1),
            await self._probe(_offered("reader", "reader_feedback", "fingerprint_status_request")),
        )

    async def test_expected_fingerprint_reader_without_its_action_is_not_ready(self):
        self.assertEqual(
            ("pending", 1),
            await self._probe(_offered("reader", "reader_feedback"), {"credential_inputs": ["fingerprint"]}),
        )


class KeypadCommandDeadlineTests(unittest.TestCase):
    """RUBISE refuses a command whose deadline has passed."""

    def test_generated_keypad_sends_a_deadline_in_the_future(self):
        builder = load_builder_namespace()
        firmware, _, validation = builder["_generate_esphome_yaml"](
            make_module(builder, "alarm_panel", "Keypad")
        )
        self.assertTrue(validation["ok"])
        # ESPTime::strftime reads the separate hour, minute and second fields.
        # Adding to "timestamp" alone sends the moment the key was pressed.
        self.assertNotIn("timestamp +=", firmware)
        deadlines = firmware.count("id(pending_action_expires_at) = buf;")
        self.assertGreaterEqual(deadlines, 6)
        self.assertEqual(deadlines, firmware.count(
            "expiry = ESPTime::from_epoch_utc(expiry.timestamp + 30);"
        ))
        self.assertEqual(deadlines, firmware.count(
            'expiry.strftime(buf, sizeof(buf), "%Y-%m-%dT%H:%M:%SZ");'
        ))


if __name__ == "__main__":
    unittest.main()
