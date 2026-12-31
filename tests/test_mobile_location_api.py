from __future__ import annotations

import asyncio
import importlib.util
import inspect
import json
import sys
import types
import unittest
import voluptuous as vol
from unittest.mock import AsyncMock, patch
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


class _MigrationError(ValueError):
    def __init__(self, code):
        super().__init__(code)
        self.code = code


def _load_mobile_api():
    package_name = "_home_alarm_mobile_api_test"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    registered = []
    websocket_api = types.ModuleType("homeassistant.components.websocket_api")

    def websocket_command(schema):
        def decorate(function):
            function.command_schema = schema
            return function

        return decorate

    websocket_api.websocket_command = websocket_command
    websocket_api.async_response = lambda function: function
    websocket_api.async_register_command = lambda _hass, command: registered.append(
        command
    )
    http = types.ModuleType("homeassistant.components.http")
    http.HomeAssistantView = type("HomeAssistantView", (), {})
    homeassistant = types.ModuleType("homeassistant")
    components = types.ModuleType("homeassistant.components")
    components.websocket_api = websocket_api
    components.http = http
    homeassistant.components = components
    sys.modules["homeassistant"] = homeassistant
    sys.modules["homeassistant.components"] = components
    sys.modules["homeassistant.components.websocket_api"] = websocket_api
    sys.modules["homeassistant.components.http"] = http

    modules = {
        "const": {"DOMAIN": "home_alarm", "PASSWORD_MIN_LENGTH": 8},
        "mobile_device_manager": {
            "MobileDeviceError": type("MobileDeviceError", (ValueError,), {}),
        },
        "mobile_feeds": {
            "mobile_activity_feed": lambda *_args, **_kwargs: {},
            "mobile_notification_feed": lambda *_args, **_kwargs: {},
        },
        "mobile_migration": {
            "MobileMigrationCoordinator": type("MobileMigrationCoordinator", (), {}),
            "MobileMigrationError": _MigrationError,
        },
        "mobile_protocol": {
            "MobileProtocolError": type("MobileProtocolError", (ValueError,), {}),
            "PROTOCOL_VERSION": 1,
        },
        "mobile_receipts": {
            "RECEIPT_STAGES": {"received"},
            "async_record_mobile_notification_receipt": lambda *_args, **_kwargs: None,
            "mobile_notification_delivery_status": lambda *_args, **_kwargs: {
                "status": "unverified"
            },
        },
        "mobile_secure_actions": {
            "MobileSecureActionError": type(
                "MobileSecureActionError", (ValueError,), {}
            ),
        },
    }
    for name, attributes in modules.items():
        module = types.ModuleType(f"{package_name}.{name}")
        for key, value in attributes.items():
            setattr(module, key, value)
        sys.modules[module.__name__] = module

    spec = importlib.util.spec_from_file_location(
        f"{package_name}.mobile_api", ROOT / "mobile_api.py"
    )
    module = importlib.util.module_from_spec(spec)
    sys.modules[spec.name] = module
    spec.loader.exec_module(module)
    return module, registered


mobile_api, registered_commands = _load_mobile_api()


class _Manager:
    def __init__(self):
        self.calls = []

    async def async_location_request_result(self, message, user_id):
        self.calls.append((dict(message), user_id))
        return {"request_id": message["request_id"], "result": message["result"]}


class _Connection:
    def __init__(self, *, is_admin=False):
        self.user = types.SimpleNamespace(id="ha-user-1", is_admin=is_admin)
        self.results = []
        self.errors = []

    def send_result(self, message_id, result=None):
        self.results.append((message_id, result))

    def send_error(self, message_id, code, message):
        self.errors.append((message_id, code, message))


class _ProfileAuth:
    def require_connection(self, connection, *, profile_id, registration=False):
        if profile_id != "profile-1" or connection.user.id != "ha-user-1":
            raise ValueError("profile_login_required")
        return types.SimpleNamespace(user_id="alice", scope="personal")


