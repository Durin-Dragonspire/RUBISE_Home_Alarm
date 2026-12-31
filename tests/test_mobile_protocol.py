from __future__ import annotations

import asyncio
import importlib.util
import base64
import copy
import hashlib
import json
import sys
import types
import unittest
from datetime import datetime, timedelta, timezone
from pathlib import Path
from unittest.mock import Mock, patch

from cryptography.hazmat.primitives import hashes, serialization
from cryptography.hazmat.primitives.asymmetric import ec

from private_files import private


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")


def _load_modules():
    package_name = f"_home_alarm_mobile_protocol_test_{__name__.replace('.', '_')}"
    package = types.ModuleType(package_name)
    package.__path__ = [str(ROOT)]
    sys.modules[package_name] = package

    homeassistant = sys.modules.setdefault(
        "homeassistant", types.ModuleType("homeassistant")
    )
    if not hasattr(homeassistant, "__path__"):
        homeassistant.__path__ = []
    core = sys.modules.setdefault(
        "homeassistant.core", types.ModuleType("homeassistant.core")
    )

    def callback(function):
        function._hass_callback = True
        return function

    core.callback = callback

    const = types.ModuleType(f"{package_name}.const")
    const.DOMAIN = "home_alarm"
    const.STATE_DISARMED = "disarmed"
    const.CREDENTIAL_ACTIONS = (
        "arm_home",
        "arm_away",
        "arm_night",
        "arm_vacation",
        "arm_custom_bypass",
        "disarm",
    )
    const.user_can = lambda user, action: bool(
        user
        and user.get("enabled", True)
        and action in {"arm", "disarm"}
        and user.get("role") in {"admin", "user"}
    )
    sys.modules[const.__name__] = const

    loaded = []
    for name in ("mobile_device_manager", "mobile_protocol", "mobile_reliable_commands"):
        spec = importlib.util.spec_from_file_location(
            f"{package_name}.{name}", ROOT / f"{name}.py"
        )
        module = importlib.util.module_from_spec(spec)
        sys.modules[spec.name] = module
        spec.loader.exec_module(module)
        loaded.append(module)
    return loaded


device_module, protocol_module, reliable_module = _load_modules()


class _Bus:
    def async_listen(self, _event, _handler):
        return lambda: None


class _Hass:
    def __init__(self, alarm):
        self.bus = _Bus()
        self.data = {"home_alarm": {"alarm_entity": alarm}}
        self.services = types.SimpleNamespace(async_call=self._async_call)
        self.service_calls = []

    async def _async_call(self, domain, service, payload, *, blocking):
        self.service_calls.append((domain, service, payload, blocking))


class _Storage:
    def __init__(self):
        self.data = {
            "users": [
                {"id": "alice", "name": "Alice", "role": "user", "enabled": True}
            ],
            "modes": {
                "armed_home": {"enabled": True, "label": "Home"},
                "armed_away": {"enabled": True, "label": "Away"},
            },
            "notifications": {
                "actionable": {
                    "sos": {
                        "show_acknowledge": True,
                        "show_clear": True,
                        "acknowledge_policy": "no_pin",
                        "clear_policy": "admin_pin",
                        "trusted_clear_devices": [],
                    }
                }
            },
        }
        self.sos_runtime = {
            "sos_active": False,
            "sos_incident_id": None,
            "sos_incident_state": None,
            "sos_profile": None,
            "sos_behavior": None,
            "sos_triggered_at": None,
            "sos_trigger_source": None,
            "sos_acknowledged_at": None,
        }
        self.sos_config = {
            "require_admin_to_clear": True,
            "incident_policy": {
                "acknowledge_requires_pin": False,
                "require_admin_pin_to_clear": True,
            },
        }
        self.save_count = 0
        self.panel_sync = {
            "revision": 0,
            "domain_revisions": {"notifications": 0},
        }

    def get_credential_identity_registry(self):
        return {}

    def get_panel_sync_state(self):
        return {
            "revision": self.panel_sync["revision"],
            "domain_revisions": dict(self.panel_sync["domain_revisions"]),
        }

    async def save(self, **_kwargs):
        self.save_count += 1

    def evaluate_user_access_window(self, user):
        return {"allowed": bool(user and user.get("enabled", True))}

    def get_lockout_state(self):
        return {"locked": False, "retry_after": 0}

    def get_sos_runtime(self):
        return self.sos_runtime

    def get_sos_config(self):
        return self.sos_config

    def ensure_notification_actionable_schema(self, notifications):
        return notifications.get("actionable", {})


class _CommandStore:
    def __init__(self, value=None, *, key="legacy", shared=None):
        self.key = key
        self.shared = shared or {
            "values": {key: copy.deepcopy(value)},
            "save_count": 0,
            "failure": None,
        }

    def clone_for(self, key):
        return _CommandStore(key=key, shared=self.shared)

    @property
    def value(self):
        return copy.deepcopy(self.shared["values"].get(self.key))

    @value.setter
    def value(self, value):
        self.shared["values"][self.key] = copy.deepcopy(value)

    @property
    def save_count(self):
        return self.shared["save_count"]

    @property
    def failure(self):
        return self.shared["failure"]

    @failure.setter
    def failure(self, value):
        self.shared["failure"] = value

    async def async_load(self):
        return self.value

    async def async_save(self, value):
        if self.failure is not None:
            raise self.failure
        self.shared["save_count"] += 1
        self.value = copy.deepcopy(value)

    async def async_remove(self):
        if self.failure is not None:
            raise self.failure
        self.shared["values"].pop(self.key, None)


class _Alarm:
    alarm_state = "disarmed"
    mobile_executor_contract = "bounded_transition_serializer_v6"
    mobile_transition_lock_timeout_seconds = 5.0
    _mode = None
    _deadline = None
    _alarm_incident_id = None
    _changed_by = None
    _trigger_initial_sensor_data = None
    _trigger_started_at = None

    def __init__(self, user):
        self.user = user
        self.executions = []
        self.sos_controls = []
        self.last_transition_lock_timeout = None

    async def _resolve_service_action_auth(self, action, pin, source_context=None):
        if pin != "123456":
            return None, None, "invalid_code"
        return self.user, "mobile_app_pin", None

    async def _authenticate_code(self, pin, action):
        return self.user if pin == "123456" else None

    async def async_execute_authenticated_action(
        self, action, user, auth_method, source_context=None, execution_guard=None,
        transition_lock_timeout=None, execution_started_callback=None,
    ):
        self.last_transition_lock_timeout = transition_lock_timeout
        if execution_guard and execution_guard():
            return False
        if execution_started_callback is not None:
            await execution_started_callback()
        self.executions.append((action, user["id"], auth_method, source_context))
        return True

    async def _handle_card_sos_incident_command(
        self,
        action,
        pin,
        *,
        source_context,
        request_id,
        timestamp,
        authenticated_user=None,
        execution_guard=None,
    ):
        if execution_guard and (reason := execution_guard()):
            return {"accepted": False, "reason": reason}
        self.sos_controls.append(
            (action, pin, source_context, request_id, timestamp)
        )
        if pin != "123456" and not (
            action == "sos_acknowledge" and pin is None
        ):
            return {"accepted": False, "reason": "invalid_code"}
        if action == "sos_acknowledge":
            self._storage.sos_runtime["sos_incident_state"] = "acknowledged"
            self._storage.sos_runtime["sos_acknowledged_at"] = timestamp
        else:
            self._storage.sos_runtime["sos_active"] = False
        return {"accepted": True, "reason": None}


class _NotificationManager:
    def __init__(self):
        self.requires_pin = False
        self.calls = []

    def mobile_notification_action_authorization(self, data, ha_user_id):
        if data.get("action") == "RUBISE_UNKNOWN":
            return None
        return {
            "requires_pin": self.requires_pin,
            "label": "Disarm alarm",
        }

    async def async_process_authenticated_mobile_notification_action(
        self, data, ha_user_id
    ):
        self.calls.append((dict(data), ha_user_id))
        # The real manager reports the executed outcome, never "submitted".
        return getattr(self, "action_outcome", {"status": "completed", "reason": None})

    def secure_notification_action_validator(self, _data, _ha_user_id):
        return lambda _grant: None


class _Connection:
    def __init__(self):
        self.user = types.SimpleNamespace(id="ha-user-1")
        self.events = []

    def send_event(self, subscription_id, event):
        self.events.append((subscription_id, event))


class _FailingConnection(_Connection):
    def send_event(self, subscription_id, event):
        raise RuntimeError("connection closed")


class _ReentrantConnection(_Connection):
    def __init__(self, on_first_event):
        super().__init__()
        self._on_first_event = on_first_event

    def send_event(self, subscription_id, event):
        super().send_event(subscription_id, event)
        if len(self.events) == 1:
            self._on_first_event()


async def _wait_for(predicate, *, timeout=2.0):
    deadline = asyncio.get_running_loop().time() + timeout
    while not predicate():
        if asyncio.get_running_loop().time() >= deadline:
            return
        await asyncio.sleep(0.02)


