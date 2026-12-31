from __future__ import annotations

import asyncio
import ast
import sys
import types
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class _Response:
    def __init__(self, payload, status=200):
        self.payload = payload
        self.status = status


class _Logger:
    def warning(self, *_args, **_kwargs):
        return None


class _Storage:
    def __init__(self, *, enabled=True):
        self.data = {
            "notifications": {
                "devices": {
                    "phone": {"enabled": enabled},
                    "tablet": {"enabled": enabled},
                },
                "groups": {},
                "sensor_alerts": {
                    "rules": [{
                        "id": "rule-1",
                        "name": "Door",
                        "severity": "warning",
                        "target": {"groups": [], "devices": ["phone", "tablet"]},
                    }],
                },
            },
        }


class _Request:
    def __init__(self, hass, body):
        self.app = {"hass": hass}
        self.body = body


def _load_view(send, *, blocker=None):
    package_name = "_sensor_alert_delivery_api_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package
    notification_module = types.ModuleType(f"{package_name}.notifications")
    notification_module.async_send_notification = send
    async def discover(_hass, _storage, *, return_summary=False):
        return {"targets": {}} if return_summary else 0
    notification_module.async_discover_devices = discover
    # The real route is covered in test_sensor_alert_test_route.py; this file
    # checks what the view does with an answer.
    notification_module.sensor_alert_test_blocker = blocker or (lambda _storage, _rule: None)

    def route_for(storage, rule, *, timezone=None):
        devices = storage.data["notifications"]["devices"]
        targets = (rule.get("targets") or rule.get("target") or {}).get("devices", [])
        return {
            "target_ids": sorted(d for d in targets if devices.get(d, {}).get("enabled") is True),
            "opted_out": [], "ignore_absence": False, "severity": rule.get("severity") or "warning", "would_fire_now": True,
        }

    notification_module.sensor_alert_test_route = route_for
    sys.modules[f"{package_name}.notifications"] = notification_module

    tree = ast.parse((ROOT / "api.py").read_text(encoding="utf-8"))
    view_node = next(
        node for node in tree.body
        if isinstance(node, ast.ClassDef) and node.name == "AlarmSensorAlertsTestView"
    )
    module = ast.Module(body=[view_node], type_ignores=[])
    ast.fix_missing_locations(module)

    async def request_json(request):
        return request.body

    namespace = {
        "__name__": f"{package_name}.api",
        "__package__": package_name,
        "asyncio": asyncio,
        "HomeAssistantView": object,
        "HomeAssistant": object,
        "_LOGGER": _Logger(),
        "_require_admin_session": lambda _request: None,
        "_get_storage": lambda hass: hass.storage,
        "_request_json_object": request_json,
        "_normalize_simple_sensor_alert_rule": lambda rule, *_args, **_kwargs: rule,
        "_normalize_sensor_alert_target": lambda target: {
            "groups": list((target or {}).get("groups", [])),
            "devices": list((target or {}).get("devices", [])),
        },
        "_normalize_sensor_alert_severity_value": lambda value: value or "warning",
        "sensor_alert_rule_expired": lambda rule: rule.get("_test_expired", False),
        "notification_target_is_enabled": lambda target: isinstance(target, dict) and target.get("enabled") is True,
        "_error": lambda message, status: _Response({"error": message}, status),
        "_no_cache_json": lambda payload, status=200: _Response(payload, status),
    }
    exec(compile(module, str(ROOT / "api.py"), "exec"), namespace)
    return namespace["AlarmSensorAlertsTestView"]()