class _Migration:
    def __init__(self):
        self.calls = []

    def overview(self, profile_id, user_id):
        self.calls.append(("overview", profile_id, user_id))
        return {"schema_version": 1, "safety": {"explicit_confirmation_required": True}}

    async def confirm_notification(self, profile_id, user_id, operation_id):
        self.calls.append(("confirm_notification", profile_id, user_id, operation_id))
        return {"schema_version": 1, "status": "applied"}


class MobileLocationApiTests(unittest.IsolatedAsyncioTestCase):
    def test_location_activation_challenge_passes_actual_websocket_schema(self):
        schema = vol.Schema(mobile_api.websocket_profile_challenge.command_schema)
        message = {
            "type": "home_alarm/mobile/profile_challenge",
            "schema_version": 1, "profile_id": "profile-1",
            "installation_id": "installation-1",
            "operation": "location_activation", "user_id": "alice",
        }
        self.assertEqual("location_activation", schema(message)["operation"])
        for operation in ("login", "linked_login", "renew", "shared_terminal", "setup"):
            self.assertEqual(operation, schema({**message, "operation": operation})["operation"])
        with self.assertRaises(vol.Invalid):
            schema({**message, "operation": "arbitrary_authority"})

    async def test_camera_close_survives_expired_profile_but_rejects_other_socket(self):
        owner = _Connection()
        owner.subscriptions = {7: lambda: None}
        other = _Connection()
        other.subscriptions = {}
        session = {"camera_id": "camera-1", "profile_id": "profile-1",
                   "ha_user_id": "ha-user-1", "connection": owner,
                   "subscription_key": 7}
        sessions = {"session-1": session}
        closed = []
        media = types.SimpleNamespace(sessions=sessions,
            close=lambda session_id, **_kwargs: (closed.append(session_id), sessions.pop(session_id)))
        camera_module = types.ModuleType(f"{mobile_api.__package__}.mobile_camera")
        camera_module._context = lambda *_args: (_ for _ in ()).throw(ValueError("expired"))
        camera_module._allowed = lambda *_args: None
        media_module = types.ModuleType(f"{mobile_api.__package__}.mobile_camera_media")
        media_module.service_for = lambda _hass: media
        message = {"id": 1, "schema_version": 1, "profile_id": "profile-1",
                   "operation": "close", "session_id": "session-1"}
        hass = types.SimpleNamespace(data={})
        with patch.dict(sys.modules, {camera_module.__name__: camera_module,
                                      media_module.__name__: media_module}):
            await mobile_api.websocket_mobile_camera_media(hass, other, message)
            self.assertEqual([], closed)
            self.assertEqual(1, len(other.errors))
            await mobile_api.websocket_mobile_camera_media(hass, owner, message)
        self.assertEqual(["session-1"], closed)
        self.assertNotIn(7, owner.subscriptions)

    async def test_phone_departure_test_is_limited_to_the_rule_owner(self):
        class PhoneDepartureError(Exception):
            def __init__(self, code):
                super().__init__(code)
                self.code = code

        smart_arm = types.SimpleNamespace(
            async_test_location_profile=AsyncMock(return_value={"ok": True}),
            async_simulate_location_departure=AsyncMock(return_value={"ok": True}))
        elevated = {"value": None}
        service = types.SimpleNamespace(
            _device=lambda profile_id, ha_user_id: {"device_id": "phone-1"},
            _rule=lambda rule_id: {"id": rule_id, "owner_device_id":
                                   "phone-1" if rule_id == "mine" else "phone-2"},
            elevation=lambda *_args: elevated["value"],
            _smart_arm=lambda: smart_arm)
        module = types.ModuleType(f"{mobile_api.__package__}.phone_departure_mobile")
        module.service_for = lambda _manager: service
        module.PhoneDepartureError = PhoneDepartureError
        auth_module = types.ModuleType(f"{mobile_api.__package__}.profile_auth")
        auth_module.ProfileAuthError = type("ProfileAuthError", (Exception,), {})
        hass = types.SimpleNamespace(data={"home_alarm": {
            "mobile_protocol_manager": _Manager(), "profile_auth": _ProfileAuth()}})

        async def run(rule_id):
            connection = _Connection()
            await mobile_api.websocket_phone_departure_test(hass, connection, {
                "id": 1, "schema_version": 1, "profile_id": "profile-1",
                "rule_id": rule_id, "kind": "readiness"})
            return connection

        with patch.dict(sys.modules, {module.__name__: module, auth_module.__name__: auth_module}):
            denied = await run("theirs")
            self.assertEqual(1, len(denied.errors))
            smart_arm.async_test_location_profile.assert_not_awaited()
            self.assertFalse((await run("mine")).errors)
            elevated["value"] = {"grant": "admin"}
            self.assertFalse((await run("theirs")).errors)
        self.assertEqual(2, smart_arm.async_test_location_profile.await_count)

    async def test_coordinate_free_result_reaches_authenticated_manager(self):
        manager = _Manager()
        hass = types.SimpleNamespace(
            data={"home_alarm": {
                "mobile_protocol_manager": manager,
                "profile_auth": _ProfileAuth(),
            }}
        )
        connection = _Connection()
        message = {
            "id": 7,
            "type": "home_alarm/mobile/location_request_result",
            "schema_version": 1,
            "profile_id": "profile-1",
            "request_id": "request-1",
            "result": "completed",
            "upload_time": "2026-08-20T12:00:01+00:00",
            "sample_time": "2026-08-20T12:00:00+00:00",
            "accuracy": 9,
            "source": "live_requested",
        }
        await mobile_api.websocket_mobile_location_request_result(
            hass, connection, message
        )
        self.assertEqual("ha-user-1", manager.calls[0][1])
        self.assertEqual((7, {"request_id": "request-1", "result": "completed"}), connection.results[0])
        self.assertFalse(connection.errors)

    async def test_registration_includes_location_result_command_once(self):
        registered_commands.clear()
        registered_views = []
        hass = types.SimpleNamespace(
            data={},
            http=types.SimpleNamespace(register_view=registered_views.append),
        )
        # Other isolated API suites replace HA's HTTP stub after import. Keep
        # the lazy camera-view import scoped to the same fixture as this test.
        http = types.ModuleType("homeassistant.components.http")
        http.HomeAssistantView = type("HomeAssistantView", (), {})
        with patch.dict(sys.modules, {"homeassistant.components.http": http}):
            await mobile_api.async_register_mobile_api(hass)
            await mobile_api.async_register_mobile_api(hass)
        names = [command.__name__ for command in registered_commands]
        self.assertEqual(1, names.count("websocket_mobile_location_request_result"))
        self.assertEqual(1, names.count("websocket_mobile_migration_overview"))
        self.assertEqual(1, names.count("websocket_mobile_migration_notification_preview"))
        self.assertEqual(1, names.count("websocket_mobile_migration_notification_confirm"))
        self.assertEqual(1, names.count("websocket_mobile_migration_tracker_preview"))
        self.assertEqual(1, names.count("websocket_mobile_migration_tracker_confirm"))
        self.assertEqual(
            [
                mobile_api.MobileWidgetStatusView,
                mobile_api.MobileNotificationSyncView,
                mobile_api.MobileNotificationChallengeView,
                mobile_api.MobileNotificationCatchupView,
                mobile_api.MobileBackgroundDepartureView,
                mobile_api.MobileNotificationActionChallengeView,
                mobile_api.MobileNotificationActionView,
                mobile_api.MobileWidgetChallengeView,
                mobile_api.MobileWidgetActionView,
                mobile_api.MobileDirectCommandView,
                mobile_api.MobileDirectCommandReceiptView,
            ],
            registered_views[:11],
        )
        self.assertEqual(12, len(registered_views))
        self.assertEqual("MobileCameraMediaView", registered_views[11].__name__)

    async def test_widget_is_told_to_wait_while_the_integration_restarts(self):
        request = types.SimpleNamespace(app={"hass": types.SimpleNamespace(data={})})
        for view in (
            mobile_api.MobileWidgetStatusView,
            mobile_api.MobileWidgetChallengeView,
            mobile_api.MobileWidgetActionView,
        ):
            with self.subTest(view.__name__):
                # The stand-in for this error has no code of its own.
                gone = mobile_api.MobileProtocolError("mobile_runtime_unavailable")
                gone.code = "mobile_runtime_unavailable"
                with patch.object(mobile_api, "_manager", side_effect=gone), patch.object(mobile_api, "_widget_json", lambda body, status=200: types.SimpleNamespace(body=body, status=status)):
                    answer = await view().post(request)
                self.assertEqual(503, answer.status)
                self.assertEqual("mobile_runtime_unavailable", answer.body["code"])

    def test_direct_submit_returns_after_durable_admission(self):
        source = inspect.getsource(mobile_api.MobileDirectCommandView.post)
        self.assertIn("payload, wait_for_outcome=False", source)