class MobileProtocolTests(unittest.IsolatedAsyncioTestCase):
    async def test_v2_daily_maintenance_handle_is_removed_on_teardown(self):
        service = reliable_module.service_for(self.protocol)
        await service.async_initialize()
        self.assertIsNotNone(service._daily_maintenance_handle)
        await self.protocol.async_teardown()
        self.assertIsNone(service._daily_maintenance_handle)
        self.assertIsNone(service._maintenance_task)

    async def test_v2_post_archive_maintenance_failure_does_not_regress_result(self):
        service = reliable_module.service_for(self.protocol)
        await service.async_initialize()
        now = datetime.now(timezone.utc)
        row = {
            "command_id": "terminal-maintenance-failure",
            "status": "completed", "reason": None,
            "created_at": now.isoformat(), "received_at": now.isoformat(),
            "updated_at": now.isoformat(), "outcome_at": now.isoformat(),
        }
        service._active[row["command_id"]] = row
        with patch.object(
            service,
            "async_maintenance",
            side_effect=protocol_module.MobileProtocolError(
                "command_persistence_unavailable"
            ),
        ):
            await service._archive_terminal(row)
        archived = await service._find_row(
            row["command_id"], created_at=now.isoformat()
        )
        self.assertEqual("completed", archived["status"])
        self.assertNotIn(row["command_id"], service._active)

    async def test_v2_migration_separates_active_and_terminal_records(self):
        now = datetime.now(timezone.utc)
        service = reliable_module.service_for(self.protocol)
        base = {
            "device_id": "device-1", "profile_id": "profile-1",
            "payload_digest": "digest", "receipt_token_hash": "hash",
            "action": "disarm", "reason": None,
            "created_at": now.isoformat(), "received_at": now.isoformat(),
            "updated_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(),
            "outcome_at": now.isoformat(), "alarm_revision": 1,
            "resulting_state": "disarmed", "correlation_id": "correlation",
            "execution_instance": service._execution_instance,
        }
        self.command_store.value = {
            "version": reliable_module.DIRECT_COMMAND_STORE_VERSION,
            "commands": {
                "active": {**base, "command_id": "active", "status": "received"},
                "terminal": {
                    **base, "command_id": "terminal", "status": "completed"
                },
            },
        }
        await service.async_initialize()
        self.assertNotIn("terminal", service._active)
        self.assertEqual(1, service.safe_status()["terminal_records"])
        terminal = await service._find_row("terminal", created_at=now.isoformat())
        self.assertEqual("completed", terminal["status"])

    async def test_v2_retention_is_exactly_168_hours_from_creation(self):
        service = reliable_module.service_for(self.protocol)
        await service.async_initialize()
        now = datetime.now(timezone.utc)
        rows = {}
        for command_id, age in (
            ("expired", timedelta(hours=168, seconds=1)),
            ("retained", timedelta(hours=167, minutes=59, seconds=59)),
        ):
            created = now - age
            row = {
                "command_id": command_id, "status": "completed",
                "created_at": created.isoformat(), "received_at": created.isoformat(),
                "updated_at": now.isoformat(), "outcome_at": now.isoformat(),
            }
            partition = service._partition(row)
            rows.setdefault(partition, {})[command_id] = row
        for partition, partition_rows in rows.items():
            await service._save_payload(
                service._shard_store_key(partition),
                {"version": 2, "partition": partition, "commands": partition_rows},
                "test_fixture",
            )
            service._cache_shard(partition, partition_rows)
            service._set_manifest_shard(partition, partition_rows)
        await service._save_manifest("test_fixture_index")
        with patch.object(reliable_module, "_utcnow", return_value=now):
            await service.async_maintenance(force=True)
        self.assertIsNone(await service._find_row("expired"))
        self.assertIsNotNone(await service._find_row("retained"))

    async def test_v2_corrupt_lazy_shard_fails_closed(self):
        service = reliable_module.service_for(self.protocol)
        await service.async_initialize()
        now = datetime.now(timezone.utc)
        row = {
            "command_id": "corrupt", "status": "completed",
            "created_at": now.isoformat(), "received_at": now.isoformat(),
            "updated_at": now.isoformat(), "outcome_at": now.isoformat(),
        }
        partition = service._partition(row)
        rows = {"corrupt": row}
        await service._save_payload(
            service._shard_store_key(partition),
            {"version": 2, "partition": partition, "commands": rows},
            "test_fixture",
        )
        service._set_manifest_shard(partition, rows)
        store = service._store_for(service._shard_store_key(partition))
        payload = store.value
        payload["commands"]["corrupt"]["status"] = "rejected"
        store.value = payload
        service._shard_cache.clear()
        # The altered receipt is never served, and its file is kept.
        self.assertEqual({}, await service._load_shard(partition))
        self.assertEqual(payload, store.value)
        with self.assertRaisesRegex(Exception, "command_persistence_unavailable"):
            await service.receipt({
                "profile_id": "profile-1", "installation_id": "install-1",
                "server_generation": self.devices.server_generation,
                "security_epoch": self.devices.get_by_profile("profile-1").get("security_epoch", 0),
                "command_id": "corrupt", "receipt_token": "a-receipt-token-0001",
                "created_at": now.isoformat(),
            })

    async def test_v2_archived_terminal_wins_if_active_copy_remains(self):
        service = reliable_module.service_for(self.protocol)
        await service.async_initialize()
        now = datetime.now(timezone.utc)
        archived = {
            "command_id": "dual", "status": "completed", "reason": None,
            "created_at": now.isoformat(), "received_at": now.isoformat(),
            "updated_at": now.isoformat(), "outcome_at": now.isoformat(),
        }
        partition = service._partition(archived)
        rows = {"dual": archived}
        await service._save_payload(
            service._shard_store_key(partition),
            {"version": 2, "partition": partition, "commands": rows},
            "test_fixture",
        )
        service._cache_shard(partition, rows)
        service._set_manifest_shard(partition, rows)
        service._active["dual"] = {**archived, "status": "rejected", "reason": "stale"}
        selected = await service._find_row("dual", created_at=now.isoformat())
        self.assertEqual("completed", selected["status"])
        self.assertIsNone(selected["reason"])

    async def test_v2_shard_cache_is_bounded(self):
        service = reliable_module.service_for(self.protocol)
        await service.async_initialize()
        for index in range(reliable_module.DIRECT_COMMAND_SHARD_CACHE_SIZE + 4):
            partition = f"209901{index + 1:02d}:00"
            await service._save_payload(
                service._shard_store_key(partition),
                {"version": 2, "partition": partition, "commands": {}},
                "test_fixture",
            )
            service._manifest["shards"][partition] = {
                "count": 0, "digest": service._rows_digest({})
            }
            await service._load_shard(partition)
        self.assertLessEqual(
            len(service._shard_cache),
            reliable_module.DIRECT_COMMAND_SHARD_CACHE_SIZE,
        )

    async def test_v2_manifest_counts_default_hard_ceiling_without_loading_shards(self):
        service = reliable_module.service_for(self.protocol)
        await service.async_initialize()
        service._manifest["shards"] = {
            f"20990101:{index:02d}": {
                "count": 1024, "digest": "not-loaded"
            }
            for index in range(16)
        }
        status = service.safe_status()
        self.assertEqual(16384, status["terminal_records"])
        self.assertEqual(16384, status["hard_limit_records"])
        self.assertLessEqual(len(service._shard_cache), 8)

    async def test_v2_migrates_large_supported_journals_without_loss(self):
        now = datetime.now(timezone.utc)
        for size in (0, 2048, 8192, 16384):
            with self.subTest(size=size):
                protocol = protocol_module.MobileProtocolManager(
                    self.hass, self.storage, self.devices
                )
                store = _CommandStore()
                protocol._reliable_command_store = store
                protocol._reliable_command_store_factory = store.clone_for
                service = reliable_module.ReliableCommandService(protocol)
                commands = {
                    f"command-{index}": {
                        "command_id": f"command-{index}",
                        "status": "completed",
                        "created_at": now.isoformat(),
                        "received_at": now.isoformat(),
                        "updated_at": now.isoformat(),
                        "outcome_at": now.isoformat(),
                    }
                    for index in range(size)
                }
                await service._migrate_v1(commands)
                self.assertEqual(size, service.safe_status()["terminal_records"])
                self.assertTrue(service._manifest["committed"])

    async def test_v2_migration_rejects_corrupt_record_without_commit(self):
        service = reliable_module.service_for(self.protocol)
        with self.assertRaisesRegex(Exception, "command_persistence_unavailable"):
            await service._migrate_v1({"broken": "not-a-record"})
        manifest = service._store_for(
            reliable_module.DIRECT_COMMAND_V2_MANIFEST_KEY
        ).value
        self.assertFalse(isinstance(manifest, dict) and manifest.get("committed"))

    async def test_v2_trim_never_removes_active_ownership(self):
        service = reliable_module.service_for(self.protocol)
        await service.async_initialize()
        now = datetime.now(timezone.utc)
        service._active["active"] = {
            "command_id": "active", "status": "received",
            "created_at": now.isoformat(), "received_at": now.isoformat(),
            "updated_at": now.isoformat(),
        }
        for index in range(3):
            created = now - timedelta(minutes=3 - index)
            row = {
                "command_id": f"terminal-{index}", "status": "completed",
                "created_at": created.isoformat(),
                "received_at": created.isoformat(),
                "updated_at": now.isoformat(), "outcome_at": now.isoformat(),
            }
            partition = service._partition(row)
            rows = await service._load_shard(partition)
            rows[row["command_id"]] = row
            await service._save_payload(
                service._shard_store_key(partition),
                {"version": 2, "partition": partition, "commands": rows},
                "test_fixture",
            )
            service._set_manifest_shard(partition, rows)
        await service._save_manifest("test_fixture_index")
        with patch.object(service, "_target_records", return_value=2):
            result = await service.async_trim_to_target(
                actor={"source": "test"}
            )
        self.assertIn("active", service._active)
        self.assertEqual(2, result["removed"])
        self.assertEqual(1, result["terminal_records"])

    def test_v2_warning_levels_change_only_at_declared_thresholds(self):
        warning = reliable_module.ReliableCommandService._warning_level
        self.assertIsNone(warning(8191, 8192, 16384))
        self.assertEqual("100", warning(8192, 8192, 16384))
        self.assertEqual("125", warning(10240, 8192, 16384))
        self.assertEqual("150", warning(12288, 8192, 16384))
        self.assertEqual("175", warning(14336, 8192, 16384))
        self.assertEqual("hard", warning(16384, 8192, 16384))

    async def test_widget_projection_carries_delay_end_and_open_sensor_count(self):
        record = next(iter(self.devices.data["devices"].values()))
        projection = self.protocol._widget_projection(record)
        self.assertIsNone(projection["deadline"])
        self.assertEqual(0, projection["open_sensor_count"])

        now = datetime.now(timezone.utc)
        self.alarm.alarm_state = "arming"
        self.alarm._deadline = now + timedelta(seconds=30)
        self.alarm._open_sensor_bypass = lambda: [{"sensor_id": "a"}, {"sensor_id": "b"}]
        projection = self.protocol._widget_projection(record)
        self.assertEqual((now + timedelta(seconds=30)).isoformat(), projection["deadline"])
        self.assertEqual(2, projection["open_sensor_count"])
        self.assertNotIn("sensor_id", str(projection))
        self.assertEqual(2, self.protocol.bootstrap("profile-1", "ha-user-1")["open_sensor_count"])

        # A sensor that closes is released from the bypass and leaves the count.
        self.alarm.alarm_state = "armed_away"
        self.alarm._deadline = None
        self.alarm._open_sensor_bypass = lambda: [{"sensor_id": "b"}]
        projection = self.protocol._widget_projection(record)
        self.assertIsNone(projection["deadline"])
        self.assertEqual(1, projection["open_sensor_count"])

        # Disarmed never reports open sensors, whatever is left in storage.
        self.alarm.alarm_state = "disarmed"
        self.assertEqual(0, self.protocol._widget_projection(record)["open_sensor_count"])

        def broken():
            raise RuntimeError("storage")
        self.alarm.alarm_state = "armed_home"
        self.alarm._open_sensor_bypass = broken
        self.assertEqual(0, self.protocol._widget_projection(record)["open_sensor_count"])

    async def test_panel_widget_shows_status_but_never_controls(self):
        # An Alarm Panel has no assigned person, like the live snapshot.
        record = next(iter(self.devices.data["devices"].values()))
        record["usage_profile"] = "shared_alarm_interface"
        record["assigned_user_id"] = None
        self.alarm.alarm_state = "armed_away"
        projection = self.protocol._widget_projection(record)
        self.assertEqual("armed_away", projection["state"])
        self.assertEqual([], projection["supported_actions"])
        self.assertEqual([], projection["fast_action_scope"])
        self.assertTrue(projection["policy_ready"])

        # Notification Only still needs its person.
        record["usage_profile"] = "notification_only"
        self.assertEqual("unavailable", self.protocol._widget_projection(record)["state"])

    async def test_transition_timing_projects_running_delay_without_changing_policy(self):
        import time
        now = datetime.now(timezone.utc)
        disarmed = self.protocol.bootstrap(
            "profile-1", "ha-user-1", request_received_at=now)
        self.assertIsNone(disarmed["transition_timing"])
        self.assertGreaterEqual(
            datetime.fromisoformat(disarmed["clock_sync"]["sampled_at"]), now)
        self.alarm._deadline = now + timedelta(seconds=30)
        self.alarm._transition = types.SimpleNamespace(
            transition_id="exit-1", started_at=now - timedelta(seconds=30),
            deadline_monotonic=time.monotonic() + 30)
        timing = self.protocol._transition_timing("arming")
        self.assertEqual(timing["id"], "exit-1")
        self.assertEqual(timing["kind"], "exit")
        self.assertTrue(29000 <= timing["remaining_ms"] <= 30000)
        self.assertIsNotNone(datetime.fromisoformat(timing["sampled_at"]))
        received_at = now - timedelta(milliseconds=120)
        measured = self.protocol._transition_timing(
            "arming", request_received_at=received_at)
        self.assertEqual(
            datetime.fromisoformat(measured["request_received_at"]),
            received_at,
        )
        self.assertGreaterEqual(
            datetime.fromisoformat(measured["sampled_at"]), received_at)
        self.assertEqual(self.protocol._transition_timing("disarmed"), None)
        self.storage.data["entry_transition"] = {
            "transition_id": "entry-1", "started_at": now.isoformat()}
        timing = self.protocol._transition_timing("pending")
        self.assertEqual(timing["kind"], "entry")
        self.assertEqual(timing["id"], "entry-1")
        self.storage.data["entry_transition"]["started_at"] = "invalid"
        self.assertIsNone(self.protocol._transition_timing("pending"))
        self.alarm._deadline = now + timedelta(seconds=30, microseconds=600)
        self.alarm._transition.started_at = now
        self.alarm._transition.deadline_monotonic = time.monotonic() + 31
        self.assertEqual(
            self.protocol._transition_timing("arming")["remaining_ms"], 30000)

    async def test_revocation_continues_after_unsubscribe_failure(self):
        connection = _Connection()
        cleaned = []

        def fail():
            raise RuntimeError("unsubscribe failed")

        connection.subscriptions = {1: fail, 2: lambda: cleaned.append(2)}
        self.protocol._subscriptions[connection] = {1: {}, 2: {}}
        self.protocol.revoke_profile_connection(connection)
        self.assertEqual([2], cleaned)
        self.assertEqual({}, connection.subscriptions)
        self.assertNotIn(connection, self.protocol._subscriptions)
        self.assertEqual([1, 2], [row[0] for row in connection.events])
        self.assertTrue(all(row[1]["reason"] == "security_changed" for row in connection.events))

    async def test_subscription_expiry_reports_recoverable_reason(self):
        connection = _Connection()
        self.protocol._subscriptions[connection] = {1: {}}
        class Expired(device_module.MobileDeviceError):
            authority_reason = "access_expired"
        def require(*args, **kwargs):
            raise Expired("profile_session_invalid")
        self.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(require_connection=require)
        with self.assertRaises(protocol_module.MobileProtocolError):
            self.protocol._require_subscription_authority(connection, "profile-1")
        self.assertEqual("access_expired", connection.events[0][1]["reason"])

    async def asyncSetUp(self):
        self.storage = _Storage()
        self.alarm = _Alarm(self.storage.data["users"][0])
        self.alarm._storage = self.storage
        self.hass = _Hass(self.alarm)
        self.devices = device_module.MobileDeviceManager(self.hass, self.storage)
        pending = await self.devices.async_register_pending(
            profile_id="profile-1",
            ha_user_id="ha-user-1",
            installation_id="install-1",
            platform="android",
            app_version="1.0.0",
            device_name="Alice phone",
            ha_registration_id="webhook-registration-1",
        )
        await self.devices.async_assign(
            pending["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        self.protocol = protocol_module.MobileProtocolManager(
            self.hass, self.storage, self.devices
        )
        self.command_store = _CommandStore()
        self.protocol._reliable_command_store = self.command_store
        self.protocol._reliable_command_store_factory = self.command_store.clone_for
        self.notifications = _NotificationManager()
        self.hass.data["home_alarm"]["notification_manager"] = self.notifications
        self.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(
            has_device_authority=lambda _device_id: True,
            require_connection=lambda _connection, *, profile_id: True,
        )

    async def test_panel_scan_request_reaches_its_subscription_and_snapshot(self):
        from jsonschema import Draft202012Validator

        record = next(iter(self.devices.data["devices"].values()))
        record["usage_profile"] = "shared_alarm_interface"
        waiting = {
            "request_id": "req-1",
            "status": "waiting",
            "user_name": "Alice",
            "label": None,
            "expires_at": "2026-12-15T10:02:00+00:00",
            "remaining_seconds": 120,
        }
        service = types.SimpleNamespace(view=dict(waiting))
        service.device_policy = lambda device: (
            copy.deepcopy(service.view)
            if device.get("device_id") == record["device_id"] else None
        )
        self.protocol._rubise_credential_registration = service
        panel, other = _Connection(), _Connection()
        self.protocol.subscribe(panel, 41, "profile-1", "ha-user-1")

        policy = self.protocol.bootstrap("profile-1", "ha-user-1")["device_policy"]
        self.assertEqual(waiting, policy["credential_registration"])
        schema = json.loads(
            private("Mobile_app/protocol/schemas/mobile_bootstrap_v1.schema.json").read_text(encoding="utf-8")
        )
        Draft202012Validator(
            schema["properties"]["device_policy"]["properties"]["credential_registration"]
        ).validate(policy["credential_registration"])

        self.assertEqual(1, self.protocol.publish_credential_registration(record["device_id"]))
        self.assertEqual([], other.events)
        subscription_id, event = panel.events[-1]
        self.assertEqual(41, subscription_id)
        self.assertEqual({
            "schema_version": 1,
            "event_type": "credential_registration",
            "profile_id": "profile-1",
            "credential_registration": waiting,
        }, event)

        # Finished: the event clears it and the snapshot no longer carries it.
        service.view = None
        self.protocol.publish_credential_registration(record["device_id"])
        self.assertIsNone(panel.events[-1][1]["credential_registration"])
        policy = self.protocol.bootstrap("profile-1", "ha-user-1")["device_policy"]
        self.assertNotIn("credential_registration", policy)
        self.assertEqual(0, self.protocol.publish_credential_registration("no-such-device"))

    def test_home_assistant_event_handlers_are_loop_callbacks(self):
        self.assertTrue(self.protocol._handle_alarm_update._hass_callback)
        self.assertTrue(self.protocol._handle_config_update._hass_callback)
        self.assertTrue(self.protocol._handle_feed_invalidation._hass_callback)
        self.assertTrue(self.protocol._handle_alarm_heartbeat._hass_callback)

    async def test_heartbeat_updates_configured_status_only_widget(self):
        record = next(iter(self.devices.data["devices"].values()))
        record["usage_profile"] = "notification_only"
        record["widget_status"] = {"configured_count": 1}
        self.hass.data["home_alarm"]["mobile_notification_target_resolver"] = (
            lambda _record: "target-1"
        )
        self.storage.data["notifications"]["devices"] = {
            "target-1": {"service": "notify.rubise_test"}
        }
        connection = _Connection()
        self.protocol._subscriptions[connection] = {1: {"profile_id": record["profile_id"], "device_id": record["device_id"]}}

        self.protocol._queue_widget_projection_push(source="heartbeat")
        await _wait_for(lambda: bool(connection.events))

        self.assertEqual([], self.hass.service_calls)
        self.assertEqual(1, len(connection.events))
        projection = connection.events[0][1]["envelope"]["projection"]
        self.assertEqual("heartbeat", projection["state_source"])
        self.assertEqual("disarmed", projection["state"])
        self.assertEqual([], projection["supported_actions"])
        self.assertTrue(projection["policy_ready"])

    async def test_broken_widget_target_does_not_block_healthy_device(self):
        record = next(iter(self.devices.data["devices"].values()))
        record["widget_status"] = {"configured_count": 1}
        good = dict(record)
        good["device_id"] = "device-good"
        good["profile_id"] = "profile-good"
        good["ha_registration_id"] = "registration-good"
        self.devices.data["devices"][good["device_id"]] = good
        self.storage.data["notifications"]["devices"] = {
            "target-good": {"service": "notify.rubise_test"}
        }

        def resolve(candidate):
            if candidate.get("device_id") == record.get("device_id"):
                raise RuntimeError("broken target adapter")
            return "target-good"

        self.hass.data["home_alarm"]["mobile_notification_target_resolver"] = resolve
        connection = _Connection()
        self.protocol._subscriptions[connection] = {1: {"profile_id": good["profile_id"], "device_id": good["device_id"]}}
        self.protocol._queue_widget_projection_push(source="heartbeat")
        await _wait_for(lambda: bool(connection.events))

        self.assertEqual([], self.hass.service_calls)
        self.assertEqual(1, len(connection.events))
        self.assertEqual(
            "profile-good",
            connection.events[0][1]["envelope"]["profile_id"],
        )

    async def test_disconnected_widget_heartbeat_never_calls_generic_push(self):
        record = next(iter(self.devices.data["devices"].values()))
        record["widget_status"] = {"configured_count": 1}
        self.protocol._queue_widget_projection_push(source="heartbeat")
        await self.protocol._widget_projection_task
        self.assertEqual([], self.hass.service_calls)

    def test_snapshot_projects_server_confirmed_widget_scopes(self):
        record = next(iter(self.devices.data["devices"].values()))
        record["widget_action_key"] = {"allowed_actions": ["arm_home"]}
        record["widget_confirmed_action_key"] = {
            "allowed_actions": ["disarm"]
        }

        policy = self.protocol._snapshot(record)["device_policy"]

        self.assertEqual(["arm_home"], policy["widget_fast_action_scope"])
        self.assertEqual(["disarm"], policy["widget_confirmed_action_scope"])
        self.assertTrue(policy["widget_policy_ready"])

    def test_snapshot_says_when_this_phones_person_is_absent(self):
        record = next(iter(self.devices.data["devices"].values()))
        record["assigned_user_id"] = "alice"
        self.assertIsNone(self.protocol._snapshot(record)["device_policy"]["absence"])

        absence = {"since": "2026-12-10T08:00:00+00:00", "until": None}
        self.storage.absence_public_payload = (
            lambda user: dict(absence) if user.get("id") == "alice" else None
        )
        policy = self.protocol._snapshot(record)["device_policy"]
        self.assertEqual(absence, policy["absence"])

        record["assigned_user_id"] = "someone-else"
        self.assertIsNone(self.protocol._snapshot(record)["device_policy"]["absence"])

    def _use_shared_interface(self):
        record = next(iter(self.devices.data["devices"].values()))
        record["usage_profile"] = "shared_alarm_interface"

    def test_protocol_negotiation_is_authenticated_and_explicit(self):
        compatible = self.protocol.negotiate(
            "profile-1", "ha-user-1", [1], "0.1.0+1"
        )
        self.assertEqual("compatible", compatible["outcome"])
        self.assertEqual(1, compatible["selected_protocol_version"])
        self.assertTrue(compatible["features"]["alarm_snapshot_v1"])
        self.assertTrue(compatible["features"]["spoken_notifications_v1"])
        self.assertTrue(compatible["features"]["direct_commands_v1"])
        self.assertTrue(compatible["features"]["incident_cause_sensor_only_v1"])
        self.assertEqual(
            "rubise_direct_command_v2", compatible["direct_commands"]["schema"]
        )
        self.assertEqual(
            "bounded_transition_serializer_v6",
            compatible["direct_commands"]["executor_contract"],
        )
        self.assertEqual(
            5,
            compatible["direct_commands"]["transition_lock_timeout_seconds"],
        )
        self.assertEqual(
            [
                "durable_admission_receipt_v1",
                "partitioned_receipt_journal_v1",
                "direct_command_progress_events_v1",
                "notification_action_result_v1",
            ],
            compatible["direct_commands"]["capabilities"],
        )
        self.assertEqual(
            "created_at_optional",
            compatible["direct_commands"]["receipt_partition_hint"],
        )
        self.assertEqual(
            "signed_deadline",
            compatible["direct_commands"]["lock_wait_policy"],
        )
        self.assertFalse(self.protocol.bootstrap("profile-1", "ha-user-1")["setup_complete"])
        next(iter(self.devices.data["devices"].values()))[
            "mobile_setup_completed_at"
        ] = datetime.now(timezone.utc).isoformat()
        self.assertTrue(self.protocol.bootstrap("profile-1", "ha-user-1")["setup_complete"])
        future_only = self.protocol.negotiate(
            "profile-1", "ha-user-1", [2], "2.0.0"
        )
        self.assertEqual("backend_upgrade_required", future_only["outcome"])
        self.assertIsNone(future_only["selected_protocol_version"])
        with self.assertRaises(device_module.MobileDeviceError):
            self.protocol.negotiate(
                "profile-1", "different-ha-user", [1], "0.1.0"
            )

    def test_executor_readiness_is_bound_to_the_live_alarm_entity(self):
        self.alarm.mobile_executor_contract = None
        self.alarm.mobile_transition_lock_timeout_seconds = None

        capabilities = reliable_module.service_for(self.protocol).capabilities()

        self.assertIsNone(capabilities["executor_contract"])
        self.assertIsNone(capabilities["transition_lock_timeout_seconds"])

    async def test_direct_command_is_signed_reserved_and_idempotent(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(
            private.public_key().public_bytes(
                serialization.Encoding.DER,
                serialization.PublicFormat.SubjectPublicKeyInfo,
            )
        ).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        connection = _Connection()
        self.protocol.subscribe(connection, 77, "profile-1", "ha-user-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1,
            "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-0001",
            "receipt_token": "receipt-token-0000000000000000000000000001",
            "profile_id": "profile-1",
            "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"],
            "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(),
            "action": "arm_home",
        }
        canonical = reliable_module.canonical_direct_command(message)
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(
                private.sign(canonical, ec.ECDSA(hashes.SHA256()))
            ).decode("ascii"),
        }
        service = reliable_module.service_for(self.protocol)
        first = await service.submit(message)
        replay = await service.submit(message)
        self.assertEqual("completed", first["status"])
        self.assertIsNotNone(first["execution_started_at"])
        self.assertGreater(self.alarm.last_transition_lock_timeout, 25)
        self.assertEqual(first, replay)
        self.assertEqual(1, len(self.alarm.executions))
        progress = [
            event["progress"]
            for subscription_id, event in connection.events
            if subscription_id == 77
            and event.get("event_type") == "direct_command_progress"
        ]
        self.assertEqual(
            ["received", "executing", "completed"],
            [event["status"] for event in progress],
        )
        self.assertEqual(
            sorted(event["command_revision"] for event in progress),
            [event["command_revision"] for event in progress],
        )
        for event in progress:
            self.assertEqual(message["command_id"], event["command_id"])
            self.assertNotIn("receipt_token", event)
            self.assertNotIn("authorization", event)
            self.assertNotIn("payload_digest", event)
        stored = await service._find_row(
            message["command_id"], created_at=message["created_at"]
        )
        self.assertAlmostEqual(
            reliable_module._instant(message["expires_at"], "invalid_expires_at"),
            reliable_module._instant(
                stored["expires_at"],
                "invalid_expires_at",
            ),
            delta=timedelta(milliseconds=1),
        )
        receipt = await service.receipt({
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"],
            "command_id": message["command_id"],
            "receipt_token": message["receipt_token"],
        })
        self.assertEqual(first, receipt)
        self.assertNotIn(message["receipt_token"], repr(self.devices.data["command_journal"]))

    async def test_direct_command_invalid_signature_never_reserves_or_executes(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v2",
            "origin": "app", "authority_mode": "standard", "key_policy_version": 1,
            "command_id": "direct-command-invalid-signature",
            "receipt_token": "receipt-token-invalid-signature-0000000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "arm_home",
        }
        wrong_key = ec.generate_private_key(ec.SECP256R1())
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(wrong_key.sign(
                reliable_module.canonical_direct_command(message),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }

        with self.assertRaisesRegex(Exception, "invalid_action_signature"):
            await reliable_module.service_for(self.protocol).submit(message)

        self.assertNotIn(
            message["command_id"], self.devices.data.get("command_journal", {})
        )
        self.assertEqual([], self.alarm.executions)

    async def test_direct_disarm_executes_while_arming_projection_is_changing(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="action",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=True,
        )
        record = self.devices.get_by_profile("profile-1")
        self.alarm.alarm_state = "arming_home"
        original_snapshot = self.protocol._snapshot

        def snapshot_during_transition(current):
            if self.alarm.alarm_state == "arming_home":
                raise RuntimeError("projection temporarily unavailable")
            return original_snapshot(current)

        self.protocol._snapshot = snapshot_during_transition
        original_execute = self.alarm.async_execute_authenticated_action

        async def execute_and_disarm(*args, **kwargs):
            accepted = await original_execute(*args, **kwargs)
            if accepted:
                self.alarm.alarm_state = "disarmed"
            return accepted

        self.alarm.async_execute_authenticated_action = execute_and_disarm
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v2",
            "origin": "app", "authority_mode": "standard", "key_policy_version": 1,
            "command_id": "direct-disarm-while-arming",
            "receipt_token": "receipt-token-disarm-while-arming-0000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "disarm",
        }
        message["authorization"] = {
            "method": "signature", "key_purpose": "action",
            "signature": base64.b64encode(private.sign(
                reliable_module.canonical_direct_command(message),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }

        result = await reliable_module.service_for(self.protocol).submit(message)

        self.assertEqual("completed", result["status"])
        self.assertEqual("disarmed", result["resulting_state"])
        self.assertEqual("disarm", self.alarm.executions[-1][0])

    async def test_detached_execution_failure_terminalizes_received_receipt(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-detached-exception",
            "receipt_token": "receipt-token-detached-exception-00000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "arm_home",
        }
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(private.sign(
                reliable_module.canonical_direct_command(message),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }
        service = reliable_module.service_for(self.protocol)

        async def crash_before_execution(**_kwargs):
            raise RuntimeError("detached execution failed")

        service._execute_reserved = crash_before_execution
        admitted = await service.submit(message, wait_for_outcome=False)
        self.assertIn(admitted["status"], {"received", "outcome_unknown"})
        await asyncio.gather(*tuple(service._execution_tasks), return_exceptions=True)
        receipt = await service.receipt({
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"],
            "command_id": message["command_id"],
            "receipt_token": message["receipt_token"],
        })
        self.assertEqual("outcome_unknown", receipt["status"])
        self.assertEqual("execution_interrupted", receipt["reason"])

    async def test_direct_serializer_timeout_expires_without_execution(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-serializer-busy",
            "receipt_token": "receipt-token-serializer-busy-000000000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "arm_home",
        }
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(private.sign(
                reliable_module.canonical_direct_command(message),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }

        async def serializer_busy(*_args, **_kwargs):
            raise asyncio.TimeoutError

        self.alarm.async_execute_authenticated_action = serializer_busy
        service = reliable_module.service_for(self.protocol)
        result = await service.submit(message)

        self.assertEqual("expired", result["status"])
        self.assertEqual("command_expired", result["reason"])
        self.assertEqual(
            "expired",
            (await service._find_row(
                message["command_id"], created_at=message["created_at"]
            ))["status"],
        )

    def test_expired_same_process_reservation_is_not_reported_received_forever(self):
        service = reliable_module.service_for(self.protocol)
        now = datetime.now(timezone.utc)
        row = {
            "command_id": "legacy-stalled-command",
            "correlation_id": "legacy-correlation",
            "device_id": "device-1",
            "profile_id": "profile-1",
            "action": "disarm",
            "status": "received",
            "reason": None,
            "received_at": (now - timedelta(minutes=5)).isoformat(),
            "outcome_at": None,
            "alarm_revision": 1,
            "resulting_state": None,
            "execution_instance": service._execution_instance,
        }

        with patch.object(reliable_module, "_utcnow", return_value=now):
            receipt = service._receipt_projection(row)

        self.assertEqual("expired", receipt["status"])
        self.assertEqual("command_expired", receipt["reason"])
        self.assertEqual("expired", row["status"])

    def test_uncertain_reservation_can_still_recover_from_correlated_audit(self):
        service = reliable_module.service_for(self.protocol)
        now = datetime.now(timezone.utc)
        command_id = "uncertain-audit-recovery"
        row = {
            "command_id": command_id,
            "correlation_id": "legacy-correlation",
            "device_id": "device-1",
            "profile_id": "profile-1",
            "action": "disarm",
            "status": "outcome_unknown",
            "reason": "result_not_confirmed",
            "received_at": (now - timedelta(minutes=5)).isoformat(),
            "outcome_at": now.isoformat(),
            "updated_at": now.isoformat(),
            "alarm_revision": 1,
            "resulting_state": None,
            "execution_instance": service._execution_instance,
        }
        self.storage.data.setdefault("user_activity_log", {})[
            now.date().isoformat()
        ] = [{
            "ts": now.isoformat(),
            "action": "disarm",
            "result": "success",
            "correlation_id": command_id,
            "source_device_id": "device-1",
        }]

        service._recover_from_execution_evidence(row)

        self.assertEqual("completed", row["status"])
        self.assertEqual("user_activity_log", row["recovered_from"])

    async def test_trusted_action_key_is_authenticated_epoch_bound_and_revocable(self):
        action_private = ec.generate_private_key(ec.SECP256R1())
        action_public = base64.b64encode(action_private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="action",
            algorithm="ES256_DER", public_key=action_public,
            hardware_backed=True, authentication_required=True,
        )
        trusted_private = ec.generate_private_key(ec.SECP256R1())
        trusted_public = base64.b64encode(trusted_private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        before = self.devices.get_by_profile("profile-1")
        trusted_canonical = {
            "algorithm": "ES256_DER",
            "hardware_backed": True,
            "profile_id": "profile-1",
            "public_key": trusted_public,
            "security_epoch": before["security_epoch"],
            "server_generation": self.devices.server_generation,
            "trusted_unlocked_actions_enabled": True,
        }
        signature = action_private.sign(
            json.dumps(
                trusted_canonical, ensure_ascii=True,
                separators=(",", ":"), sort_keys=True,
            ).encode("utf-8"),
            ec.ECDSA(hashes.SHA256()),
        )
        registered = await self.protocol.async_register_key({
            "schema_version": 1, "profile_id": "profile-1",
            "purpose": "trusted_action", "algorithm": "ES256_DER",
            "public_key": trusted_public, "hardware_backed": True,
            "authentication_required": False,
            "trusted_authorization": {
                "security_epoch": before["security_epoch"],
                "server_generation": self.devices.server_generation,
                "signature": base64.b64encode(signature).decode("ascii"),
            },
        }, "ha-user-1")
        self.assertTrue(registered["trusted_unlocked_actions_enabled"])
        self.assertTrue(registered["trusted_action_key_registered"])
        self.assertEqual(registered["security_epoch"], before["security_epoch"])
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertEqual(
            registered["security_epoch"],
            snapshot["device_policy"]["security_epoch"],
        )
        self.assertGreater(
            snapshot["domain_revisions"]["device_policy"],
            snapshot["device_policy"]["security_epoch"],
        )

        self.alarm.alarm_state = "armed_home"
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v2",
            "origin": "app", "authority_mode": "trusted_unlocked",
            "key_policy_version": 1, "command_id": "direct-command-trusted",
            "receipt_token": "receipt-token-trusted-000000000000000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": registered["security_epoch"],
            "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(),
            "action": "disarm",
        }
        message["authorization"] = {
            "method": "signature", "key_purpose": "trusted_action",
            "signature": base64.b64encode(trusted_private.sign(
                reliable_module.canonical_direct_command(message),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }
        result = await reliable_module.service_for(self.protocol).submit(message)
        self.assertEqual("completed", result["status"])
        self.assertEqual("mobile_direct_signed", self.alarm.executions[-1][2])

        # The same no-biometric key may never disarm from a notification.
        executions = len(self.alarm.executions)
        self.alarm.alarm_state = "armed_home"
        from_notification = {
            key: value for key, value in message.items() if key != "authorization"}
        from_notification.update(
            origin="notification", command_id="direct-command-trusted-notification",
            receipt_token="receipt-token-trusted-notification-000000000",
            notification_action_id="RUBISE_SEC_disarm_test",
            notification_delivery_id="delivery-trusted",
            notification_semantic_kind="disarm",
        )
        from_notification["authorization"] = {
            "method": "signature", "key_purpose": "trusted_action",
            "signature": base64.b64encode(trusted_private.sign(
                reliable_module.canonical_direct_command(from_notification),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }
        service = reliable_module.service_for(self.protocol)
        record = self.devices.get_by_profile("profile-1")
        self.assertEqual(
            "authorization_method_not_allowed",
            service._verify_signature(
                record,
                reliable_module.canonical_direct_command(from_notification),
                from_notification["authorization"],
            ),
        )
        # The same key and signature scheme stays valid for in-app use.
        in_app = {**from_notification, "origin": "app"}
        in_app["authorization"] = {
            "method": "signature", "key_purpose": "trusted_action",
            "signature": base64.b64encode(trusted_private.sign(
                reliable_module.canonical_direct_command(in_app),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }
        self.assertIsNone(service._verify_signature(
            record, reliable_module.canonical_direct_command(in_app), in_app["authorization"]))
        self.assertEqual(executions, len(self.alarm.executions))

        disabled = await self.protocol.async_set_trusted_actions({
            "schema_version": 1, "profile_id": "profile-1", "enabled": False,
        }, "ha-user-1")
        self.assertFalse(disabled["trusted_unlocked_actions_enabled"])
        self.assertFalse(disabled["trusted_action_key_registered"])
        self.assertEqual(disabled["security_epoch"], registered["security_epoch"])
        disabled_snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertEqual(
            disabled["security_epoch"],
            disabled_snapshot["device_policy"]["security_epoch"],
        )
        self.assertGreater(
            disabled_snapshot["domain_revisions"]["device_policy"],
            snapshot["domain_revisions"]["device_policy"],
        )

        stale = dict(message)
        stale["command_id"] = "direct-command-trusted-after-revoke"
        stale["receipt_token"] = "receipt-token-trusted-after-revoke-0000000000"
        stale["authorization"] = {
            "method": "signature", "key_purpose": "trusted_action",
            "signature": base64.b64encode(trusted_private.sign(
                reliable_module.canonical_direct_command(stale),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }
        with self.assertRaisesRegex(Exception, "authorization_method_not_allowed"):
            await reliable_module.service_for(self.protocol).submit(stale)
        self.assertNotIn(
            stale["command_id"], self.devices.data.get("command_journal", {})
        )

    async def test_v2_notification_action_requires_exact_owned_delivery_grant(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="action",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=True,
        )
        record = self.devices.get_by_profile("profile-1")
        self.storage.data["notifications"]["devices"] = {
            "target-owned": {
                "target_type": "rubise_native_app",
                "mobile_app_app_id": "io.rubisehomealarm.app",
                "lifecycle_state": "active", "enabled": True,
                "mobile_app_webhook_id": "webhook-registration-1",
                "rubise_installation_id": "install-1",
                "rubise_profile_id": "profile-1",
            }
        }
        registry = reliable_module.secure_action_registry(self.hass)
        action_id, _ = registry.create(
            target_id="target-owned", user_id="alice", action="disarm",
            kind="disarm", event_type="alarm_triggered",
        )
        registry.set_delivery_context(
            action_id, callback_correlation_id="delivery-owned"
        )
        self.alarm.alarm_state = "armed_home"

        def message(command_id, delivery_id):
            now = datetime.now(timezone.utc)
            value = {
                "schema_version": 1,
                "delivery_schema": "rubise_direct_command_v2",
                "origin": "notification", "authority_mode": "standard",
                "key_policy_version": 1, "command_id": command_id,
                "receipt_token": "receipt-token-" + command_id,
                "profile_id": "profile-1", "installation_id": "install-1",
                "server_generation": self.devices.server_generation,
                "security_epoch": record["security_epoch"],
                "created_at": now.isoformat(),
                "expires_at": (now + timedelta(seconds=30)).isoformat(),
                "action": "disarm", "notification_action_id": action_id,
                "notification_delivery_id": delivery_id,
                "notification_semantic_kind": "disarm",
            }
            value["authorization"] = {
                "method": "signature", "key_purpose": "action",
                "signature": base64.b64encode(private.sign(
                    reliable_module.canonical_direct_command(value),
                    ec.ECDSA(hashes.SHA256()),
                )).decode("ascii"),
            }
            return value

        forged = await reliable_module.service_for(self.protocol).submit(
            message("direct-notification-forged", "delivery-other")
        )
        self.assertEqual("rejected", forged["status"])
        self.assertEqual("notification_action_delivery_mismatch", forged["reason"])
        self.assertEqual([], self.alarm.executions)

        accepted = await reliable_module.service_for(self.protocol).submit(
            message("direct-notification-owned", "delivery-owned")
        )
        self.assertEqual("completed", accepted["status"])
        self.assertEqual(1, len(self.alarm.executions))

    async def test_notification_command_asks_for_one_server_result(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="action",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=True,
        )
        record = self.devices.get_by_profile("profile-1")
        self.storage.data["notifications"]["devices"] = {
            "target-owned": {
                "target_type": "rubise_native_app",
                "mobile_app_app_id": "io.rubisehomealarm.app",
                "lifecycle_state": "active", "enabled": True,
                "mobile_app_webhook_id": "webhook-registration-1",
                "rubise_installation_id": "install-1",
                "rubise_profile_id": "profile-1",
            }
        }
        sent = []
        self.hass.data["home_alarm"]["notification_manager"] = types.SimpleNamespace(
            secure_notification_action_validator=lambda *_args, **_kwargs: (lambda _grant: None),
            direct_action_result_notice=lambda _grant, **kwargs: {
                "result": "success" if kwargs["outcome"] == "completed" else "failure",
                "reason": kwargs["reason"], "actor": kwargs["actor"],
                "duress": kwargs["duress"], "delivery_id": kwargs["delivery_id"],
            },
            send_direct_action_result=lambda grant, notice: sent.append((grant.target_id, notice)),
        )
        registry = reliable_module.secure_action_registry(self.hass)

        def message(command_id, *, notice):
            action_id, _ = registry.create(
                target_id="target-owned", user_id="alice", action="disarm",
                kind="disarm", event_type="alarm_triggered",
            )
            registry.set_delivery_context(action_id, callback_correlation_id="delivery-owned")
            now = datetime.now(timezone.utc)
            value = {
                "schema_version": 1, "delivery_schema": "rubise_direct_command_v2",
                "origin": "notification", "authority_mode": "standard",
                "key_policy_version": 1, "command_id": command_id,
                "receipt_token": "receipt-token-" + command_id,
                "profile_id": "profile-1", "installation_id": "install-1",
                "server_generation": self.devices.server_generation,
                "security_epoch": record["security_epoch"],
                "created_at": now.isoformat(),
                "expires_at": (now + timedelta(seconds=30)).isoformat(),
                "action": "disarm", "notification_action_id": action_id,
                "notification_delivery_id": "delivery-owned",
                "notification_semantic_kind": "disarm",
            }
            value["authorization"] = {
                "method": "signature", "key_purpose": "action",
                "signature": base64.b64encode(private.sign(
                    reliable_module.canonical_direct_command(value),
                    ec.ECDSA(hashes.SHA256()),
                )).decode("ascii"),
            }
            if notice:
                value["action_result_notice"] = True
            return value

        service = reliable_module.service_for(self.protocol)
        self.assertIn("notification_action_result_v1", service.capabilities()["capabilities"])
        self.alarm.alarm_state = "armed_home"
        older_app = await service.submit(message("direct-result-older", notice=False))
        self.assertEqual("completed", older_app["status"])
        self.assertNotIn("result_notice", older_app)
        self.assertEqual([], sent)

        self.alarm.alarm_state = "armed_home"
        newer_app = await service.submit(message("direct-result-newer", notice=True))
        self.assertEqual("completed", newer_app["status"])
        self.assertIs(True, newer_app["result_notice"])
        self.assertEqual(1, len(sent))
        self.assertEqual("target-owned", sent[0][0])
        self.assertEqual("delivery-owned", sent[0][1]["delivery_id"])
        self.assertEqual("success", sent[0][1]["result"])

    async def test_direct_command_current_state_is_noop(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        self.alarm.alarm_state = "armed_home"
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-noop", "receipt_token": "receipt-token-noop-000000000000000000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "arm_home",
        }
        canonical = reliable_module.canonical_direct_command(message)
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(private.sign(canonical, ec.ECDSA(hashes.SHA256()))).decode("ascii"),
        }
        result = await reliable_module.service_for(self.protocol).submit(message)
        self.assertEqual("already_in_state", result["status"])
        self.assertEqual([], self.alarm.executions)

    async def test_direct_command_reservation_failure_is_not_executable_or_cached(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-save-failure",
            "receipt_token": "receipt-token-save-failure-000000000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "arm_home",
        }
        canonical = reliable_module.canonical_direct_command(message)
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(
                private.sign(canonical, ec.ECDSA(hashes.SHA256()))
            ).decode("ascii"),
        }
        self.command_store.failure = RuntimeError("storage unavailable")
        with self.assertRaisesRegex(Exception, "command_persistence_unavailable"):
            await reliable_module.service_for(self.protocol).submit(message)
        self.assertNotIn(message["command_id"], self.devices.data.get("command_journal", {}))
        self.assertEqual([], self.alarm.executions)

    async def test_direct_command_ignores_blocked_full_configuration_save(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-independent-journal",
            "receipt_token": "receipt-token-independent-journal-0000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "arm_home",
        }
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(private.sign(
                reliable_module.canonical_direct_command(message),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }
        blocked = asyncio.Event()

        async def blocked_config_save(**_kwargs):
            await blocked.wait()

        self.storage.save = blocked_config_save
        result = await asyncio.wait_for(
            reliable_module.service_for(self.protocol).submit(message),
            timeout=1.0,
        )
        self.assertEqual("completed", result["status"])
        self.assertEqual(1, len(self.alarm.executions))
        self.assertGreaterEqual(self.command_store.save_count, 2)

    async def test_request_cancellation_during_reservation_does_not_strand_command(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-request-cancelled",
            "receipt_token": "receipt-token-request-cancelled-00000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"],
            "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(),
            "action": "arm_home",
        }
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(private.sign(
                reliable_module.canonical_direct_command(message),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }
        save_started = asyncio.Event()
        release_save = asyncio.Event()
        service = reliable_module.service_for(self.protocol)
        await service.async_initialize()
        active_store = service._store_for(
            reliable_module.DIRECT_COMMAND_V2_ACTIVE_KEY
        )
        original_save = active_store.async_save

        async def delayed_reservation_save(value):
            if not save_started.is_set():
                save_started.set()
                await release_save.wait()
            await original_save(value)

        active_store.async_save = delayed_reservation_save
        request = asyncio.create_task(service.submit(message))
        await asyncio.wait_for(save_started.wait(), timeout=1.0)
        request.cancel()
        # Cancellation cannot complete until the reservation has either been
        # durably committed or rolled back.
        release_save.set()
        with self.assertRaises(asyncio.CancelledError):
            await request

        deadline = asyncio.get_running_loop().time() + 1.0
        while service._execution_tasks and asyncio.get_running_loop().time() < deadline:
            await asyncio.sleep(0)
        self.assertFalse(service._execution_tasks)

        receipt = await service.receipt({
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"],
            "command_id": message["command_id"],
            "receipt_token": message["receipt_token"],
        })
        self.assertEqual("completed", receipt["status"])
        self.assertEqual("terminal", receipt["execution_stage"])
        self.assertEqual(1, len(self.alarm.executions))
        self.assertGreaterEqual(self.command_store.save_count, 2)

    async def test_direct_command_rejects_non_alarm_control_actions(self):
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-sos", "receipt_token": "receipt-token-sos-0000000000000000000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "resolve_sos",
        }
        with self.assertRaisesRegex(Exception, "unsupported_action"):
            reliable_module.canonical_direct_command(message)

    async def test_direct_command_does_not_replay_interrupted_reservation(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-interrupted",
            "receipt_token": "receipt-token-interrupted-00000000000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "arm_home",
        }
        canonical = reliable_module.canonical_direct_command(message)
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(
                private.sign(canonical, ec.ECDSA(hashes.SHA256()))
            ).decode("ascii"),
        }
        digest = hashlib.sha256(canonical).hexdigest()
        token_hash = hashlib.sha256(message["receipt_token"].encode()).hexdigest()
        self.devices.data["command_journal"] = {message["command_id"]: {
            "command_id": message["command_id"], "correlation_id": "reserved",
            "device_id": record["device_id"], "profile_id": "profile-1",
            "payload_digest": digest, "receipt_token_hash": token_hash,
            "action": "arm_home", "status": "received", "reason": None,
            "received_at": now.isoformat(), "outcome_at": None,
            "updated_at": now.isoformat(), "alarm_revision": 1,
            "resulting_state": None,
        }}
        result = await reliable_module.service_for(self.protocol).submit(message)
        self.assertEqual("outcome_unknown", result["status"])
        self.assertEqual("execution_interrupted", result["reason"])
        self.assertEqual([], self.alarm.executions)

    async def test_direct_command_receipt_stays_received_while_execution_is_active(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-active",
            "receipt_token": "receipt-token-active-000000000000000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "arm_home",
        }
        canonical = reliable_module.canonical_direct_command(message)
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(
                private.sign(canonical, ec.ECDSA(hashes.SHA256()))
            ).decode("ascii"),
        }
        entered = asyncio.Event()
        release = asyncio.Event()
        original_execute = self.alarm.async_execute_authenticated_action

        async def delayed_execute(*args, **kwargs):
            entered.set()
            await release.wait()
            return await original_execute(*args, **kwargs)

        self.alarm.async_execute_authenticated_action = delayed_execute
        service = reliable_module.service_for(self.protocol)
        pending = asyncio.create_task(service.submit(message))
        await entered.wait()
        receipt = await service.receipt({
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"],
            "command_id": message["command_id"],
            "receipt_token": message["receipt_token"],
        })
        self.assertEqual("received", receipt["status"])
        release.set()
        completed = await pending
        self.assertEqual("completed", completed["status"])
        self.assertEqual(1, len(self.alarm.executions))

    async def test_direct_http_admission_finishes_after_received_receipt(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="identity",
            algorithm="ES256_DER", public_key=public,
            hardware_backed=True, authentication_required=False,
        )
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        message = {
            "schema_version": 1, "delivery_schema": "rubise_direct_command_v1",
            "command_id": "direct-command-detached",
            "receipt_token": "receipt-token-detached-000000000000000000000",
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"], "created_at": now.isoformat(),
            "expires_at": (now + timedelta(seconds=30)).isoformat(), "action": "arm_home",
        }
        message["authorization"] = {
            "method": "signature", "key_purpose": "identity",
            "signature": base64.b64encode(private.sign(
                reliable_module.canonical_direct_command(message),
                ec.ECDSA(hashes.SHA256()),
            )).decode("ascii"),
        }
        entered = asyncio.Event()
        release = asyncio.Event()
        original_execute = self.alarm.async_execute_authenticated_action

        async def delayed_execute(*args, **kwargs):
            entered.set()
            await release.wait()
            return await original_execute(*args, **kwargs)

        self.alarm.async_execute_authenticated_action = delayed_execute
        service = reliable_module.service_for(self.protocol)
        owned_tasks = []

        def create_background_task(coroutine, name, *, eager_start):
            task = asyncio.create_task(coroutine)
            owned_tasks.append((task, name, eager_start))
            return task

        self.hass.async_create_background_task = create_background_task
        admitted = await service.submit(message, wait_for_outcome=False)
        self.assertEqual("received", admitted["status"])
        self.assertEqual(
            "bounded_transition_serializer_v6",
            admitted["executor_contract"],
        )
        self.assertIn(
            admitted["execution_stage"],
            {"reserved", "validating_authority", "waiting_for_alarm_serializer"},
        )
        self.assertIsNone(admitted["execution_started_at"])
        self.assertEqual(1, len(owned_tasks))
        self.assertIn(owned_tasks[0][0], service._execution_tasks)
        self.assertEqual(
            "home_alarm_mobile_command_direct-command-detached",
            owned_tasks[0][1],
        )
        self.assertTrue(owned_tasks[0][2])
        await entered.wait()
        receipt_request = {
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"],
            "command_id": message["command_id"],
            "receipt_token": message["receipt_token"],
        }
        received = await service.receipt(receipt_request)
        self.assertEqual("received", received["status"])
        self.assertEqual(
            "bounded_transition_serializer_v6",
            received["executor_contract"],
        )
        release.set()
        await asyncio.gather(*tuple(service._execution_tasks))
        completed = await service.receipt(receipt_request)
        self.assertEqual("completed", completed["status"])
        self.assertEqual(
            "bounded_transition_serializer_v6",
            completed["executor_contract"],
        )
        self.assertEqual("terminal", completed["execution_stage"])

    async def test_direct_command_recovers_committed_execution_from_durable_audit(self):
        record = self.devices.get_by_profile("profile-1")
        now = datetime.now(timezone.utc)
        command_id = "direct-command-recovered"
        token = "receipt-token-recovered-0000000000000000000"
        self.devices.data["command_journal"] = {command_id: {
            "command_id": command_id, "correlation_id": "reserved",
            "device_id": record["device_id"], "profile_id": "profile-1",
            "payload_digest": "digest", "receipt_token_hash": hashlib.sha256(token.encode()).hexdigest(),
            "action": "arm_home", "status": "received", "reason": None,
            "received_at": now.isoformat(), "outcome_at": None,
            "updated_at": now.isoformat(), "alarm_revision": 1,
            "resulting_state": None,
        }}
        self.storage.data.setdefault("user_activity_log", {})[now.date().isoformat()] = [{
            "ts": now.isoformat(), "action": "arm_home", "result": "success",
            "correlation_id": command_id,
            "source_device_id": record["device_id"],
        }]

        result = await reliable_module.service_for(self.protocol).receipt({
            "profile_id": "profile-1", "installation_id": "install-1",
            "server_generation": self.devices.server_generation,
            "security_epoch": record["security_epoch"],
            "command_id": command_id, "receipt_token": token,
        })

        self.assertEqual("completed", result["status"])
        self.assertIsNone(result["reason"])
        self.assertEqual([], self.alarm.executions)
        stored = await reliable_module.service_for(self.protocol)._find_row(
            command_id, created_at=now.isoformat()
        )
        self.assertEqual("user_activity_log", stored["recovered_from"])

    async def test_identity_proof_recovers_legacy_lost_registration_once(self):
        identity_private = ec.generate_private_key(ec.SECP256R1())
        identity_public = base64.b64encode(
            identity_private.public_key().public_bytes(
                serialization.Encoding.DER,
                serialization.PublicFormat.SubjectPublicKeyInfo,
            )
        ).decode("ascii")
        await self.devices.async_store_key(
            "profile-1",
            "ha-user-1",
            purpose="identity",
            algorithm="ES256_DER",
            public_key=identity_public,
            hardware_backed=True,
            authentication_required=False,
        )
        record = next(iter(self.devices.data["devices"].values()))
        record["widget_action_key"] = {"allowed_actions": ["arm_home"]}
        record["widget_handle_hash"] = "a" * 64
        record["action_key"] = {"public_key": "old-action"}
        record["recovery_key"] = {"public_key": "old-recovery"}
        record["notification_action_key"] = {"public_key": "old-notification"}
        record["native_target_id"] = "old-target"
        self.storage.data["notifications"]["devices"] = {
            "old-target": {
                "enabled": True,
                "rubise_mobile_device_id": record["device_id"],
                "rubise_profile_id": "profile-1",
                "rubise_installation_id": "install-1",
                "mobile_app_webhook_id": "webhook-registration-1",
                "push_registration_linked": True,
            }
        }
        old_device_id = record["device_id"]
        old_assignment = record["assigned_user_id"]
        old_identity = dict(record["identity_key"])
        old_epoch = record["security_epoch"]
        candidate = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "installation_id": "install-after-legacy-cleanup",
            "platform": "android",
            "app_version": "0.1.0+4",
            "device_name": "Pixel 9",
            "ha_registration_id": "webhook-after-legacy-cleanup",
        }
        challenge = self.protocol.registration_recovery_challenge(
            {
                **candidate,
                "algorithm": "ES256_DER",
                "public_key": identity_public,
            },
            "ha-user-1",
        )
        canonical = base64.b64decode(challenge["challenge"])
        signature = identity_private.sign(canonical, ec.ECDSA(hashes.SHA256()))
        authorization = {
            "challenge_id": challenge["challenge_id"],
            "signature": base64.b64encode(signature).decode("ascii"),
        }
        recovered = await self.protocol.async_recover_registration(
            {**candidate, "authorization": authorization},
            "ha-user-1",
        )

        current = next(iter(self.devices.data["devices"].values()))
        self.assertEqual(old_device_id, recovered["device_id"])
        self.assertEqual(old_assignment, recovered["assigned_user_id"])
        self.assertEqual(old_identity, current["identity_key"])
        self.assertEqual("install-after-legacy-cleanup", current["installation_id"])
        self.assertEqual("webhook-after-legacy-cleanup", current["ha_registration_id"])
        self.assertEqual("0.1.0+4", current["app_version"])
        self.assertEqual(old_epoch + 1, current["security_epoch"])
        self.assertNotIn("widget_action_key", current)
        self.assertNotIn("widget_handle_hash", current)
        self.assertNotIn("action_key", current)
        self.assertNotIn("recovery_key", current)
        self.assertNotIn("notification_action_key", current)
        self.assertIsNone(current["native_target_id"])
        old_target = self.storage.data["notifications"]["devices"]["old-target"]
        self.assertFalse(old_target["enabled"])
        self.assertEqual("replaced", old_target["rubise_mobile_status"])
        self.assertNotIn("rubise_mobile_device_id", old_target)
        self.assertEqual(
            "legacy_identity_to_device_anchor",
            current["replacement_audit"]["migration"],
        )

        with self.assertRaisesRegex(
            protocol_module.MobileProtocolError,
            "registration_recovery_challenge_expired",
        ):
            await self.protocol.async_recover_registration(
                {**candidate, "authorization": authorization},
                "ha-user-1",
            )

        wrong_private = ec.generate_private_key(ec.SECP256R1())
        wrong_public = base64.b64encode(
            wrong_private.public_key().public_bytes(
                serialization.Encoding.DER,
                serialization.PublicFormat.SubjectPublicKeyInfo,
            )
        ).decode("ascii")
        with self.assertRaisesRegex(
            protocol_module.MobileProtocolError,
            "registration_identity_mismatch",
        ):
            self.protocol.registration_recovery_challenge(
                {
                    **candidate,
                    "installation_id": "attacker-installation",
                    "public_key": wrong_public,
                    "algorithm": "ES256_DER",
                },
                "ha-user-1",
            )

    async def _signed_rebind(self):
        private = ec.generate_private_key(ec.SECP256R1())
        public = base64.b64encode(private.public_key().public_bytes(
            serialization.Encoding.DER, serialization.PublicFormat.SubjectPublicKeyInfo,
        )).decode("ascii")
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="device_anchor", algorithm="ES256_DER",
            public_key=public, hardware_backed=True, authentication_required=False,
        )
        candidate = dict(schema_version=1, profile_id="profile-1", installation_id="rebound-installation",
                         platform="android", app_version="1.0.1", device_name="Same phone",
                         ha_registration_id="rebound-webhook")
        challenge = self.protocol.device_anchor_rebind_challenge(
            {**candidate, "algorithm": "ES256_DER", "public_key": public}, "ha-user-1",
        )
        signature = private.sign(base64.b64decode(challenge["challenge"]), ec.ECDSA(hashes.SHA256()))
        return {**candidate, "authorization": {
            "challenge_id": challenge["challenge_id"], "signature": base64.b64encode(signature).decode("ascii"),
        }}

    async def test_signed_rebind_keeps_owner_rules_and_one_durable_commit(self):
        request = await self._signed_rebind()
        old = self.devices.get_by_profile("profile-1")
        record = self.devices.data["devices"][old["device_id"]]
        record["location_reporting"] = {"mode": "interval", "interval_minutes": 5}
        self.storage.data["device_sensor_alerts"] = {"rules": {"mine": {"owner_device_id": old["device_id"]}}}
        before_rules = copy.deepcopy(self.storage.data["device_sensor_alerts"])
        self.storage._config_transaction_lock = asyncio.Lock()
        commits = []
        async def save(**_kwargs):
            transaction = sys.modules[device_module.storage_config_transaction.__module__]
            self.assertTrue(transaction.current_config_transaction(self.storage))
            commits.append(copy.deepcopy(self.storage.data))
        self.storage.save = save
        result = await asyncio.wait_for(self.protocol.async_rebind_registration(request, "ha-user-1"), 0.5)
        self.assertEqual(old["device_id"], result["device_id"])
        self.assertEqual(old["assigned_user_id"], result["assigned_user_id"])
        self.assertEqual(before_rules, self.storage.data["device_sensor_alerts"])
        self.assertEqual({"mode": "interval", "interval_minutes": 5}, record["location_reporting"])
        self.assertEqual(1, len(commits))
        self.assertTrue(commits[0]["mobile_app"]["departure_reconciliation_pending"])
        self.assertEqual(old["device_anchor_key"], record["device_anchor_key"])
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "registration_recovery_challenge_expired"):
            await self.protocol.async_rebind_registration(request, "ha-user-1")

    async def test_signed_rebind_rejects_missing_forged_or_changed_proof_without_mutation(self):
        for fault in ("missing", "forged", "changed"):
            with self.subTest(fault=fault):
                await self.asyncSetUp()
                request = await self._signed_rebind()
                before = copy.deepcopy(self.storage.data)
                if fault == "missing":
                    request.pop("authorization")
                elif fault == "forged":
                    wrong = ec.generate_private_key(ec.SECP256R1())
                    request["authorization"]["signature"] = base64.b64encode(
                        wrong.sign(b"not the issued challenge", ec.ECDSA(hashes.SHA256()))).decode("ascii")
                else:
                    request["installation_id"] = "tampered-installation"
                with self.assertRaises(protocol_module.MobileProtocolError):
                    await self.protocol.async_rebind_registration(request, "ha-user-1")
                self.assertEqual(before, self.storage.data)

    async def test_revocation_while_rebind_waits_for_transaction_is_not_bypassed(self):
        request = await self._signed_rebind()
        self.storage._config_transaction_lock = asyncio.Lock()
        async with self.storage._config_transaction_lock:
            task = asyncio.create_task(self.protocol.async_rebind_registration(request, "ha-user-1"))
            await asyncio.sleep(0)
            old = self.devices.get_by_profile("profile-1")
            self.devices._set_status_in_memory(old["device_id"], "revoked")
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "device_revoked"):
            await task
        self.assertEqual("install-1", self.devices.get_by_profile("profile-1")["installation_id"])

    async def test_cross_user_anchor_proof_creates_review_without_authority(self):
        anchor_private = ec.generate_private_key(ec.SECP256R1())
        anchor_public = base64.b64encode(
            anchor_private.public_key().public_bytes(
                serialization.Encoding.DER,
                serialization.PublicFormat.SubjectPublicKeyInfo,
            )
        ).decode("ascii")
        await self.devices.async_store_key(
            "profile-1",
            "ha-user-1",
            purpose="device_anchor",
            algorithm="ES256_DER",
            public_key=anchor_public,
            hardware_backed=True,
            authentication_required=False,
        )
        candidate = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "installation_id": "candidate-installation",
            "platform": "android",
            "app_version": "0.1.0+13",
            "device_name": "Alice phone",
            "ha_registration_id": "candidate-webhook",
        }
        challenge = self.protocol.device_anchor_rebind_challenge(
            {
                **candidate,
                "algorithm": "ES256_DER",
                "public_key": anchor_public,
            },
            "different-ha-user",
        )
        signature = anchor_private.sign(
            base64.b64decode(challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        with self.assertRaisesRegex(
            protocol_module.MobileProtocolError,
            "device_takeover_review_required",
        ):
            await self.protocol.async_rebind_registration(
                {
                    **candidate,
                    "authorization": {
                        "challenge_id": challenge["challenge_id"],
                        "signature": base64.b64encode(signature).decode("ascii"),
                    },
                },
                "different-ha-user",
            )

        current = next(iter(self.devices.data["devices"].values()))
        self.assertEqual("ha-user-1", current["ha_user_id"])
        self.assertEqual("alice", current["assigned_user_id"])
        self.assertEqual("install-1", current["installation_id"])
        self.assertEqual(
            "different-ha-user",
            current["takeover_request"]["requesting_ha_user_id"],
        )
        self.assertEqual("pending_admin_review", current["takeover_request"]["status"])
        public = self.devices.public_record(current)
        self.assertTrue(public["takeover_pending"])
        self.assertNotIn("takeover_request", public)
        self.assertNotIn("replacement_audit", public)
        panel_row = self.devices.panel_catalog()[0]
        self.assertTrue(panel_row["takeover_pending"])

    async def test_anchor_rebind_challenge_requires_replacement_transport(self):
        await self.devices.async_store_key(
            "profile-1",
            "ha-user-1",
            purpose="device_anchor",
            algorithm="ES256_DER",
            public_key="A" * 80,
            hardware_backed=True,
            authentication_required=False,
        )
        with self.assertRaisesRegex(
            protocol_module.MobileProtocolError, "invalid_ha_registration_id"
        ):
            self.protocol.device_anchor_rebind_challenge(
                {
                    "schema_version": 1,
                    "profile_id": "profile-1",
                    "installation_id": "replacement-installation",
                    "platform": "android",
                    "app_version": "0.1.0+13",
                    "device_name": "Alice phone",
                    "algorithm": "ES256_DER",
                    "public_key": "A" * 80,
                },
                "ha-user-1",
            )

    def test_bootstrap_contains_only_server_authoritative_capabilities(self):
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertEqual("disarmed", snapshot["state"])
        self.assertEqual(["arm_home", "arm_away"], snapshot["supported_actions"])
        self.assertFalse(snapshot["device_policy"]["requires_pin"])
        self.assertTrue(
            self.protocol.negotiate("profile-1", "ha-user-1", [1], "0.1.0")
            ["features"]["sos_incident_v1"]
        )
        self.assertTrue(snapshot["device_policy"]["requires_signed_action"])
        self.assertFalse(snapshot["device_policy"]["pin_fallback_allowed"])
        self.assertEqual(snapshot["alarm_revision"], snapshot["domain_revisions"]["alarm"])
        self.assertEqual(
            1, snapshot["domain_revisions"]["device_policy"]
        )

    def test_snapshot_reports_when_the_alarm_state_last_changed(self):
        # Fixtures without a state machine must not break the snapshot.
        self.assertIsNone(
            self.protocol.bootstrap("profile-1", "ha-user-1")["state_changed_at"]
        )
        changed = datetime(2026, 9, 28, 22, 42, 5, tzinfo=timezone.utc)
        self.alarm.entity_id = "alarm_control_panel.home_alarm"
        self.hass.states = types.SimpleNamespace(
            get=lambda entity_id: types.SimpleNamespace(last_changed=changed)
            if entity_id == "alarm_control_panel.home_alarm"
            else None
        )
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertEqual("2026-09-28T22:42:05.000+00:00", snapshot["state_changed_at"])

    def test_visible_sos_is_display_safe_and_exposes_only_policy_actions(self):
        self.storage.sos_runtime.update(
            {
                "sos_active": True,
                "sos_incident_id": "sos-incident-1",
                "sos_incident_state": "active",
                "sos_profile": "sos",
                "sos_behavior": "standalone_sos",
                "sos_triggered_at": "2026-08-26T12:00:00+00:00",
                "sos_trigger_source": {
                    "label": "Kitchen panic button",
                    "entity_id": "binary_sensor.private_panic",
                },
            }
        )
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        incident = snapshot["sos_incident"]
        self.assertEqual("sos-incident-1", incident["incident_id"])
        self.assertEqual("Kitchen panic button", incident["source_label"])
        self.assertEqual(
            ["sos_acknowledge", "sos_clear"],
            incident["supported_actions"],
        )
        self.assertFalse(
            incident["action_requires_pin"]["sos_acknowledge"]
        )
        self.assertFalse(incident["action_requires_pin"]["sos_clear"])
        # The app has its own translated SOS labels; a label here would replace them.
        self.assertIn("sos_clear", snapshot["supported_actions"])
        self.assertNotIn("sos_acknowledge", snapshot["action_labels"])
        self.assertNotIn("sos_clear", snapshot["action_labels"])
        self.assertNotIn("entity_id", repr(incident))
        self.assertNotIn("behavior", repr(incident))

    def test_duress_is_absent_from_live_snapshot(self):
        self.storage.sos_runtime.update(
            {
                "sos_active": True,
                "sos_incident_id": "duress-secret",
                "sos_incident_state": "active",
                "sos_profile": "duress",
                "sos_behavior": "silent_duress",
                "sos_triggered_at": "2026-08-26T12:00:00+00:00",
                "sos_trigger_source": {"label": "Private source"},
            }
        )
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertIsNone(snapshot["sos_incident"])
        self.assertNotIn("sos_acknowledge", snapshot["supported_actions"])
        self.assertNotIn("duress-secret", repr(snapshot))

    async def test_personal_sos_rejects_pin_authorization_without_fallback(self):
        self.storage.sos_runtime.update(
            {
                "sos_active": True,
                "sos_incident_id": "sos-surface-pin",
                "sos_incident_state": "active",
                "sos_profile": "sos",
                "sos_behavior": "standalone_sos",
                "sos_triggered_at": "2026-08-26T12:00:00+00:00",
            }
        )
        base = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "server_generation": self.devices.server_generation,
            "alarm_revision": 0,
            "action": "sos_acknowledge",
        }
        rejected = await self.protocol.async_command(
            {
                **base,
                "command_id": "sos-pin-bad",
                "idempotency_key": "sos-pin-bad-idem",
                "authorization": {"method": "pin", "pin": "000000"},
            },
            "ha-user-1",
        )
        self.assertEqual("authorization_method_not_allowed", rejected["reason"])
        self.assertEqual([], self.alarm.sos_controls)

    async def test_shared_panel_sos_survives_revision_bump_from_its_own_pin_check(self):
        # Verifying the PIN records a successful authentication, which the
        # real alarm publishes as an update and so advances the revision.
        # That must not make the command that caused it look stale.
        self._use_shared_interface()
        self.storage.sos_runtime.update(
            {
                "sos_active": True,
                "sos_incident_id": "sos-own-bump",
                "sos_incident_state": "active",
                "sos_profile": "sos",
                "sos_behavior": "standalone_sos",
                "sos_triggered_at": "2026-08-26T12:00:00+00:00",
            }
        )
        authenticate = self.alarm._authenticate_code

        async def authenticate_and_publish(pin, action):
            user = await authenticate(pin, action)
            self.protocol._revision += 1
            return user

        original_control = self.alarm._handle_card_sos_incident_command

        async def control_that_checks_after_authenticating(action, pin, **kwargs):
            self.protocol._revision += 1
            return await original_control(action, pin, **kwargs)

        self.alarm._authenticate_code = authenticate_and_publish
        for action, handler, command_id in (
            ("sos_acknowledge", original_control, "sos-own-bump-ack"),
            ("sos_clear", control_that_checks_after_authenticating, "sos-own-bump-clear"),
        ):
            with self.subTest(action=action):
                self.alarm._handle_card_sos_incident_command = handler
                result = await self.protocol.async_command(
                    {
                        "schema_version": 1,
                        "command_id": command_id,
                        "idempotency_key": command_id + "-idem",
                        "profile_id": "profile-1",
                        "server_generation": self.devices.server_generation,
                        "alarm_revision": self.protocol._revision,
                        "action": action,
                        "authorization": {"method": "pin", "pin": "123456"},
                    },
                    "ha-user-1",
                )
                self.assertEqual("completed", result["status"], result)

    async def test_shared_panel_sos_rejects_external_credential_session(self):
        self._use_shared_interface()
        self.storage.sos_runtime.update(
            {
                "sos_active": True,
                "sos_incident_id": "sos-external-reader",
                "sos_incident_state": "active",
                "sos_profile": "sos",
                "sos_behavior": "standalone_sos",
                "sos_triggered_at": "2026-08-26T12:00:00+00:00",
            }
        )
        rejected = await self.protocol.async_command(
            {
                "schema_version": 1,
                "command_id": "sos-external-reader",
                "idempotency_key": "sos-external-reader-idem",
                "profile_id": "profile-1",
                "server_generation": self.devices.server_generation,
                "alarm_revision": 0,
                "action": "sos_acknowledge",
                "authorization": {"method": "credential_session"},
            },
            "ha-user-1",
        )
        self.assertEqual("rejected", rejected["status"])
        self.assertEqual("authorization_method_not_allowed", rejected["reason"])
        self.assertEqual([], self.alarm.sos_controls)

    async def test_sos_clear_requires_pin_and_is_idempotent(self):
        self._use_shared_interface()
        self.storage.sos_runtime.update(
            {
                "sos_active": True,
                "sos_incident_id": "sos-incident-2",
                "sos_incident_state": "active",
                "sos_profile": "sos",
                "sos_behavior": "standalone_sos",
                "sos_triggered_at": "2026-08-26T12:00:00+00:00",
            }
        )
        base = {
            "schema_version": 1,
            "command_id": "sos-command-1",
            "idempotency_key": "sos-idem-1",
            "profile_id": "profile-1",
            "server_generation": self.devices.server_generation,
            "alarm_revision": 0,
            "action": "sos_clear",
        }
        rejected = await self.protocol.async_command(
            {
                **base,
                "authorization": {
                    "method": "signature",
                    "challenge_id": "not-used",
                    "signature": "not-used",
                },
            },
            "ha-user-1",
        )
        self.assertEqual("authorization_method_not_allowed", rejected["reason"])
        self.assertEqual([], self.alarm.sos_controls)

        authorized = {
            **base,
            "authorization": {"method": "pin", "pin": "123456"},
        }
        first = await self.protocol.async_command(authorized, "ha-user-1")
        duplicate = await self.protocol.async_command(authorized, "ha-user-1")
        self.assertEqual("completed", first["status"])
        self.assertEqual(first, duplicate)
        self.assertEqual(1, len(self.alarm.sos_controls))
    async def test_notification_test_is_self_only_idempotent_and_rate_limited(self):
        calls = []

        def resolve(record):
            self.assertEqual(
                "webhook-registration-1",
                record["ha_registration_id"],
            )
            return "mobile_app_alice_phone"

        async def send(target_id, context):
            calls.append((target_id, dict(context)))
            return {
                "target_ids": {target_id},
                "report": {
                    "accepted": True,
                    "delivery_id": "delivery-test-1",
                },
            }

        self.hass.data["home_alarm"]["mobile_notification_target_resolver"] = (
            resolve
        )
        self.hass.data["home_alarm"]["mobile_notification_test_sender"] = send
        message = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "request_id": "request-1",
            "idempotency_key": "idempotency-1",
        }

        first = await self.protocol.async_test_notification(
            message,
            "ha-user-1",
        )
        duplicate = await self.protocol.async_test_notification(
            message,
            "ha-user-1",
        )

        self.assertEqual(first, duplicate)
        self.assertEqual("submitted", first["status"])
        self.assertEqual("delivery-test-1", first["delivery_id"])
        self.assertEqual(1, len(calls))
        self.assertEqual("mobile_app_alice_phone", calls[0][0])
        self.assertNotIn("webhook-registration-1", repr(calls[0][1]))
        with self.assertRaisesRegex(
            protocol_module.MobileProtocolError,
            "notification_test_rate_limited",
        ):
            await self.protocol.async_test_notification(
                {
                    **message,
                    "request_id": "request-2",
                    "idempotency_key": "idempotency-2",
                },
                "ha-user-1",
            )

    async def test_slow_notification_test_never_occupies_alarm_command_lock(self):
        started, release = asyncio.Event(), asyncio.Event()

        async def sender(target, context):
            started.set()
            await release.wait()
            return {"target_ids": {target}, "report": {"accepted": True}}

        self.hass.data["home_alarm"]["mobile_notification_target_resolver"] = lambda record: "self-only"
        self.hass.data["home_alarm"]["mobile_notification_test_sender"] = sender
        pending = asyncio.create_task(self.protocol.async_test_notification({
            "schema_version": 1, "profile_id": "profile-1", "request_id": "test-request",
            "idempotency_key": "test-idempotency"}, "ha-user-1"))
        try:
            await asyncio.wait_for(started.wait(), timeout=1)
            await asyncio.wait_for(self.protocol._command_lock.acquire(), timeout=0.1)
            self.protocol._command_lock.release()
        finally:
            release.set()
            await pending

    async def test_notification_test_fails_closed_without_exact_target(self):
        self.hass.data["home_alarm"][
            "mobile_notification_target_resolver"
        ] = lambda _record: None
        with self.assertRaisesRegex(
            protocol_module.MobileProtocolError,
            "notification_target_unavailable",
        ):
            await self.protocol.async_test_notification(
                {
                    "schema_version": 1,
                    "profile_id": "profile-1",
                    "request_id": "request-1",
                    "idempotency_key": "idempotency-1",
                },
                "ha-user-1",
            )

    async def test_cloud_notification_test_is_explicit_reserved_and_targeted(self):
        calls = []

        class Bridge:
            async def reserve_cloud_test(self, profile, device, mode):
                calls.append(("reserve", profile, device, mode))
                return 9

        self.protocol._native_delivery_bridge = Bridge()
        self.hass.data["home_alarm"]["mobile_notification_target_resolver"] = (
            lambda _record: "mobile_app_alice_phone"
        )

        async def send(target_id, context):
            calls.append(("send", target_id, dict(context)))
            return {"target_ids": {target_id}, "report": {
                "accepted": True, "delivery_id": "cloud-test-delivery"}}

        self.hass.data["home_alarm"]["mobile_notification_test_sender"] = send
        result = await self.protocol.async_test_notification({
            "schema_version": 1, "profile_id": "profile-1",
            "request_id": "cloud-request-1", "idempotency_key": "cloud-idempotency-1",
            "mode": "critical_content",
        }, "ha-user-1")

        device_id = self.devices.require_for_connection(
            "profile-1", "ha-user-1"
        )["device_id"]
        self.assertEqual(
            ("reserve", "profile-1", device_id, "critical_content"), calls[0]
        )
        self.assertEqual("critical_content", calls[1][2]["cloud_test_mode"])
        self.assertEqual(9, result["cloud_tests_remaining"])
        self.assertEqual("critical_content", result["mode"])

    def test_configured_mode_labels_follow_only_enabled_server_actions(self):
        self.storage.data["modes"]["armed_custom_bypass"] = {
            "enabled": True,
            "label": "Perimeter only",
        }
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertEqual(
            ["arm_home", "arm_away", "arm_custom_bypass"],
            snapshot["supported_actions"],
        )
        self.assertEqual(
            {
                "arm_home": "Home",
                "arm_away": "Away",
                "arm_custom_bypass": "Perimeter only",
            },
            snapshot["action_labels"],
        )

        self.alarm.alarm_state = "armed_custom_bypass"
        self.alarm._mode = "armed_custom_bypass"
        armed = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertEqual("Perimeter only", armed["mode_label"])
        self.assertEqual(["disarm"], armed["supported_actions"])
        self.assertEqual({}, armed["action_labels"])

    def test_active_incident_context_is_display_safe_and_authorized(self):
        self.alarm.alarm_state = "triggered"
        self.alarm._alarm_incident_id = "incident-1"
        self.alarm._trigger_started_at = datetime(
            2026, 8, 16, 12, 34, 56, tzinfo=timezone.utc
        )
        self.alarm._trigger_initial_sensor_data = {
            "sensor_name": "Front door",
            "sensor_id": "binary_sensor.private_front_door",
            "zone_name": "Entrance",
            "notification_secret": "must-not-leak",
        }

        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")

        self.assertEqual(
            {
                "sensor_name": "Front door",
                "zone_name": "Entrance",
                "occurred_at": "2026-08-16T12:34:56+00:00",
            },
            snapshot["incident_context"],
        )
        self.assertNotIn("binary_sensor.private_front_door", repr(snapshot))
        self.assertNotIn("must-not-leak", repr(snapshot))

    def test_incident_context_is_omitted_when_assigned_user_is_not_authorized(self):
        self.alarm.alarm_state = "triggered"
        self.alarm._trigger_started_at = datetime.now(timezone.utc)
        self.alarm._trigger_initial_sensor_data = {
            "sensor_name": "Front door",
            "sensor_id": "binary_sensor.front_door",
        }
        self.storage.data["users"][0]["enabled"] = False

        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")

        self.assertIsNone(snapshot["incident_context"])

    def test_incident_context_never_names_an_sos_or_duress_source(self):
        self.alarm.alarm_state = "triggered"
        self.alarm._alarm_incident_id = "incident-1"
        self.alarm._trigger_started_at = datetime.now(timezone.utc)
        self.alarm._trigger_initial_sensor_data = {
            "sensor_name": "SOS / Duress",
            "sensor_id": "",
            "zone_name": None,
        }

        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")

        self.assertIsNone(snapshot["incident_context"])
        self.assertNotIn("Duress", repr(snapshot.get("incident_context")))

    def test_alarm_panel_is_told_which_sensor_started_the_alarm(self):
        self.alarm._trigger_started_at = datetime(
            2026, 8, 16, 12, 34, 56, tzinfo=timezone.utc
        )
        self.alarm._trigger_initial_sensor_data = {
            "sensor_name": "Back door",
            "sensor_id": "binary_sensor.back_door",
            "zone_name": "Ground floor",
        }
        record = next(iter(self.devices.data["devices"].values()))
        record["usage_profile"] = "shared_alarm_interface"
        record["assigned_user_id"] = None

        # A panel acts as nobody, but the household at the wall needs the cause.
        context = self.protocol._incident_context(record, None, "triggered")
        self.assertEqual("Back door", context["sensor_name"])
        self.assertEqual("Ground floor", context["zone_name"])
        self.assertIsNone(self.protocol._incident_context(record, None, "armed_away"))

        # A panel whose role change awaits approval is paused.
        record["role_request"] = {"status": "pending_approval"}
        self.assertIsNone(self.protocol._incident_context(record, None, "triggered"))
        record.pop("role_request")

        # SOS and duress stay unnamed on panels too.
        self.alarm._trigger_initial_sensor_data = {
            "sensor_name": "SOS / Duress", "sensor_id": ""}
        self.assertIsNone(self.protocol._incident_context(record, None, "triggered"))

        # Notification Only still needs its person.
        self.alarm._trigger_initial_sensor_data = {
            "sensor_name": "Back door", "sensor_id": "binary_sensor.back_door"}
        record["usage_profile"] = "notification_only"
        self.assertIsNone(self.protocol._incident_context(record, None, "triggered"))

    def test_diagnostics_are_allowlisted_and_exclude_sensitive_values(self):
        private = self.devices.data["devices"][next(iter(self.devices.data["devices"]))]
        private["identity_key"] = {"public_key": "SECRET-PUBLIC-KEY"}
        private["action_key"] = {"public_key": "SECRET-ACTION-KEY"}
        private["webhook_secret"] = "SECRET-WEBHOOK"
        self.storage.data["sensor_manager"] = {
            "recipes": {"smart_arm_triggers": {"location_aware_arming": {
                "enabled": True,
                "profiles": [{
                    "assigned_user_id": "alice",
                    "enabled": True,
                    "entities": ["device_tracker.secret_phone"],
                    "latitude": 38.7223,
                    "longitude": -9.1393,
                }]
            }}}
        }
        self.hass.data["home_alarm"]["mobile_tracker_resolver"] = (
            lambda installation_id, webhook_id: "device_tracker.secret_phone"
            if installation_id == "install-1"
            and webhook_id == "webhook-registration-1"
            else None
        )
        report = self.protocol.diagnostics("profile-1", "ha-user-1")
        self.assertEqual(1, report["schema_version"])
        self.assertTrue(report["device"]["identity_key_ready"])
        self.assertTrue(report["device"]["action_key_ready"])
        self.assertTrue(report["phone_departure"]["tracker_selected"])
        self.assertTrue(
            report["phone_departure"]["dedicated_tracker_registered"]
        )
        self.assertTrue(
            report["phone_departure"]["dedicated_tracker_selected"]
        )
        encoded = repr(report)
        for forbidden in (
            "SECRET-PUBLIC-KEY", "SECRET-ACTION-KEY", "SECRET-WEBHOOK",
            "device_tracker.secret_phone", "webhook-registration-1",
            "38.7223", "-9.1393", "alice", "ha-user-1",
        ):
            self.assertNotIn(forbidden, encoded)

    def test_arming_check_reports_open_sensors_under_confirm_policy(self):
        self.alarm._open_sensor_check = lambda mode: {
            "open": [{"sensor_id": "front_door", "name": "Front Door", "zone": "Entrance", "state": "open"}],
            "unavailable": [{"sensor_id": "shed", "name": "Shed Door", "zone": None, "state": "unavailable"}],
            "allowed_open": [{"sensor_id": "window", "name": "Window", "zone": None, "state": "open"}],
        } if mode == "armed_away" else {"open": [], "unavailable": [], "allowed_open": []}
        self.alarm._arming_policy = lambda: {"open_sensor_prompt": "confirm", "open_sensor_armed": "bypass"}
        result = self.protocol.arming_check("profile-1", "ha-user-1", "arm_away")
        self.assertTrue(result["confirm_required"])
        self.assertEqual("bypass", result["armed_policy"])
        self.assertEqual(["Front Door", "Shed Door"], [s["name"] for s in result["sensors"]])
        self.assertFalse(
            self.protocol.arming_check("profile-1", "ha-user-1", "arm_home")["confirm_required"]
        )
        self.alarm._arming_policy = lambda: {"open_sensor_prompt": "warn", "open_sensor_armed": "bypass"}
        self.assertFalse(
            self.protocol.arming_check("profile-1", "ha-user-1", "arm_away")["confirm_required"]
        )

    def test_arming_check_is_for_arm_actions_by_the_profile_owner(self):
        self.alarm._open_sensor_check = lambda mode: {"open": [], "unavailable": [], "allowed_open": []}
        self.alarm._arming_policy = lambda: {"open_sensor_prompt": "confirm", "open_sensor_armed": "bypass"}
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "unsupported_action"):
            self.protocol.arming_check("profile-1", "ha-user-1", "disarm")
        with self.assertRaises(device_module.MobileDeviceError):
            self.protocol.arming_check("profile-1", "different-ha-user", "arm_away")

    def test_diagnostics_require_the_authenticated_profile_owner(self):
        with self.assertRaises(device_module.MobileDeviceError):
            self.protocol.diagnostics("profile-1", "different-ha-user")

    def test_tracker_ownership_requires_one_exact_enabled_registry_match(self):
        config = types.SimpleNamespace(
            entry_id="entry-1",
            data={"device_id": "install-1", "webhook_id": "hook-1"},
        )
        tracker = types.SimpleNamespace(
            config_entry_id="entry-1",
            platform="mobile_app",
            entity_id="device_tracker.private_name",
            unique_id="install-1",
            disabled_by=None,
        )
        resolve = protocol_module._exact_mobile_tracker
        self.assertEqual(
            "device_tracker.private_name",
            resolve("install-1", "hook-1", [config], [tracker]),
        )
        self.assertIsNone(
            resolve("install-1", "wrong-hook", [config], [tracker])
        )
        self.assertIsNone(
            resolve("install-1", "hook-1", [config, config], [tracker])
        )
        self.assertIsNone(
            resolve("install-1", "hook-1", [config], [tracker, tracker])
        )
        disabled = types.SimpleNamespace(**{**tracker.__dict__, "disabled_by": "user"})
        self.assertIsNone(
            resolve("install-1", "hook-1", [config], [disabled])
        )

    def test_subscription_emits_explicit_ordered_alarm_patch(self):
        connection = _Connection()
        self.protocol.subscribe(connection, 17, "profile-1", "ha-user-1")
        self.protocol._handle_alarm_update(None)
        subscription_id, event = connection.events[0]
        self.assertEqual(17, subscription_id)
        self.assertEqual("rubise_mobile_patch_v1", event["schema"])
        self.assertEqual("patch", event["event_type"])
        patch = event["patch"]
        self.assertEqual("alarm", patch["domain"])
        self.assertEqual("replace", patch["operation"])
        self.assertEqual(0, patch["base_revision"])
        self.assertEqual(1, patch["revision"])
        self.assertEqual(
            {
                "state",
                "mode",
                "mode_label",
                "deadline",
                "incident_id",
                "incident_context",
                "sos_incident",
                "panel_siren",
                "changed_by",
                "observed_at",
                "supported_actions",
                "action_labels",
                "device_policy",
            },
            set(patch["data"]),
        )

    async def test_sensor_activity_adds_bounded_feed_invalidation_event(self):
        connection = _Connection()
        self.protocol.subscribe(connection, 27, "profile-1", "ha-user-1")
        event = types.SimpleNamespace(data={"reason": "sensor_activity"})

        self.protocol._handle_alarm_update(event)
        await _wait_for(lambda: len(connection.events) == 2)

        self.assertEqual(2, len(connection.events))
        subscription_id, invalidation = connection.events[1]
        self.assertEqual(27, subscription_id)
        self.assertEqual(
            "rubise_mobile_feed_invalidation_v1", invalidation["schema"]
        )
        self.assertEqual("feed_invalidated", invalidation["event_type"])
        self.assertEqual(["activity"], invalidation["feeds"])
        self.assertNotIn("items", invalidation)

    async def test_a_signed_out_phone_is_not_a_fault_and_the_others_still_hear(self):
        signed_out, other = _Connection(), _Connection()
        self.protocol.subscribe(signed_out, 7, "profile-1", "ha-user-1")
        self.protocol.subscribe(signed_out, 8, "profile-1", "ha-user-1")
        self.protocol.subscribe(other, 9, "profile-1", "ha-user-1")

        def require(connection, *, profile_id):
            if connection is signed_out:
                raise device_module.MobileDeviceError("profile_session_invalid")

        self.hass.data["home_alarm"]["profile_auth"] = types.SimpleNamespace(require_connection=require)
        with self.assertNoLogs(protocol_module._LOGGER, "WARNING"):
            self.protocol._handle_feed_invalidation(types.SimpleNamespace(data={"feeds": ["activity"]}))
            await _wait_for(lambda: bool(other.events))
        self.assertEqual("feed_invalidated", other.events[-1][1]["event_type"])
        self.assertNotIn("feed_invalidated", [row[1]["event_type"] for row in signed_out.events])
        self.assertNotIn(signed_out, self.protocol._subscriptions)

    async def test_notification_invalidations_are_bounded_and_coalesced(self):
        connection = _Connection()
        self.protocol.subscribe(connection, 29, "profile-1", "ha-user-1")

        self.protocol._handle_feed_invalidation(
            types.SimpleNamespace(data={"feeds": ["notifications", "unknown"]})
        )
        self.protocol._handle_feed_invalidation(
            types.SimpleNamespace(data={"feeds": ["activity", "notifications"]})
        )
        await _wait_for(lambda: bool(connection.events))

        self.assertEqual(1, len(connection.events))
        subscription_id, invalidation = connection.events[0]
        self.assertEqual(29, subscription_id)
        self.assertEqual("feed_invalidated", invalidation["event_type"])
        self.assertEqual(["activity", "notifications"], invalidation["feeds"])
        self.assertNotIn("unknown", invalidation["feeds"])
        self.assertNotIn("items", invalidation)

    async def test_feed_invalidation_from_executor_returns_to_ha_loop(self):
        connection = _Connection()
        self.protocol.subscribe(connection, 33, "profile-1", "ha-user-1")
        await self.protocol.async_setup()

        await asyncio.to_thread(
            self.protocol._queue_feed_invalidation, {"notifications"}
        )
        await _wait_for(lambda: bool(connection.events))

        self.assertEqual(1, len(connection.events))
        self.assertEqual(["notifications"], connection.events[0][1]["feeds"])
        await self.protocol.async_teardown()

    async def test_failed_subscriber_does_not_block_feed_invalidation_fanout(self):
        failing = _FailingConnection()
        healthy = _Connection()
        self.protocol.subscribe(failing, 30, "profile-1", "ha-user-1")
        self.protocol.subscribe(healthy, 31, "profile-1", "ha-user-1")

        with self.assertLogs(protocol_module._LOGGER, level="WARNING"):
            self.protocol._handle_feed_invalidation(
                types.SimpleNamespace(data={"feeds": ["notifications"]})
            )
            await _wait_for(lambda: bool(healthy.events))

        self.assertEqual(1, len(healthy.events))
        self.assertEqual(["notifications"], healthy.events[0][1]["feeds"])

    async def test_invalidation_queued_during_fanout_is_flushed(self):
        connection = _ReentrantConnection(
            lambda: self.protocol._queue_feed_invalidation({"activity"})
        )
        self.protocol.subscribe(connection, 32, "profile-1", "ha-user-1")

        self.protocol._handle_feed_invalidation(
            types.SimpleNamespace(data={"feeds": ["notifications"]})
        )
        await _wait_for(lambda: len(connection.events) == 2)

        self.assertEqual(2, len(connection.events))
        self.assertEqual(["notifications"], connection.events[0][1]["feeds"])
        self.assertEqual(["activity"], connection.events[1][1]["feeds"])

    def test_unrelated_alarm_update_does_not_invalidate_feed(self):
        connection = _Connection()
        self.protocol.subscribe(connection, 28, "profile-1", "ha-user-1")
        event = types.SimpleNamespace(data={"reason": "deadline_tick"})

        self.protocol._handle_alarm_update(event)

        self.assertEqual(1, len(connection.events))
        self.assertEqual("patch", connection.events[0][1]["event_type"])

    def test_alarm_patch_carries_open_sensor_count_beside_its_strict_data(self):
        connection = _Connection()
        self.protocol.subscribe(connection, 29, "profile-1", "ha-user-1")
        self.alarm.alarm_state = "armed_away"
        self.alarm._open_sensor_bypass = lambda: [{"sensor_id": "door"}]
        self.protocol._handle_alarm_update(types.SimpleNamespace(data={"reason": "open_sensor_closed"}))
        patch = connection.events[0][1]["patch"]
        self.assertEqual(1, patch["open_sensor_count"])
        # Older apps reject unknown keys inside data.
        self.assertNotIn("open_sensor_count", patch["data"])

    def test_incident_revision_advances_only_when_incident_changes(self):
        connection = _Connection()
        self.protocol.subscribe(connection, 18, "profile-1", "ha-user-1")
        self.protocol._handle_alarm_update(None)
        self.assertEqual(["alarm"], [
            event["patch"]["domain"] for _subscription, event in connection.events
        ])
        connection.events.clear()
        self.alarm._alarm_incident_id = "incident-1"
        self.protocol._handle_alarm_update(None)
        patches = [event["patch"] for _subscription, event in connection.events]
        self.assertEqual(["alarm", "incident"], [
            patch["domain"] for patch in patches
        ])
        self.assertEqual(0, patches[1]["base_revision"])
        self.assertEqual(1, patches[1]["revision"])
        self.assertEqual(
            {"active": True, "incident_id": "incident-1"},
            patches[1]["data"],
        )

    def test_spontaneous_sos_emits_authoritative_alarm_and_incident_patches(self):
        connection = _Connection()
        self.protocol.subscribe(connection, 20, "profile-1", "ha-user-1")
        self.storage.sos_runtime.update(
            {
                "sos_active": True,
                "sos_incident_id": "sos-live-1",
                "sos_incident_state": "active",
                "sos_profile": "sos",
                "sos_behavior": "standalone_sos",
                "sos_triggered_at": "2026-08-26T12:00:00+00:00",
            }
        )
        self.protocol._handle_alarm_update(None)
        patches = [
            event["patch"] for _subscription, event in connection.events
        ]
        self.assertEqual(["alarm", "incident"], [
            patch["domain"] for patch in patches
        ])
        self.assertEqual(
            "sos-live-1",
            patches[0]["data"]["sos_incident"]["incident_id"],
        )
        self.assertEqual(
            {"active": True, "incident_id": None},
            patches[1]["data"],
        )

        connection.events.clear()
        self.storage.sos_runtime.update(
            {
                "sos_incident_id": "duress-live-secret",
                "sos_profile": "duress",
                "sos_behavior": "silent_duress",
            }
        )
        self.protocol._handle_alarm_update(None)
        alarm_patch = connection.events[0][1]["patch"]
        self.assertIsNone(alarm_patch["data"]["sos_incident"])
        self.assertNotIn("duress-live-secret", repr(alarm_patch))
    def test_config_policy_changes_revoke_panels_even_without_subscribers(self):
        service = Mock()
        self.protocol._rubise_panel_access = service
        for domain in ("users", "ui_panels"):
            self.protocol._handle_config_update({"domains": [domain]})
        self.assertEqual(service.policy_changed.call_count, 2)
        self.protocol._handle_config_update({"domains": ["history"]})
        self.assertEqual(service.policy_changed.call_count, 2)

    def test_config_domains_emit_independent_patches(self):
        self.storage.panel_sync = {
            "revision": 4,
            "domain_revisions": {"notifications": 2},
        }
        connection = _Connection()
        self.protocol.subscribe(connection, 19, "profile-1", "ha-user-1")
        self.storage.panel_sync = {
            "revision": 5,
            "domain_revisions": {"notifications": 3},
        }
        self.protocol._handle_config_update({
            "revision": 5,
            "domains": ["notifications"],
            "domain_revisions": {"notifications": 3},
        })
        notification = connection.events[-1][1]["patch"]
        self.assertEqual("notification", notification["domain"])
        self.assertEqual(2, notification["base_revision"])
        self.assertEqual(3, notification["revision"])
        self.assertEqual({"invalidated": True}, notification["data"])

        for domain in ("system", "history", "users", "ui_panels"):
            connection.events.clear()
            self.protocol._handle_config_update({
                "revision": 6,
                "domains": [domain],
                "domain_revisions": {"notifications": 3},
            })
            self.assertEqual(1, len(connection.events), domain)
            snapshot = connection.events[0][1]
            self.assertEqual("snapshot", snapshot["event_type"])
            self.assertIn("panel_access", snapshot["snapshot"]["device_policy"])

        private = self.devices.data["devices"][
            next(iter(self.devices.data["devices"]))
        ]
        private["security_epoch"] += 1
        self.protocol._handle_config_update({
            "revision": 7,
            "domains": ["system"],
            "domain_revisions": {"notifications": 3},
        })
        device = connection.events[-1][1]
        self.assertEqual("snapshot", device["event_type"])
        self.assertEqual("rubise_mobile_snapshot_v1", device["schema"])
        self.assertEqual(
            private["security_epoch"],
            device["snapshot"]["domain_revisions"]["device_policy"],
        )

        connection.events.clear()
        self.protocol._handle_config_update({
            "revision": 8,
            "domains": ["recipes"],
            "domain_revisions": {"notifications": 3},
        })
        sensor = connection.events[-1][1]["patch"]
        self.assertEqual("sensor_policy", sensor["domain"])
        self.assertEqual(
            {"location_allowed": True, "health_only": False},
            sensor["data"],
        )

    def test_assignment_update_replaces_policy_and_actions_atomically(self):
        private = self.devices.data["devices"][
            next(iter(self.devices.data["devices"]))
        ]
        private["status"] = "pending"
        private["assigned_user_id"] = None
        connection = _Connection()
        self.protocol.subscribe(connection, 34, "profile-1", "ha-user-1")

        before = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertIsNone(before["device_policy"]["assigned_user_id"])
        self.assertEqual([], before["supported_actions"])

        self.devices.assign_in_memory(
            private["device_id"],
            assigned_user_id="alice",
            usage_profile="personal",
        )
        self.protocol._handle_config_update({
            "revision": 9,
            "domains": ["mobile_app", "users"],
            "domain_revisions": {"notifications": 0},
        })

        subscription_id, event = connection.events[-1]
        self.assertEqual(34, subscription_id)
        self.assertEqual("snapshot", event["event_type"])
        snapshot = event["snapshot"]
        self.assertEqual("alice", snapshot["device_policy"]["assigned_user_id"])
        self.assertTrue(snapshot["device_policy"]["can_operate"])
        self.assertEqual(["arm_home", "arm_away"], snapshot["supported_actions"])

    def test_broken_config_subscriber_does_not_block_assignment_snapshot(self):
        private = self.devices.data["devices"][
            next(iter(self.devices.data["devices"]))
        ]
        failing = _FailingConnection()
        healthy = _Connection()
        self.protocol.subscribe(failing, 35, "profile-1", "ha-user-1")
        self.protocol.subscribe(healthy, 36, "profile-1", "ha-user-1")

        private["security_epoch"] += 1
        self.protocol._handle_config_update({
            "revision": 10,
            "domains": ["mobile_app"],
            "domain_revisions": {"notifications": 0},
        })

        self.assertEqual(1, len(healthy.events))
        self.assertEqual("snapshot", healthy.events[0][1]["event_type"])
        self.assertEqual(
            private["security_epoch"],
            healthy.events[0][1]["snapshot"]["domain_revisions"]["device_policy"],
        )

    async def test_pin_command_is_at_most_once_for_an_idempotency_key(self):
        self._use_shared_interface()
        command = {
            "schema_version": 1,
            "command_id": "command-1",
            "idempotency_key": "idem-1",
            "profile_id": "profile-1",
            "server_generation": self.devices.server_generation,
            "alarm_revision": 0,
            "action": "arm_home",
            "authorization": {"method": "pin", "pin": "123456"},
        }
        first = await self.protocol.async_command(command, "ha-user-1")
        second = await self.protocol.async_command(command, "ha-user-1")
        self.assertEqual("completed", first["status"])
        self.assertEqual(first, second)
        self.assertEqual(1, len(self.alarm.executions))

    async def test_personal_session_arm_is_fast_and_device_bound(self):
        command = {
            "schema_version": 1,
            "command_id": "session-arm-1",
            "idempotency_key": "session-arm-idem-1",
            "profile_id": "profile-1",
            "server_generation": self.devices.server_generation,
            "alarm_revision": 0,
            "action": "arm_home",
            "authorization": {"method": "session"},
        }
        result = await self.protocol.async_command(command, "ha-user-1")

        self.assertEqual("completed", result["status"])
        self.assertEqual(1, len(self.alarm.executions))
        action, user_id, method, context = self.alarm.executions[0]
        self.assertEqual("arm_home", action)
        self.assertEqual("alice", user_id)
        self.assertEqual("mobile_app_session", method)
        self.assertEqual("rubise_mobile_app", context["source"])

    async def test_mobile_command_ledger_is_durable_even_with_save_scheduler(self):
        scheduled = []
        self.storage.schedule_save = lambda **kwargs: scheduled.append(kwargs)
        self.storage.save_count = 0

        result = await self.protocol.async_command(
            {
                "schema_version": protocol_module.PROTOCOL_VERSION,
                "command_id": "session-arm-coalesced-1",
                "idempotency_key": "session-arm-coalesced-idem-1",
                "profile_id": "profile-1",
                "server_generation": self.devices.server_generation,
                "alarm_revision": self.protocol._revision,
                "action": "arm_home",
                "created_at": datetime.now(timezone.utc).isoformat(),
                "authorization": {"method": "session"},
            },
            "ha-user-1",
        )

        self.assertEqual("completed", result["status"])
        self.assertEqual(2, self.storage.save_count)
        self.assertEqual([], scheduled)

    async def test_personal_session_cannot_disarm(self):
        result = await self.protocol.async_command(
            {
                "schema_version": 1,
                "command_id": "session-disarm-1",
                "idempotency_key": "session-disarm-idem-1",
                "profile_id": "profile-1",
                "server_generation": self.devices.server_generation,
                "alarm_revision": 0,
                "action": "disarm",
                "authorization": {"method": "session"},
            },
            "ha-user-1",
        )

        self.assertEqual("rejected", result["status"])
        self.assertEqual("authorization_method_not_allowed", result["reason"])
        self.assertEqual([], self.alarm.executions)

    async def test_busy_alarm_rejects_without_late_execution(self):
        async def busy_action(*_args, **_kwargs):
            raise TimeoutError

        self.alarm.async_execute_authenticated_action = busy_action
        result = await self.protocol.async_command(
            {
                "schema_version": 1,
                "command_id": "session-busy-1",
                "idempotency_key": "session-busy-idem-1",
                "profile_id": "profile-1",
                "server_generation": self.devices.server_generation,
                "alarm_revision": 0,
                "action": "arm_home",
                "authorization": {"method": "session"},
            },
            "ha-user-1",
        )

        self.assertEqual("rejected", result["status"])
        self.assertEqual("server_busy", result["reason"])
        self.assertEqual([], self.alarm.executions)

    async def test_busy_command_queue_is_bounded_before_execution(self):
        await self.protocol._command_lock.acquire()
        try:
            result = await self.protocol.async_command(
                {
                    "schema_version": 1,
                    "command_id": "session-queue-busy-1",
                    "idempotency_key": "session-queue-busy-idem-1",
                    "profile_id": "profile-1",
                    "server_generation": self.devices.server_generation,
                    "alarm_revision": 0,
                    "action": "arm_home",
                    "authorization": {"method": "session"},
                },
                "ha-user-1",
            )
        finally:
            self.protocol._command_lock.release()

        self.assertEqual("rejected", result["status"])
        self.assertEqual("server_busy", result["reason"])
        self.assertEqual([], self.alarm.executions)

    async def test_pin_lockout_returns_bounded_authoritative_retry_after(self):
        self._use_shared_interface()
        async def locked_auth(_action, _pin, source_context=None):
            return None, None, "lockout_active"

        self.alarm._resolve_service_action_auth = locked_auth
        self.storage.get_lockout_state = lambda: {
            "locked": True,
            "retry_after": 95,
            "failed_attempts": 0,
        }
        result = await self.protocol.async_command(
            {
                "schema_version": 1,
                "command_id": "command-locked",
                "idempotency_key": "idem-locked",
                "profile_id": "profile-1",
                "server_generation": self.devices.server_generation,
                "alarm_revision": 0,
                "action": "arm_home",
                "authorization": {"method": "pin", "pin": "123456"},
            },
            "ha-user-1",
        )
        self.assertEqual("rejected", result["status"])
        self.assertEqual("lockout_active", result["reason"])
        self.assertEqual(95, result["retry_after_seconds"])
        self.assertEqual([], self.alarm.executions)

    async def test_shared_panel_uses_presented_operator_not_assigned_contact(self):
        self._use_shared_interface()
        self.alarm.user = {
            "id": "mallory",
            "name": "Mallory",
            "role": "user",
            "enabled": True,
        }
        self.storage.data["users"].append(self.alarm.user)
        result = await self.protocol.async_command(
            {
                "schema_version": 1,
                "command_id": "command-2",
                "idempotency_key": "idem-2",
                "profile_id": "profile-1",
                "server_generation": self.devices.server_generation,
                "alarm_revision": 0,
                "action": "disarm",
                "authorization": {"method": "pin", "pin": "123456"},
            },
            "ha-user-1",
        )
        self.assertEqual("completed", result["status"])
        self.assertEqual("mallory", self.alarm.executions[0][1])
        self.assertEqual(
            next(iter(self.devices.data["devices"])),
            self.alarm.executions[0][3]["control_surface_id"],
        )

    async def test_shared_panel_accepts_scoped_external_credential_session(self):
        self._use_shared_interface()

        async def credential_auth(action, pin, source_context=None):
            self.assertEqual("arm_home", action)
            self.assertIsNone(pin)
            self.assertTrue(source_context["credential_interactive"])
            self.assertEqual(
                next(iter(self.devices.data["devices"])),
                source_context["control_surface_id"],
            )
            return self.alarm.user, "credential_session", None

        self.alarm._resolve_service_action_auth = credential_auth
        result = await self.protocol.async_command({
            "schema_version": 1,
            "command_id": "external-reader-command",
            "idempotency_key": "external-reader-idem",
            "profile_id": "profile-1",
            "server_generation": self.devices.server_generation,
            "alarm_revision": 0,
            "action": "arm_home",
            "authorization": {"method": "credential_session"},
        }, "ha-user-1")
        self.assertEqual("completed", result["status"])
        self.assertEqual("credential_session", self.alarm.executions[0][2])

    async def test_shared_panel_without_contact_accepts_operator_pin_only(self):
        self._use_shared_interface()
        record = next(iter(self.devices.data["devices"].values()))
        record["assigned_user_id"] = None
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertTrue(snapshot["device_policy"]["can_operate"])
        self.assertIn("arm_home", snapshot["supported_actions"])
        for method in ("session", "signature", "pin"):
            result = await self.protocol.async_command({
                "schema_version": 1,
                "command_id": "panel-" + method,
                "idempotency_key": "panel-" + method,
                "profile_id": "profile-1",
                "server_generation": self.devices.server_generation,
                "alarm_revision": 0,
                "action": "arm_home",
                "authorization": {"method": method, "pin": "123456"},
            }, "ha-user-1")
            self.assertEqual("completed" if method == "pin" else "rejected", result["status"])
        self.assertEqual(1, len(self.alarm.executions))

    async def test_notification_only_cannot_submit_operator_pin(self):
        record = next(iter(self.devices.data["devices"].values()))
        record["usage_profile"] = "notification_only"
        record["assigned_user_id"] = None
        result = await self.protocol.async_command({
            "schema_version": 1, "command_id": "notify-only",
            "idempotency_key": "notify-only", "profile_id": "profile-1",
            "server_generation": self.devices.server_generation,
            "alarm_revision": 0, "action": "arm_home",
            "authorization": {"method": "pin", "pin": "123456"},
        }, "ha-user-1")
        self.assertEqual("action_not_available", result["reason"])
        self.assertEqual([], self.alarm.executions)

    def test_silenced_incident_quiets_every_panel_until_the_next_incident(self):
        record = next(iter(self.devices.data["devices"].values()))
        record["usage_profile"] = "shared_alarm_interface"
        self.alarm._alarm_incident_id = "alarm-one"
        self.alarm._siren_silenced_incident = "alarm-one"
        self.assertFalse(self.protocol._panel_siren_projection(record, "triggered")["audible_alarm"])
        self.alarm._alarm_incident_id = "alarm-two"
        self.assertTrue(self.protocol._panel_siren_projection(record, "triggered")["audible_alarm"])

    def test_siren_projection_requires_approved_panel_and_public_triggered_episode(self):
        record = next(iter(self.devices.data["devices"].values()))
        self.alarm._alarm_incident_id = "alarm-one"
        for role in ("personal", "notification_only", "shared_alarm_interface"):
            record["usage_profile"] = role
            result = self.protocol._panel_siren_projection(record, "triggered")
            self.assertEqual(role == "shared_alarm_interface", result["audible_alarm"])
            self.assertEqual("alarm-one" if role == "shared_alarm_interface" else None, result["episode_id"])
        for state in ("disarmed", "armed_home", "pending", "unavailable"):
            result = self.protocol._panel_siren_projection(record, state)
            self.assertTrue(result["approved_panel"])
            self.assertFalse(result["audible_alarm"])
            self.assertIsNone(result["episode_id"])
        for incident in (None, "", " ", "x" * 161):
            self.alarm._alarm_incident_id = incident
            self.assertFalse(self.protocol._panel_siren_projection(record, "triggered")["audible_alarm"])
        self.alarm._alarm_incident_id = "alarm-one"
        record["role_request"] = {"status": "pending_approval"}
        self.assertFalse(self.protocol._panel_siren_projection(record, "triggered")["approved_panel"])

    def test_siren_projection_does_not_disclose_or_depend_on_hidden_sos_runtime(self):
        self._use_shared_interface()
        record = next(iter(self.devices.data["devices"].values()))
        self.alarm._alarm_incident_id = "alarm-one"
        before = self.protocol._panel_siren_projection(record, "triggered")
        self.storage.sos_runtime.update({"sos_active": True, "sos_profile": "duress",
                                         "sos_incident_id": "secret-duress"})
        self.assertEqual(before, self.protocol._panel_siren_projection(record, "triggered"))
        self.assertNotIn("secret-duress", str(before))
        self.assertFalse(self.protocol._panel_siren_projection(record, "disarmed")["audible_alarm"])


    async def test_pending_role_change_pauses_snapshot_commands_and_notification_grants(self):
        record = next(iter(self.devices.data["devices"].values()))
        record["role_request"] = {"request_id": "role-1", "requested_role": "notification_only",
                                  "status": "pending_approval"}
        snapshot = self.protocol.bootstrap("profile-1", "ha-user-1")
        self.assertTrue(snapshot["device_policy"]["controls_paused"])
        self.assertFalse(snapshot["device_policy"]["can_operate"])
        self.assertEqual([], snapshot["supported_actions"])
        result = await self.protocol.async_command({
            "schema_version": 1, "command_id": "role-pending",
            "idempotency_key": "role-pending", "profile_id": "profile-1",
            "server_generation": self.devices.server_generation,
            "alarm_revision": 0, "action": "arm_home",
            "authorization": {"method": "pin", "pin": "123456"},
        }, "ha-user-1")
        self.assertEqual("role_change_pending", result["reason"])
        self.assertEqual([], self.alarm.executions)
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "role_change_pending"):
            self.protocol.prepare_notification_action({
                "schema_version": 1, "profile_id": "profile-1",
                "action_id": "RUBISE_SEC_opaque123", "delivery_id": "delivery-1234567890",
            }, "ha-user-1")

    def test_notification_action_prepare_uses_registered_device_identity(self):
        result = self.protocol.prepare_notification_action(
            {
                "schema_version": 1,
                "profile_id": "profile-1",
                "action_id": "RUBISE_SEC_opaque123",
                "delivery_id": "delivery-1234567890",
            },
            "ha-user-1",
        )
        self.assertFalse(result["requires_pin"])
        self.assertEqual("Disarm alarm", result["label"])

    async def test_pin_notification_action_is_validated_and_idempotent(self):
        self.notifications.requires_pin = True
        message = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "request_id": "request-1",
            "idempotency_key": "notification-idem-1",
            "action_id": "RUBISE_DISARM_opaque123",
            "delivery_id": "delivery-1234567890",
        }
        with self.assertRaises(protocol_module.MobileProtocolError) as raised:
            await self.protocol.async_notification_action(
                message,
                "ha-user-1",
            )
        self.assertEqual("notification_action_pin_required", raised.exception.code)

        authorized = {**message, "reply_text": "123456"}
        first = await self.protocol.async_notification_action(
            authorized,
            "ha-user-1",
        )
        second = await self.protocol.async_notification_action(
            authorized,
            "ha-user-1",
        )
        self.assertEqual("completed", first["status"])
        self.assertEqual(first, second)
        self.assertEqual(1, len(self.notifications.calls))
        callback, ha_user_id = self.notifications.calls[0]
        self.assertEqual("ha-user-1", ha_user_id)
        self.assertEqual("webhook-registration-1", callback["webhook_id"])
        self.assertEqual(
            "delivery-1234567890",
            callback["rubise_action_correlation_id"],
        )
        self.assertEqual("123456", callback["reply_text"])
        with self.assertRaisesRegex(protocol_module.MobileProtocolError, "idempotency_conflict"):
            await self.protocol.async_notification_action(
                {**authorized, "delivery_id": "different-delivery-1234"},
                "ha-user-1",
            )
        with self.assertRaisesRegex(Exception, "device_connection_mismatch"):
            await self.protocol.async_notification_action(authorized, "different-ha-user")



    async def test_key_rotation_requires_native_recovery_proof_and_is_idempotent(self):
        recovery_private = ec.generate_private_key(ec.SECP256R1())
        recovery_public = base64.b64encode(
            recovery_private.public_key().public_bytes(
                serialization.Encoding.DER,
                serialization.PublicFormat.SubjectPublicKeyInfo,
            )
        ).decode("ascii")
        await self.protocol.async_register_key(
            {
                "schema_version": 1,
                "profile_id": "profile-1",
                "purpose": "recovery",
                "algorithm": "ES256_DER",
                "public_key": recovery_public,
                "hardware_backed": True,
                "authentication_required": True,
            },
            "ha-user-1",
        )
        base = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "purpose": "action",
            "algorithm": "ES256_DER",
            "hardware_backed": True,
            "authentication_required": True,
        }
        first = await self.protocol.async_register_key(
            {**base, "public_key": "A" * 80},
            "ha-user-1",
        )
        same = await self.protocol.async_register_key(
            {**base, "public_key": "A" * 80},
            "ha-user-1",
        )
        self.assertEqual(first["security_epoch"], same["security_epoch"])

        with self.assertRaises(protocol_module.MobileProtocolError) as missing:
            await self.protocol.async_register_key(
                {**base, "public_key": "B" * 80},
                "ha-user-1",
            )
        self.assertEqual(
            "key_rotation_authorization_required", missing.exception.code
        )
        with self.assertRaises(protocol_module.MobileProtocolError) as legacy_pin:
            await self.protocol.async_register_key(
                {**base, "public_key": "B" * 80, "rotation_pin": ""},
                "ha-user-1",
            )
        self.assertEqual(
            "key_rotation_authorization_required", legacy_pin.exception.code
        )
        candidate = {**base, "public_key": "B" * 80}
        challenge = self.protocol.key_rotation_challenge(candidate, "ha-user-1")
        signature = recovery_private.sign(
            base64.b64decode(challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        rotated = await self.protocol.async_register_key(
            {
                **candidate,
                "rotation_authorization": {
                    "challenge_id": challenge["challenge_id"],
                    "signature": base64.b64encode(signature).decode("ascii"),
                },
            },
            "ha-user-1",
        )
        self.assertEqual(first["security_epoch"] + 1, rotated["security_epoch"])

    async def test_identity_key_is_separate_and_does_not_require_device_auth(self):
        result = await self.protocol.async_register_key(
            {
                "schema_version": 1,
                "profile_id": "profile-1",
                "purpose": "identity",
                "algorithm": "ES256_DER",
                "public_key": "I" * 80,
                "hardware_backed": True,
                "authentication_required": False,
            },
            "ha-user-1",
        )
        self.assertTrue(result["identity_key_registered"])
        self.assertFalse(result["action_key_registered"])

    async def test_device_anchor_registers_through_protocol_without_device_auth(self):
        result = await self.protocol.async_register_key(
            {
                "schema_version": 1,
                "profile_id": "profile-1",
                "purpose": "device_anchor",
                "algorithm": "ES256_DER",
                "public_key": "D" * 80,
                "hardware_backed": True,
                "authentication_required": False,
            },
            "ha-user-1",
        )
        self.assertTrue(result["device_anchor_key_registered"])
        with self.assertRaises(protocol_module.MobileProtocolError) as invalid:
            await self.protocol.async_register_key(
                {
                    "schema_version": 1,
                    "profile_id": "profile-1",
                    "purpose": "identity",
                    "algorithm": "ES256_DER",
                    "public_key": "J" * 80,
                    "hardware_backed": True,
                    "authentication_required": True,
                },
                "ha-user-1",
            )
        self.assertEqual("invalid_key_properties", invalid.exception.code)

    async def test_widget_key_registration_and_signed_action_pipeline(self):
        action_private = ec.generate_private_key(ec.SECP256R1())
        action_public = action_private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="action",
            algorithm="ES256_DER",
            public_key=base64.b64encode(action_public).decode("ascii"),
            hardware_backed=True, authentication_required=True,
        )
        widget_private = ec.generate_private_key(ec.SECP256R1())
        widget_public = widget_private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        candidate = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "algorithm": "ES256_DER",
            "public_key": base64.b64encode(widget_public).decode("ascii"),
            "hardware_backed": True,
            "protection_class": "device_unlocked",
            "allowed_actions": ["arm_home"],
        }
        registration_challenge = self.protocol.widget_key_challenge(
            candidate, "ha-user-1"
        )
        registration_signature = action_private.sign(
            base64.b64decode(registration_challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        registration = await self.protocol.async_register_widget_key(
            {
                **candidate,
                "authorization": {
                    "challenge_id": registration_challenge["challenge_id"],
                    "signature": base64.b64encode(
                        registration_signature
                    ).decode("ascii"),
                },
            },
            "ha-user-1",
        )
        handle = registration["widget_handle"]
        self.assertNotIn(handle, str(self.devices.public_record(
            next(iter(self.devices.data["devices"].values()))
        )))
        status = self.protocol.widget_status(
            {"schema_version": 1, "widget_handle": handle}
        )
        self.assertEqual("rubise_widget_server_projection_v2", status["schema"])
        self.assertEqual("profile-1", status["profile_id"])
        self.assertEqual("server", status["state_source"])
        self.assertIsInstance(status["projection_sequence"], int)
        self.assertGreater(status["projection_sequence"], 0)
        self.assertIn("server_confirmed_at", status)
        next_status = self.protocol.widget_status(
            {"schema_version": 1, "widget_handle": handle}
        )
        self.assertGreater(
            next_status["projection_sequence"], status["projection_sequence"]
        )
        self.assertNotIn("widget_handle", status)
        challenge = self.protocol.widget_action_challenge(
            {"schema_version": 1, "widget_handle": handle, "action": "arm_home"}
        )
        signature = widget_private.sign(
            base64.b64decode(challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        message = {
            "schema_version": 1,
            "widget_handle": handle,
            "command_id": "widget-command-1",
            "idempotency_key": "widget-operation-1",
            "action": "arm_home",
            "alarm_revision": challenge["alarm_revision"],
            "authorization": {
                "challenge_id": challenge["challenge_id"],
                "signature": base64.b64encode(signature).decode("ascii"),
            },
        }
        result = await self.protocol.async_widget_action(message)
        self.assertEqual("completed", result["status"])
        self.assertEqual("rubise_widget_server_projection_v2", result["projection"]["schema"])
        self.assertEqual("mobile_widget_signed", self.alarm.executions[-1][2])
        replay = await self.protocol.async_widget_action(message)
        self.assertEqual("completed", replay["status"])
        reused = await self.protocol.async_widget_action(
            {**message, "command_id": "widget-command-2", "idempotency_key": "widget-operation-2"}
        )
        self.assertEqual("rejected", reused["status"])
        self.assertEqual("widget_challenge_expired", reused["reason"])

        async def busy_action(*_args, **_kwargs):
            raise asyncio.TimeoutError

        self.alarm.async_execute_authenticated_action = busy_action
        busy_challenge = self.protocol.widget_action_challenge(
            {"schema_version": 1, "widget_handle": handle, "action": "arm_home"}
        )
        busy_signature = widget_private.sign(
            base64.b64decode(busy_challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        busy_result = await self.protocol.async_widget_action({
            "schema_version": 1,
            "widget_handle": handle,
            "command_id": "widget-command-busy",
            "idempotency_key": "widget-operation-busy",
            "action": "arm_home",
            "alarm_revision": busy_challenge["alarm_revision"],
            "authorization": {
                "challenge_id": busy_challenge["challenge_id"],
                "signature": base64.b64encode(busy_signature).decode("ascii"),
            },
        })
        self.assertEqual("rejected", busy_result["status"])
        self.assertEqual("server_busy", busy_result["reason"])
        with self.assertRaisesRegex(Exception, "widget_action_out_of_scope"):
            self.protocol.widget_action_challenge(
                {"schema_version": 1, "widget_handle": handle, "action": "arm_away"}
            )

        rejected_projection = self.protocol.widget_rejection_projection(
            {"schema_version": 1, "widget_handle": handle},
            "widget_action_out_of_scope",
        )
        self.assertEqual("rubise_widget_server_projection_v2", rejected_projection["schema"])
        self.assertEqual(
            "widget_action_out_of_scope",
            rejected_projection["command_feedback"]["reason"],
        )
        self.assertEqual("rejected", rejected_projection["command_feedback"]["status"])
        self.assertTrue(rejected_projection["policy_ready"])
        self.assertEqual(["arm_home"], rejected_projection["fast_action_scope"])

        record = next(iter(self.devices.data["devices"].values()))
        record["status"] = "disabled"
        revoked_projection = self.protocol.widget_rejection_projection(
            {"schema_version": 1, "widget_handle": handle},
            "widget_authority_unavailable",
        )
        self.assertIsNotNone(revoked_projection)
        self.assertFalse(revoked_projection["policy_ready"])
        self.assertEqual([], revoked_projection["supported_actions"])
        self.assertEqual([], revoked_projection["fast_action_scope"])
        self.assertEqual([], revoked_projection["confirmed_action_scope"])
        self.assertEqual("unavailable", revoked_projection["state"])
        self.assertEqual("", revoked_projection["mode_label"])

    async def test_widget_key_bundle_uses_one_proof_handle_and_preserves_session_epoch(self):
        action_private = ec.generate_private_key(ec.SECP256R1())
        action_public = action_private.public_key().public_bytes(
            serialization.Encoding.DER,
            serialization.PublicFormat.SubjectPublicKeyInfo,
        )
        await self.devices.async_store_key(
            "profile-1", "ha-user-1", purpose="action",
            algorithm="ES256_DER",
            public_key=base64.b64encode(action_public).decode("ascii"),
            hardware_backed=True, authentication_required=True,
        )
        keys = []
        private_keys = {}
        for key_class, protection, authentication, actions in (
            ("widget_action", "device_unlocked", False, ["arm_home"]),
            ("widget_confirmed_action", "user_presence", True, ["disarm"]),
        ):
            private = ec.generate_private_key(ec.SECP256R1())
            private_keys[key_class] = private
            public = private.public_key().public_bytes(
                serialization.Encoding.DER,
                serialization.PublicFormat.SubjectPublicKeyInfo,
            )
            keys.append({
                "key_class": key_class,
                "algorithm": "ES256_DER",
                "public_key": base64.b64encode(public).decode("ascii"),
                "hardware_backed": True,
                "authentication_required": authentication,
                "protection_class": protection,
                "allowed_actions": actions,
            })
        request = {
            "schema_version": 1,
            "profile_id": "profile-1",
            "keys": keys,
        }
        challenge = self.protocol.widget_key_challenge(request, "ha-user-1")
        stale_challenge = self.protocol.widget_key_challenge(request, "ha-user-1")
        stale_signature = action_private.sign(
            base64.b64decode(stale_challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        signature = action_private.sign(
            base64.b64decode(challenge["challenge"]),
            ec.ECDSA(hashes.SHA256()),
        )
        record = next(iter(self.devices.data["devices"].values()))
        epoch = record["security_epoch"]
        result = await self.protocol.async_register_widget_key(
            {
                **request,
                "authorization": {
                    "challenge_id": challenge["challenge_id"],
                    "signature": base64.b64encode(signature).decode("ascii"),
                },
            },
            "ha-user-1",
        )
        self.assertEqual(epoch, record["security_epoch"])
        widget_epoch = record["widget_security_epoch"]
        committed_handle = record["widget_handle_hash"]
        with self.assertRaisesRegex(
            protocol_module.MobileProtocolError,
            "widget_registration_challenge_mismatch",
        ):
            await self.protocol.async_register_widget_key(
                {**request, "authorization": {
                    "challenge_id": stale_challenge["challenge_id"],
                    "signature": base64.b64encode(stale_signature).decode("ascii"),
                }},
                "ha-user-1",
            )
        self.assertEqual(committed_handle, record["widget_handle_hash"])
        self.assertEqual(widget_epoch, record["widget_security_epoch"])
        self.assertEqual(epoch, record["security_epoch"])
        self.assertEqual(
            ["widget_action", "widget_confirmed_action"], result["key_classes"]
        )
        handle = result["widget_handle"]
        stored = self.protocol._record_for_widget_handle(handle)
        for action, key_class in (
            ("arm_home", "widget_action"),
            ("disarm", "widget_confirmed_action"),
        ):
            issued = protocol_module.widget_action_authority_for(
                self.devices
            ).issue(
                record=stored,
                server_generation=self.devices.server_generation,
                alarm_revision=1,
                action=action,
                key_class=key_class,
            )
            signed = private_keys[key_class].sign(
                base64.b64decode(issued["challenge"]),
                ec.ECDSA(hashes.SHA256()),
            )
            self.assertIsNone(protocol_module.widget_action_authority_for(self.devices).verify(
                record=stored,
                server_generation=self.devices.server_generation,
                alarm_revision=issued["alarm_revision"],
                action=action,
                authorization={
                    "challenge_id": issued["challenge_id"],
                    "signature": base64.b64encode(signed).decode("ascii"),
                },
                key_class=key_class,
            ))
        await self.protocol.async_revoke_widget_key(
            {"schema_version": 1, "profile_id": "profile-1"}, "ha-user-1"
        )
        self.assertEqual(epoch, record["security_epoch"])
        self.assertGreater(record["widget_security_epoch"], widget_epoch)
        pending = self.protocol.widget_key_challenge(request, "ha-user-1")
        pending_signature = action_private.sign(
            base64.b64decode(pending["challenge"]), ec.ECDSA(hashes.SHA256())
        )
        await self.protocol.async_revoke_widget_key(
            {"schema_version": 1, "profile_id": "profile-1"}, "ha-user-1"
        )
        with self.assertRaisesRegex(
            protocol_module.MobileProtocolError,
            "widget_registration_challenge_expired",
        ):
            await self.protocol.async_register_widget_key(
                {**request, "authorization": {
                    "challenge_id": pending["challenge_id"],
                    "signature": base64.b64encode(pending_signature).decode("ascii"),
                }}, "ha-user-1",
            )
        self.assertNotIn("widget_handle_hash", record)

if __name__ == "__main__":
    unittest.main()