class SensorAlertTestDeliveryTests(unittest.IsolatedAsyncioTestCase):
    async def test_expired_panel_rule_cannot_send_a_test(self):
        async def send(*args, **kwargs):
            self.fail('expired rule reached transport')
        request = self._request()
        request.app['hass'].storage.data['notifications']['sensor_alerts']['rules'][0]['_test_expired'] = True
        response = await _load_view(send).post(request)
        self.assertEqual(400, response.status)
        self.assertEqual('sensor_alert_expired', response.payload['error'])

    def _request(self, *, enabled=True):
        hass = types.SimpleNamespace(storage=_Storage(enabled=enabled))
        return _Request(hass, {"id": "rule-1"})

    async def test_success_returns_safe_delivery_counts(self):
        async def send(_hass, _storage, _event, _ctx, *, target_device_id, delivery_reports, _include_mirrors, _dispatch_guard, _ignore_absence):
            self.assertTrue(_dispatch_guard())
            self.assertFalse(_include_mirrors)
            delivery_reports[target_device_id] = {"accepted": True, "history_id": "private-history-id"}
            return {target_device_id}

        response = await _load_view(send).post(self._request())
        self.assertEqual(response.status, 200)
        self.assertTrue(response.payload["ok"])
        self.assertEqual(response.payload["accepted_count"], 2)
        self.assertEqual(response.payload["failed_count"], 0)
        self.assertEqual(
            response.payload["results"],
            [
                {"target_id": "phone", "accepted": True, "outcome": "accepted", "failure_code": None},
                {"target_id": "tablet", "accepted": True, "outcome": "accepted", "failure_code": None},
            ],
        )
        self.assertNotIn("history_id", str(response.payload["results"]))

    async def test_targets_start_independently(self):
        both_started = asyncio.Event()
        started: set[str] = set()

        async def send(_hass, _storage, _event, _ctx, *, target_device_id, delivery_reports, _include_mirrors, _dispatch_guard, _ignore_absence):
            started.add(target_device_id)
            if len(started) == 2:
                both_started.set()
            await asyncio.wait_for(both_started.wait(), timeout=0.25)
            delivery_reports[target_device_id] = {"accepted": True}
            return {target_device_id}

        response = await _load_view(send).post(self._request())
        self.assertEqual(response.status, 200)
        self.assertTrue(response.payload["ok"])
        self.assertEqual(started, {"phone", "tablet"})

    async def test_partial_failure_returns_safe_per_target_codes(self):
        async def send(_hass, _storage, _event, _ctx, *, target_device_id, delivery_reports, _include_mirrors, _dispatch_guard, _ignore_absence):
            delivery_reports[target_device_id] = {"accepted": target_device_id == "phone", "error_type": "SecretException"}
            return {target_device_id}

        response = await _load_view(send).post(self._request())
        self.assertEqual(response.status, 200)
        self.assertFalse(response.payload["ok"])
        self.assertTrue(response.payload["partial"])
        self.assertEqual(response.payload["accepted_count"], 1)
        self.assertEqual(response.payload["failed_count"], 1)
        self.assertEqual(
            response.payload["results"][1]["failure_code"],
            "notification_transport_rejected",
        )
        self.assertNotIn("SecretException", str(response.payload))

    async def test_all_failed_returns_actionable_502_without_exception_details(self):
        async def send(_hass, _storage, _event, _ctx, *, target_device_id, delivery_reports, _include_mirrors, _dispatch_guard, _ignore_absence):
            if target_device_id == "phone":
                raise RuntimeError("private transport detail")
            delivery_reports[target_device_id] = {"accepted": False, "error_type": "PrivateFailure"}
            return {target_device_id}

        response = await _load_view(send).post(self._request())
        self.assertEqual(response.status, 502)
        self.assertEqual(response.payload["error"], "notification_delivery_failed")
        self.assertEqual(
            response.payload["primary_failure_code"],
            "notification_delivery_error",
        )
        self.assertEqual(response.payload["accepted_count"], 0)
        self.assertEqual(response.payload["failed_count"], 2)
        self.assertEqual(
            [row["failure_code"] for row in response.payload["results"]],
            ["notification_delivery_error", "notification_transport_rejected"],
        )
        self.assertNotIn("private transport detail", str(response.payload))
        self.assertNotIn("PrivateFailure", str(response.payload))

    async def test_started_transport_timeout_is_unknown_not_false_rejection(self):
        async def send(_hass, _storage, _event, _ctx, *, target_device_id, delivery_reports, _include_mirrors, _dispatch_guard, _ignore_absence):
            delivery_reports[target_device_id] = {
                "accepted": False,
                "outcome": "unknown",
                "error_code": "notification_transport_outcome_unknown",
            }
            raise TimeoutError("private provider timeout")

        response = await _load_view(send).post(self._request())
        self.assertEqual(response.status, 200)
        self.assertFalse(response.payload["ok"])
        self.assertTrue(response.payload["uncertain"])
        self.assertEqual(response.payload["uncertain_count"], 2)
        self.assertEqual(response.payload["failed_count"], 0)
        self.assertEqual(
            [row["outcome"] for row in response.payload["results"]],
            ["unknown", "unknown"],
        )
        self.assertNotIn("private provider timeout", str(response.payload))

    async def test_blocked_rule_says_so_and_sends_nothing(self):
        async def send(*_args, **_kwargs):
            self.fail("a rule that cannot deliver reached transport")

        view = _load_view(send, blocker=lambda _storage, _rule: "sensor_alert_rule_disabled")
        response = await view.post(self._request())
        self.assertEqual(409, response.status)
        self.assertFalse(response.payload["ok"])
        self.assertFalse(response.payload["sent"])
        self.assertEqual("sensor_alert_rule_disabled", response.payload["error"])
        self.assertEqual(0, response.payload["accepted_count"])

    async def test_test_is_labelled_and_keeps_rule_severity(self):
        contexts = []

        async def send(_hass, _storage, _event, ctx, *, target_device_id, delivery_reports,
                       _include_mirrors, _dispatch_guard, _ignore_absence):
            contexts.append(ctx)
            self.assertFalse(_include_mirrors)
            delivery_reports[target_device_id] = {"accepted": True}
            return {target_device_id}

        request = self._request()
        request.app["hass"].storage.data["notifications"]["sensor_alerts"]["rules"][0]["severity"] = "critical"
        response = await _load_view(send).post(request)
        self.assertEqual(200, response.status)
        self.assertTrue(contexts)
        for ctx in contexts:
            self.assertIs(True, ctx["test"])
            self.assertEqual("test", ctx["sensor_alert_copy"])
            self.assertEqual("critical", ctx["severity"])
            self.assertEqual("Door", ctx["rule_name"])

    async def test_no_enabled_targets_remains_a_validation_error(self):
        async def send(*_args, **_kwargs):
            raise AssertionError("delivery must not run")

        response = await _load_view(send).post(self._request(enabled=False))
        self.assertEqual(response.status, 400)
        self.assertEqual(response.payload["error"], "no_enabled_notification_targets")


if __name__ == "__main__":
    unittest.main()