class MobileNotificationSyncTests(unittest.IsolatedAsyncioTestCase):
    async def invoke(self, payload, *, length=300, authorized=True):
        calls = []
        def require_session(token, **context):
            calls.append(('authority', token, context))
            if not authorized:
                raise ValueError('invalid_session')
            return types.SimpleNamespace(profile_id='profile-1', device_id='device-1', scope='personal')
        async def initialize():
            calls.append(('initialize',))
        def pull(profile, device, acknowledgments, **options):
            calls.append(('pull', profile, device, acknowledgments, options))
            return {'deliveries': []}
        bridge = types.SimpleNamespace(initialize=initialize, pull=pull)
        name = '_home_alarm_mobile_api_test.mobile_delivery_bridge'
        module = types.ModuleType(name)
        module.service_for = lambda manager: bridge
        hass = types.SimpleNamespace(data={'home_alarm': {
            'profile_auth': types.SimpleNamespace(require_session=require_session),
            'mobile_protocol_manager': object()}})
        class Request(dict):
            content_length = length
            app = {'hass': hass}
            async def json(self):
                return payload
        with patch.dict(sys.modules, {name: module}):
            response = await mobile_api.MobileNotificationSyncView().post(
                Request(hass_user=types.SimpleNamespace(id='ha-user-1')))
        return response, calls

    def payload(self, **extra):
        return {'schema_version': 1, 'profile_id': 'profile-1', 'installation_id': 'installation-1',
                'session_token': 'test-only-session-' * 3, 'acknowledgments': [], **extra}

    async def test_sync_binds_both_sessions_and_ack_only_is_forwarded(self):
        response, calls = await self.invoke(self.payload(acknowledgments_only=True))
        self.assertEqual(200, response.status)
        self.assertEqual('ha-user-1', calls[0][2]['ha_user_id'])
        self.assertEqual(('pull', 'profile-1', 'device-1', [],
                          {'acknowledgments_only': True, 'notification_only': False}), calls[-1])
        self.assertIn('no-store', response.headers['Cache-Control'])

    async def test_denied_session_cannot_touch_outbox(self):
        response, calls = await self.invoke(self.payload(), authorized=False)
        self.assertEqual(403, response.status)
        self.assertEqual(['authority'], [row[0] for row in calls])

    async def test_unauthenticated_widget_body_is_capped_without_content_length(self):
        def request(body):
            stream = types.SimpleNamespace()

            parts = [body[start:start + 700] for start in range(0, len(body), 700)]

            async def read(limit):
                # Like a real connection: one packet at a time, then nothing.
                part = parts.pop(0) if parts else b""
                if len(part) > limit:
                    parts.insert(0, part[limit:])
                return part[:limit]

            stream.read = read
            return types.SimpleNamespace(content_length=None, content=stream)

        chunked = b'{"schema_version": 1, "pad": "' + b'x' * 9000 + b'"}'
        with self.assertRaisesRegex(Exception, 'widget_request_too_large'):
            await mobile_api._widget_request_payload(request(chunked))
        payload = await mobile_api._widget_request_payload(
            request(b'{"schema_version": 1, "id": "w"}'))
        self.assertEqual('w', payload['id'])
        # A signed command is larger than one packet.
        payload = await mobile_api._widget_request_payload(
            request(b'{"schema_version": 1, "pad": "' + b'x' * 2000 + b'", "id": "w"}'))
        self.assertEqual('w', payload['id'])

    async def test_invalid_and_oversized_requests_fail_before_authority(self):
        for payload, length in ((self.payload(), 32769), (self.payload(), None),
                (self.payload(acknowledgments_only='true'), 300),
                (self.payload(acknowledgments=[{}] * 9), 300),
                (self.payload(unexpected='field'), 300)):
            response, calls = await self.invoke(payload, length=length)
            self.assertEqual(400, response.status)
            self.assertEqual([], calls)


