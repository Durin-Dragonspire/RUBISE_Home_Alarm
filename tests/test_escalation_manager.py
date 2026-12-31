import ast
import asyncio
import copy
import types
import unittest
from pathlib import Path

from escalation_manager import (
    DEFAULT_ESCALATION_DELAY_SECONDS,
    ESCALATION_KINDS,
    EscalationDeliveryIncomplete,
    EscalationManager,
    normalize_escalation_schema,
    normalize_escalation_update,
)
from backup_restore import build_backup, compare_backup


class EscalationConfigTests(unittest.TestCase):
    def test_defaults_are_disabled(self):
        data = {}
        escalation = normalize_escalation_schema(data)
        self.assertFalse(escalation["alarm"]["enabled"])
        self.assertFalse(escalation["sos"]["enabled"])
        self.assertEqual(escalation["alarm"]["delay_seconds"], DEFAULT_ESCALATION_DELAY_SECONDS)
        self.assertEqual(escalation["sos"]["delay_seconds"], DEFAULT_ESCALATION_DELAY_SECONDS)
        self.assertEqual(escalation["alarm"]["targets"], {"groups": [], "devices": [], "users": []})
        self.assertEqual(escalation["sos"]["targets"], {"groups": [], "devices": [], "users": []})

    def test_enabled_requires_target_or_event(self):
        current = normalize_escalation_schema({})
        with self.assertRaisesRegex(ValueError, "escalation_requires_targets_or_event"):
            normalize_escalation_update(
                {
                    "alarm": {
                        "enabled": True,
                        "fire_event": False,
                        "targets": {"groups": [], "devices": []},
                    }
                },
                current,
                {"groups": {"all": []}, "devices": {}},
            )

    def test_unknown_targets_are_rejected(self):
        current = normalize_escalation_schema({})
        with self.assertRaisesRegex(ValueError, "unknown_escalation_group"):
            normalize_escalation_update(
                {
                    "sos": {
                        "enabled": True,
                        "fire_event": True,
                        "targets": {"groups": ["missing_group"], "devices": []},
                    }
                },
                current,
                {"groups": {"all": []}, "devices": {}},
            )

    def test_targets_deleted_since_they_were_saved_do_not_block_other_changes(self):
        notifications = {"groups": {"all": [], "family": []}, "devices": {"phone": {}}}
        saved = normalize_escalation_update(
            {"alarm": {"enabled": True, "targets": {"groups": ["family", "all"], "devices": ["phone"]}}},
            normalize_escalation_schema({}),
            notifications,
        )
        notifications = {"groups": {"all": []}, "devices": {}}
        updated = normalize_escalation_update({"alarm": {"delay_seconds": 300}}, saved, notifications)
        self.assertEqual(updated["alarm"]["delay_seconds"], 300)
        self.assertEqual(updated["alarm"]["targets"], {"groups": ["all"], "devices": [], "users": []})
        with self.assertRaisesRegex(ValueError, "unknown_escalation_group"):
            normalize_escalation_update({"alarm": {"targets": {"groups": ["typo"]}}}, saved, notifications)

    def test_deleting_a_group_removes_it_from_every_target_list(self):
        tree = ast.parse(((Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "api.py").read_text(encoding="utf-8"))
        node = next(
            item for item in tree.body
            if isinstance(item, ast.FunctionDef) and item.name == "_remove_notification_group_references"
        )
        namespace = {"ESCALATION_KINDS": ESCALATION_KINDS}
        exec(compile(ast.Module(body=[node], type_ignores=[]), "api.py", "exec"), namespace)
        remove = namespace["_remove_notification_group_references"]
        data = {
            "escalation": {
                "alarm": {"targets": {"groups": ["family", "all"]}},
                "sos": {"targets": {"groups": ["family"], "devices": ["phone"]}},
            },
            "security": {"sos": {
                "notification_targets": {"groups": ["family"], "devices": []},
                "notification_settings": {"escalate_to_groups": ["family", "all"]},
            }},
        }
        remove(data, "family")
        self.assertNotIn("family", repr(data))
        self.assertEqual(data["escalation"]["sos"]["targets"]["devices"], ["phone"])
        empty = {}
        remove(empty, "family")
        self.assertNotIn("escalation", empty)

    def test_legacy_sos_escalation_fields_migrate(self):
        data = {
            "security": {
                "sos": {
                    "notification_settings": {
                        "escalation_enabled": True,
                        "escalate_after_seconds": 300,
                        "escalate_to_groups": ["security_admin"],
                        "escalate_to_devices": ["mobile_app_phone"],
                        "severity": "critical",
                    }
                }
            }
        }
        escalation = normalize_escalation_schema(data)
        self.assertTrue(escalation["sos"]["enabled"])
        self.assertEqual(escalation["sos"]["delay_seconds"], 300)
        self.assertEqual(escalation["sos"]["severity"], "critical")
        self.assertEqual(escalation["sos"]["targets"]["groups"], ["security_admin"])
        self.assertEqual(escalation["sos"]["targets"]["devices"], ["mobile_app_phone"])

    def test_event_and_repeat_settings_survive_update(self):
        current = normalize_escalation_schema({})
        updated = normalize_escalation_update(
            {
                "alarm": {
                    "enabled": True,
                    "fire_event": True,
                    "event_name": "custom_alarm_escalated",
                    "repeat_enabled": True,
                    "repeat_interval_seconds": 120,
                    "max_repeats": 3,
                    "targets": {"groups": [], "devices": []},
                },
                "sos": {
                    "enabled": True,
                    "fire_event": True,
                    "event_name": "custom_sos_escalated",
                    "repeat_enabled": True,
                    "repeat_interval_seconds": 180,
                    "max_repeats": 5,
                    "stop_when_acknowledged": True,
                    "targets": {"groups": [], "devices": []},
                },
            },
            current,
            {"groups": {"all": []}, "devices": {}},
        )

        self.assertEqual(updated["alarm"]["event_name"], "custom_alarm_escalated")
        self.assertTrue(updated["alarm"]["repeat_enabled"])
        self.assertEqual(updated["alarm"]["repeat_interval_seconds"], 120)
        self.assertEqual(updated["alarm"]["max_repeats"], 3)
        self.assertEqual(updated["sos"]["event_name"], "custom_sos_escalated")
        self.assertTrue(updated["sos"]["repeat_enabled"])
        self.assertEqual(updated["sos"]["repeat_interval_seconds"], 180)
        self.assertEqual(updated["sos"]["max_repeats"], 5)
        self.assertTrue(updated["sos"]["stop_when_acknowledged"])

    def test_restored_truthy_strings_cannot_enable_escalation(self):
        data = {
            "escalation": {
                "alarm": {
                    "enabled": "false",
                    "repeat_enabled": "false",
                    "fire_event": "false",
                },
                "sos": {
                    "enabled": "false",
                    "repeat_enabled": "false",
                    "fire_event": "false",
                    "stop_when_acknowledged": "false",
                },
            },
            "security": {
                "sos": {
                    "notification_settings": {
                        "escalation_enabled": "false",
                    }
                }
            },
        }

        escalation = normalize_escalation_schema(data)

        self.assertFalse(escalation["alarm"]["enabled"])
        self.assertFalse(escalation["alarm"]["repeat_enabled"])
        self.assertFalse(escalation["alarm"]["fire_event"])
        self.assertFalse(escalation["sos"]["enabled"])
        self.assertFalse(escalation["sos"]["repeat_enabled"])
        self.assertFalse(escalation["sos"]["fire_event"])
        self.assertFalse(escalation["sos"]["stop_when_acknowledged"])

    def test_explicit_sos_disable_survives_legacy_escalation_flag(self):
        data = {
            "escalation": {
                "sos": {
                    "enabled": False,
                    "delay_seconds": 900,
                    "targets": {"groups": [], "devices": []},
                }
            },
            "security": {
                "sos": {
                    "notification_settings": {
                        "escalation_enabled": True,
                        "escalate_after_seconds": 120,
                        "escalate_to_groups": ["security_admin"],
                        "severity": "critical",
                    }
                }
            },
        }

        first = normalize_escalation_schema(data)
        second = normalize_escalation_schema(data)

        self.assertFalse(first["sos"]["enabled"])
        self.assertFalse(second["sos"]["enabled"])
        self.assertEqual(first["sos"]["delay_seconds"], 900)
        self.assertEqual(second["sos"]["targets"]["groups"], [])


class EscalationTaskOwnershipTests(unittest.TestCase):
    def test_initial_schedule_save_failure_does_not_leave_inert_runtime_record(self):
        class Storage:
            def __init__(self):
                self.data = {
                    "state": "triggered",
                    "escalation": {
                        "alarm": {"enabled": True, "delay_seconds": 60},
                        "sos": {"enabled": False},
                        "runtime": {
                            "active_alarm_escalations": {},
                            "active_sos_escalations": {},
                            "history": [],
                        },
                    },
                }

            async def save(self, **_kwargs):
                raise OSError("disk unavailable")

        storage = Storage()
        manager = EscalationManager(types.SimpleNamespace(), storage)
        with self.assertRaisesRegex(OSError, "disk unavailable"):
            asyncio.run(manager._schedule(
                "alarm",
                "alarm:test",
                {"triggered_at": "2026-08-01T00:00:00+00:00"},
                restored=False,
            ))
        self.assertEqual(manager._active_records("alarm"), {})
        self.assertEqual(storage.data["escalation"]["runtime"]["history"], [])

    def test_initial_schedule_cancellation_does_not_leave_inert_runtime_record(self):
        class Storage:
            def __init__(self):
                self.data = {
                    "state": "triggered",
                    "escalation": {
                        "alarm": {"enabled": True, "delay_seconds": 60},
                        "sos": {"enabled": False},
                        "runtime": {
                            "active_alarm_escalations": {},
                            "active_sos_escalations": {},
                            "history": [],
                        },
                    },
                }

            async def save(self, **_kwargs):
                raise asyncio.CancelledError()

        storage = Storage()
        manager = EscalationManager(types.SimpleNamespace(), storage)
        with self.assertRaises(asyncio.CancelledError):
            asyncio.run(manager._schedule(
                "alarm",
                "alarm:test",
                {"triggered_at": "2026-08-01T00:00:00+00:00"},
                restored=False,
            ))
        self.assertEqual(manager._active_records("alarm"), {})
        self.assertEqual(storage.data["escalation"]["runtime"]["history"], [])

    def test_existing_pending_record_restarts_missing_task(self):
        storage = types.SimpleNamespace(data={
            "state": "triggered",
            "escalation": {
                "alarm": {"enabled": True},
                "sos": {"enabled": False},
                "runtime": {
                    "active_alarm_escalations": {
                        "alarm:test": {"next_at": "2099-01-01T00:00:00+00:00"}
                    },
                    "active_sos_escalations": {},
                    "history": [],
                },
            },
        })
        manager = EscalationManager(types.SimpleNamespace(), storage)
        started = []
        manager._start_task = lambda kind, key: started.append((kind, key))
        asyncio.run(manager._schedule("alarm", "alarm:test", {}, restored=False))
        self.assertEqual(started, [("alarm", "alarm:test")])

    def test_user_originated_internal_event_is_rejected(self):
        manager = EscalationManager(types.SimpleNamespace(), types.SimpleNamespace())
        user_event = types.SimpleNamespace(
            context=types.SimpleNamespace(user_id="ha-user"),
            data={},
        )
        system_event = types.SimpleNamespace(
            context=types.SimpleNamespace(user_id=None),
            data={},
        )
        with self.assertLogs("escalation_manager", level="WARNING"):
            self.assertFalse(manager._accept_internal_event(user_event, "home_alarm_triggered"))
        self.assertTrue(manager._accept_internal_event(system_event, "home_alarm_triggered"))

    def test_progress_persistence_retries_after_transient_storage_failure(self):
        class Storage:
            def __init__(self):
                self.calls = 0
                self.data = {
                    "state": "triggered",
                    "escalation": {
                        "runtime": {
                            "active_alarm_escalations": {
                                "alarm:test": {"payload": {}, "next_at": None}
                            },
                            "active_sos_escalations": {},
                            "history": [],
                        }
                    },
                }

            async def save(self, **_kwargs):
                self.calls += 1
                if self.calls == 1:
                    raise RuntimeError("disk temporarily unavailable")

        async def scenario():
            storage = Storage()
            manager = EscalationManager(types.SimpleNamespace(), storage)
            original_sleep = asyncio.sleep

            async def no_sleep(_delay):
                return None

            import escalation_manager as module
            module.asyncio.sleep = no_sleep
            try:
                with self.assertLogs(module._LOGGER, level="ERROR"):
                    saved = await manager._persist_record_until_saved("alarm", "alarm:test")
            finally:
                module.asyncio.sleep = original_sleep
            return saved, storage.calls

        self.assertEqual(asyncio.run(scenario()), (True, 2))

    def test_undelivered_escalation_retries_and_keeps_partial_delivery(self):
        class Storage:
            def __init__(self):
                self.data = {
                    "state": "triggered",
                    "escalation": {
                        "alarm": {"enabled": True, "delay_seconds": 60, "fire_event": False},
                        "sos": {"enabled": False},
                        "runtime": {
                            "active_alarm_escalations": {
                                "alarm:test": {
                                    "state": "scheduled",
                                    "next_at": "2000-01-01T00:00:00+00:00",
                                    "repeat_index": 0,
                                    "payload": {"triggered_at": "2000-01-01T00:00:00+00:00"},
                                }
                            },
                            "active_sos_escalations": {},
                            "history": [],
                        },
                    },
                }

            async def save(self, **_kwargs):
                return None

        async def scenario():
            storage = Storage()
            manager = EscalationManager(types.SimpleNamespace(), storage)
            seen = {}

            async def fail_send(_kind, _cfg, ctx, *, repeat_index):
                ctx["delivered_device_ids"] = ["phone"]
                raise EscalationDeliveryIncomplete({"phone"})

            async def persist(kind, key):
                seen.update(copy_record(manager._active_records(kind)[key]))
                storage.data["state"] = "disarmed"
                return True

            manager._send = fail_send
            manager._persist_record_until_saved = persist
            with self.assertLogs("escalation_manager", level="ERROR"):
                await manager._run("alarm", "alarm:test")
            return seen

        def copy_record(record):
            return {
                "state": record.get("state"),
                "delivered": list((record.get("payload") or {}).get("delivered_device_ids") or []),
            }

        result = asyncio.run(scenario())
        self.assertEqual(result["state"], "retry_wait")
        self.assertEqual(result["delivered"], ["phone"])

    def _partial_scenario(self, failures, *, repeat_enabled=True):
        class Storage:
            def __init__(self):
                self.data = {
                    "state": "triggered",
                    "escalation": {
                        "alarm": {"enabled": True, "delay_seconds": 60, "fire_event": False,
                                  "repeat_enabled": repeat_enabled, "repeat_interval_seconds": 600},
                        "sos": {"enabled": False},
                        "runtime": {
                            "active_alarm_escalations": {
                                "alarm:test": {
                                    "state": "scheduled",
                                    "next_at": "2000-01-01T00:00:00+00:00",
                                    "repeat_index": 0,
                                    "payload": {"triggered_at": "2000-01-01T00:00:00+00:00"},
                                }
                            },
                            "active_sos_escalations": {},
                            "history": [],
                        },
                    },
                }

            async def save(self, **_kwargs):
                return None

        async def scenario():
            storage = Storage()
            manager = EscalationManager(types.SimpleNamespace(), storage)
            seen = {}

            async def partial_send(_kind, _cfg, ctx, *, repeat_index):
                ctx["delivered_device_ids"] = ["phone"]
                raise EscalationDeliveryIncomplete({"phone"}, failures)

            async def persist(kind, key):
                record = manager._active_records(kind).get(key)
                if record is not None:
                    seen.update(copy.deepcopy(record))
                storage.data["state"] = "disarmed"
                return True

            manager._send = partial_send
            manager._persist_record_until_saved = persist
            await manager._run("alarm", "alarm:test")
            return seen

        return asyncio.run(scenario())

    def test_one_failing_target_does_not_stall_the_repeat_schedule(self):
        record = self._partial_scenario({"tablet": "companion_timeout"})
        # The step counts as sent and the next repeat is scheduled for everyone.
        self.assertEqual(record["repeat_index"], 1)
        self.assertEqual(record["state"], "sent")
        self.assertGreater(record["next_at"], "2000-01-01T00:00:00+00:00")
        # The failed target is retried on its own.
        self.assertEqual(record["retry_targets"], {"tablet": {"attempts": 1, "last_failure": "companion_timeout"}})
        self.assertTrue(record["retry_at"])

    def test_a_permanent_failure_is_recorded_as_a_skip(self):
        record = self._partial_scenario({"browser": "html5_subscription_expired",
                                         "phone2": "mobile_registration_missing"}, repeat_enabled=False)
        self.assertEqual(record["skipped_targets"], {"browser": "html5_subscription_expired",
                                                     "phone2": "mobile_registration_missing"})
        self.assertNotIn("retry_targets", record)
        self.assertEqual(record["state"], "completed")
        self.assertIsNone(record["next_at"])

    def test_failed_targets_are_retried_alone_and_bounded(self):
        import escalation_manager as module

        async def scenario(outcome, attempts):
            storage = types.SimpleNamespace(data={"state": "triggered"})
            manager = EscalationManager(types.SimpleNamespace(), storage)
            calls = []

            async def send(kind, cfg, ctx, *, repeat_index, only_targets=None):
                calls.append((repeat_index, set(only_targets or ()), ctx.get("escalation_event_fired")))
                if outcome:
                    return set(only_targets)
                raise EscalationDeliveryIncomplete(set(), {"tablet": "companion_timeout"})

            manager._send_notification = send
            record = {"repeat_index": 2, "next_at": None, "payload": {},
                      "retry_targets": {"tablet": {"attempts": attempts, "last_failure": "x"}},
                      "retry_at": "2000-01-01T00:00:00+00:00"}
            await manager._retry_failed_targets("alarm", {}, record)
            return record, calls

        record, calls = asyncio.run(scenario(True, 1))
        # Only the failed target, for the same step, without firing the event again.
        self.assertEqual(calls, [(2, {"tablet"}, True)])
        self.assertNotIn("retry_targets", record)
        self.assertEqual(record["state"], "completed")
        record, _ = asyncio.run(scenario(False, 2))
        self.assertEqual(record["retry_targets"]["tablet"]["attempts"], 3)
        record, _ = asyncio.run(scenario(False, module.ESCALATION_TARGET_MAX_RETRIES))
        self.assertNotIn("retry_targets", record)
        self.assertEqual(record["skipped_targets"], {"tablet": "retry_exhausted"})

    def _manager(self, **alarm):
        """A manager with a virtual clock: sleeping moves time instead of waiting."""
        import escalation_manager as module
        from datetime import timedelta
        from unittest.mock import patch

        class Storage:
            data = {"state": "triggered", "escalation": {"alarm": {
                "enabled": True, "delay_seconds": 60, "fire_event": False,
                "targets": {"devices": ["phone"]}, **alarm,
            }}}

            async def save(self, **_kwargs):
                return None

            @staticmethod
            def get_sos_runtime():
                return {}

        clock = [module.utcnow()]
        real_sleep = asyncio.sleep

        async def sleep(seconds, *_args):
            clock[0] += timedelta(seconds=seconds)
            await real_sleep(0)

        for item in (patch.object(module, "utcnow", lambda: clock[0]),
                     patch.object(module.asyncio, "sleep", sleep)):
            item.start()
            self.addCleanup(item.stop)
        hass = types.SimpleNamespace(
            async_create_task=lambda coro: asyncio.get_running_loop().create_task(coro))
        return EscalationManager(hass, Storage())

    async def _finish(self, manager):
        while manager._tasks:
            await asyncio.gather(*list(manager._tasks.values()))

    def test_maximum_repeats_does_not_count_the_first_message(self):
        async def scenario(max_repeats):
            manager = self._manager(repeat_enabled=True, repeat_interval_seconds=60, max_repeats=max_repeats)
            sent = []

            async def send(_kind, _cfg, _ctx, *, repeat_index):
                sent.append(repeat_index)

            manager._send = send
            await manager.schedule_alarm_escalation({"triggered_at": "t1"})
            await self._finish(manager)
            return sent

        self.assertEqual(asyncio.run(scenario(1)), [1, 2])
        self.assertEqual(asyncio.run(scenario(3)), [1, 2, 3, 4])

    def test_a_manual_cancel_survives_a_restart(self):
        async def scenario():
            manager = self._manager()
            started = []
            manager._start_task = lambda _kind, key: started.append(key)
            await manager.schedule_alarm_escalation({"triggered_at": "t1"})
            await manager.cancel_alarm_escalation("manual_cancel")
            restarted = EscalationManager(manager._hass, manager._storage)
            restarted._start_task = manager._start_task
            await restarted.async_restore_pending()
            self.assertEqual(started, ["alarm:t1"])
            # Ending the alarm still removes the record.
            await restarted.cancel_alarm_escalation("alarm_left_triggered")
            self.assertEqual(restarted._active_records("alarm"), {})

        asyncio.run(scenario())

    def test_a_step_due_at_startup_waits_for_home_assistant(self):
        import escalation_manager as module

        async def scenario(starts):
            manager = self._manager()
            events, removed = [], []
            listeners = []
            manager._hass.state = types.SimpleNamespace(value="STARTING")
            manager._hass.bus = types.SimpleNamespace(
                async_listen_once=lambda name, callback: (
                    listeners.append((name, callback)), lambda: removed.append(name))[1])

            async def send(*_args, **_kwargs):
                events.append("sent")

            manager._send = send
            await manager.schedule_alarm_escalation({"triggered_at": "t1"})
            for _ in range(20):
                if listeners:
                    break
                await asyncio.sleep(0)
            self.assertEqual([name for name, _callback in listeners], ["homeassistant_started"])
            self.assertEqual(events, [])
            if starts:
                await listeners[0][1](None)
            await self._finish(manager)
            self.assertEqual(events, ["sent"])
            self.assertEqual(removed, [] if starts else ["homeassistant_started"])

        asyncio.run(scenario(True))
        # Never held back forever: the wait is bounded.
        from unittest.mock import patch
        with patch.object(module, "ESCALATION_STARTUP_WAIT_SECONDS", 0.01), \
                self.assertLogs("escalation_manager", level="WARNING"):
            asyncio.run(scenario(False))

    def test_a_notify_service_that_loads_late_still_gets_the_escalation(self):
        async def scenario(loads_after):
            manager = self._manager()
            attempts = []

            async def send(_kind, _cfg, _ctx, *, repeat_index, only_targets=None):
                attempts.append(only_targets)
                if len(attempts) <= loads_after:
                    raise EscalationDeliveryIncomplete(set(), {"phone": "legacy_notify_service_unavailable"})
                return {"phone"}

            manager._send_notification = send
            await manager.schedule_alarm_escalation({"triggered_at": "t1"})
            await self._finish(manager)
            return len(attempts), manager._active_records("alarm")["alarm:t1"]

        attempts, record = asyncio.run(scenario(2))
        self.assertEqual(attempts, 3)
        self.assertFalse(record.get("skipped_targets"))
        # A service that is really gone ends as skipped.
        attempts, record = asyncio.run(scenario(99))
        self.assertEqual(attempts, 4)
        self.assertEqual(record["skipped_targets"], {"phone": "retry_exhausted"})
        self.assertEqual(record["state"], "completed")

    def test_failure_codes_are_classified(self):
        import escalation_manager as module
        for code in ("html5_subscription_expired", "mobile_registration_missing", "target_excluded",
                     "device_disabled", "rubise_native_device_paused",
                     "html5_registration_removed", "html5_disabled", "user_absent"):
            self.assertTrue(module.escalation_failure_is_permanent(code), code)
        for code in ("companion_timeout", "companion_device_offline", "notification_transport_outcome_unknown",
                     # What a notify service still loading at startup looks like.
                     "companion_notify_service_unavailable", "html5_entity_missing",
                     "html5_temporarily_unavailable", "html5_pending_reload", "html5_unknown",
                     "delivery_failed", ""):
            self.assertFalse(module.escalation_failure_is_permanent(code), code)

    def test_history_sink_failure_does_not_turn_delivery_into_retry(self):
        async def scenario():
            manager = EscalationManager(
                types.SimpleNamespace(bus=types.SimpleNamespace(async_fire=lambda *args: None)),
                types.SimpleNamespace(),
            )

            async def delivered(*args, **kwargs):
                return {"phone"}

            async def fail_history(*args, **kwargs):
                raise RuntimeError("audit sink unavailable")

            manager._send_notification = delivered
            manager._log_history = fail_history
            with self.assertLogs("escalation_manager", level="ERROR"):
                await manager._send("alarm", {"fire_event": False}, {}, repeat_index=1)

        asyncio.run(scenario())

    def test_task_creation_failure_closes_coroutine_owner(self):
        class RejectingHass:
            def async_create_task(self, _coro):
                raise RuntimeError("task owner unavailable")

        class CloseTracked:
            closed = False

            def close(self):
                self.closed = True

        tracked = CloseTracked()
        manager = EscalationManager(RejectingHass(), object())
        manager._run = lambda _kind, _key: tracked

        with self.assertRaisesRegex(RuntimeError, "task owner unavailable"):
            manager._start_task("alarm", "alarm:test")

        self.assertTrue(tracked.closed)
        self.assertNotIn("alarm:test", manager._tasks)

    def test_restart_resumes_persisted_deadline_without_creating_new_record(self):
        key = "alarm:2026-08-01T10:00:00+00:00"
        data = {
            "state": "triggered",
            "escalation": {
                "alarm": {"enabled": True},
                "sos": {"enabled": False},
                "runtime": {
                    "active_alarm_escalations": {
                        key: {
                            "kind": "alarm",
                            "scheduled_at": "2026-08-01T10:00:01+00:00",
                            "next_at": "2026-08-01T10:10:00+00:00",
                            "payload": {"triggered_at": "2026-08-01T10:00:00+00:00"},
                        }
                    },
                    "active_sos_escalations": {},
                    "history": [],
                },
            },
        }

        class Storage:
            def __init__(self):
                self.data = data
                self.saved = 0

            def get_sos_runtime(self):
                return {}

            async def save(self, **_kwargs):
                self.saved += 1

        manager = EscalationManager(types.SimpleNamespace(), Storage())
        started = []
        manager._start_task = lambda kind, record_key: started.append((kind, record_key))
        asyncio.run(manager.async_restore_pending())
        self.assertEqual(started, [("alarm", key)])
        self.assertEqual(list(manager._active_records("alarm")), [key])

    def test_completed_incident_is_not_replayed_after_restart(self):
        key = "alarm:2026-08-01T10:00:00+00:00"
        storage = types.SimpleNamespace(
            data={
                "state": "triggered",
                "escalation": {
                    "alarm": {"enabled": True},
                    "sos": {"enabled": False},
                    "runtime": {
                        "active_alarm_escalations": {
                            key: {
                                "state": "completed",
                                "scheduled_at": "2026-08-01T10:00:01+00:00",
                                "next_at": None,
                                "payload": {"triggered_at": "2026-08-01T10:00:00+00:00"},
                            }
                        },
                        "active_sos_escalations": {},
                        "history": [],
                    },
                },
            },
            get_sos_runtime=lambda: {},
        )
        async def save(**_kwargs):
            return None
        storage.save = save
        manager = EscalationManager(types.SimpleNamespace(), storage)
        started = []
        manager._start_task = lambda kind, record_key: started.append((kind, record_key))
        asyncio.run(manager.async_restore_pending())
        self.assertEqual(started, [])
        self.assertIn(key, manager._active_records("alarm"))

class EscalationBackupTests(unittest.TestCase):
    def test_backup_warns_when_escalation_enabled(self):
        data = {
            "notifications": {"devices": {}, "groups": {"all": []}},
            "escalation": {
                "alarm": {"enabled": True, "targets": {"groups": ["all"], "devices": []}},
                "sos": {"enabled": False},
            },
        }
        backup = build_backup(data, {"sections": ["escalation"]})
        self.assertTrue(any(item["code"] == "escalation_enabled_review" for item in backup["warnings"]))

    def test_compare_warns_for_missing_escalation_targets(self):
        current = {"notifications": {"groups": {"all": []}, "devices": {}}}
        backup = build_backup(
            {
                "notifications": {"groups": {"all": [], "family": ["phone"]}, "devices": {"phone": {"enabled": True}}},
                "escalation": {
                    "alarm": {"enabled": True, "targets": {"groups": ["family"], "devices": ["phone"]}},
                    "sos": {"enabled": False},
                },
            },
            {"sections": ["escalation"]},
        )
        result = compare_backup(current, backup, ["escalation"])
        warnings = result["sections"]["escalation"]["warnings"]
        self.assertTrue(any(item["code"] == "escalation_targets_missing" for item in warnings))


if __name__ == "__main__":
    unittest.main()