class MobileNotificationActionViewTests(unittest.IsolatedAsyncioTestCase):
    """The keypad pop-up and PIN replies: device proof first, PIN actions only."""

    async def invoke(self, payload, *, proven=True, requires_pin=True, length=600):
        calls = []

        def require_notification_action(refresh_token, **proof):
            calls.append(("proof", refresh_token, proof["user_id"], proof["ha_user_id"]))
            if not proven:
                raise ValueError("profile_session_invalid")

        class Manager:
            def prepare_notification_action(self, message, ha_user_id):
                calls.append(("prepare", message["action_id"], ha_user_id))
                return {"requires_pin": requires_pin, "label": "Disarm"}

            async def async_notification_action(self, message, ha_user_id):
                calls.append(("action", message["reply_text"], message["delivery_id"]))
                return {"id": message["request_id"], "status": "completed"}

        hass = types.SimpleNamespace(data={"home_alarm": {
            "profile_auth": types.SimpleNamespace(require_notification_action=require_notification_action),
            "mobile_protocol_manager": Manager()}})

        class Request(dict):
            content_length = length
            app = {"hass": hass}

            async def json(self):
                return payload

        response = await mobile_api.MobileNotificationActionView().post(
            Request(hass_user=types.SimpleNamespace(id="ha-user-1")))
        return response, calls

    def payload(self, **extra):
        return {"schema_version": 1, "profile_id": "profile-1", "installation_id": "installation-1",
                "user_id": "alice", "refresh_token": "r" * 40,
                "authorization": {"challenge_id": "nonce", "signature": "sig"},
                "request_id": "request-1", "idempotency_key": "idem-1",
                "action_id": "RUBISE_ADP_1", "delivery_id": "delivery-1", "pin": "0012", **extra}

    async def test_proven_phone_runs_the_pin_action(self):
        response, calls = await self.invoke(self.payload())
        self.assertEqual(200, response.status)
        self.assertEqual(("proof", "r" * 40, "alice", "ha-user-1"), calls[0])
        self.assertEqual(("action", "0012", "delivery-1"), calls[-1])

    async def test_alarm_panel_sends_no_session(self):
        payload = self.payload(user_id="")
        del payload["refresh_token"]
        response, calls = await self.invoke(payload)
        self.assertEqual(200, response.status)
        self.assertEqual(("proof", None, "", "ha-user-1"), calls[0])

    async def test_unproven_device_never_reaches_the_alarm(self):
        response, calls = await self.invoke(self.payload(), proven=False)
        self.assertEqual(403, response.status)
        self.assertEqual(["proof"], [row[0] for row in calls])

    async def test_a_phone_hanging_up_never_leaves_the_action_half_done(self):
        started, release, finished = asyncio.Event(), asyncio.Event(), []

        class Manager:
            def prepare_notification_action(self, message, ha_user_id):
                return {"requires_pin": True}

            async def async_notification_action(self, message, ha_user_id):
                started.set()
                await release.wait()  # a slow wrong-PIN record
                finished.append(message["reply_text"])
                return {"status": "rejected", "reason": "invalid_code"}

        hass = types.SimpleNamespace(data={"home_alarm": {
            "profile_auth": types.SimpleNamespace(require_notification_action=lambda *a, **k: None),
            "mobile_protocol_manager": Manager()}})
        payload = self.payload()

        class Request(dict):
            content_length = 600
            app = {"hass": hass}

            async def json(self):
                return payload

        handler = asyncio.ensure_future(mobile_api.MobileNotificationActionView().post(
            Request(hass_user=types.SimpleNamespace(id="ha-user-1"))))
        await started.wait()
        handler.cancel()  # what HA does when the phone times out
        with self.assertRaises(asyncio.CancelledError):
            await handler
        release.set()
        for _ in range(5):
            await asyncio.sleep(0)
        self.assertEqual(["0012"], finished)
        self.assertFalse(mobile_api._PIN_ACTION_TASKS)

    async def test_unlock_buttons_cannot_be_sent_with_a_pin(self):
        response, calls = await self.invoke(self.payload(), requires_pin=False)
        self.assertEqual(403, response.status)
        self.assertNotIn("action", [row[0] for row in calls])

    async def test_malformed_requests_fail_before_any_proof(self):
        for payload, length in ((self.payload(pin="12a4"), 600), (self.payload(pin="123"), 600),
                                (self.payload(), 5000), (self.payload(), None),
                                (self.payload(extra="x"), 600)):
            response, calls = await self.invoke(payload, length=length)
            self.assertEqual(400, response.status)
            self.assertEqual([], calls)


class MobileMigrationApiTests(unittest.IsolatedAsyncioTestCase):
    async def test_overview_requires_admin_before_coordinator_access(self):
        coordinator = _Migration()
        hass = types.SimpleNamespace(
            data={
                "home_alarm": {
                    "mobile_migration_coordinator": coordinator,
                    "profile_auth": _ProfileAuth(),
                }
            }
        )
        connection = _Connection(is_admin=False)
        await mobile_api.websocket_mobile_migration_overview(
            hass,
            connection,
            {
                "id": 10,
                "schema_version": 1,
                "profile_id": "profile-1",
            },
        )
        self.assertEqual([], coordinator.calls)
        self.assertEqual("admin_required", connection.errors[0][1])

        connection = _Connection(is_admin=True)
        await mobile_api.websocket_mobile_migration_overview(
            hass,
            connection,
            {
                "id": 11,
                "schema_version": 1,
                "profile_id": "profile-1",
            },
        )
        self.assertEqual(
            [("overview", "profile-1", "ha-user-1")], coordinator.calls
        )
        self.assertEqual(11, connection.results[0][0])

    async def test_confirmation_boolean_is_checked_before_mutation(self):
        coordinator = _Migration()
        hass = types.SimpleNamespace(
            data={
                "home_alarm": {
                    "mobile_migration_coordinator": coordinator,
                    "profile_auth": _ProfileAuth(),
                }
            }
        )
        connection = _Connection(is_admin=True)
        message = {
            "id": 12,
            "schema_version": 1,
            "profile_id": "profile-1",
            "operation_id": "operation-1",
            "confirmed": False,
        }
        await mobile_api.websocket_mobile_migration_notification_confirm(
            hass, connection, message
        )
        self.assertEqual([], coordinator.calls)
        self.assertEqual("explicit_confirmation_required", connection.errors[0][1])

        message["id"] = 13
        message["confirmed"] = True
        await mobile_api.websocket_mobile_migration_notification_confirm(
            hass, connection, message
        )
        self.assertEqual(
            [
                (
                    "confirm_notification",
                    "profile-1",
                    "ha-user-1",
                    "operation-1",
                )
            ],
            coordinator.calls,
        )
        self.assertEqual(13, connection.results[0][0])


if __name__ == "__main__":
    unittest.main()
