import copy
import asyncio
import importlib.util
import json
from pathlib import Path
from types import SimpleNamespace
import unittest

spec = importlib.util.spec_from_file_location("panel_operations", (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm") / "panel_operations.py")
operations = importlib.util.module_from_spec(spec)
spec.loader.exec_module(operations)

class ReceiptTests(unittest.TestCase):
    def test_real_storage_commits_and_reloads_receipt_with_revision(self):
        from tests.test_storage_contract_runtime import _runtime, canonical_value

        async def scenario():
            storage = _runtime(canonical_value())
            await storage.load()
            storage.data.setdefault("ui", {})["language"] = "pt-PT"
            revision = storage.get_panel_sync_state()["revision"] + 1
            operations.stage(storage, "admin", "durable-op", "ui", {"language": "pt-PT"}, revision)
            await storage.save(emit_config_changed=True, changed_domains={"system"}, operation_id="durable-op")
            restored = _runtime(copy.deepcopy(storage._store.value))
            await restored.load()
            self.assertEqual(revision, restored.get_panel_sync_state()["revision"])
            self.assertEqual(revision, operations.lookup(restored, "admin", "durable-op", "ui", {"language": "pt-PT"})["revision"])
        asyncio.run(scenario())

    def test_receipts_survive_restart_and_reject_changed_payload(self):
        storage = SimpleNamespace(data={})
        operations.stage(storage, "admin", "op-1", "mqtt", {"password": "private-value"}, 9)
        restored = SimpleNamespace(data=copy.deepcopy(storage.data))
        self.assertEqual(9, operations.lookup(restored, "admin", "op-1", "mqtt", {"password": "private-value"})["revision"])
        self.assertNotIn("private-value", json.dumps(storage.data))
        with self.assertRaisesRegex(ValueError, "operation_id_reused"):
            operations.lookup(restored, "admin", "op-1", "mqtt", {"password": "different"})
        self.assertIsNone(operations.lookup(restored, "other-admin", "op-1", "mqtt", {"password": "private-value"}))

    def test_bounds_expiry_and_command_receipts(self):
        storage = SimpleNamespace(data={})
        operations.stage(storage, "admin", "command", "users_add", {"name": "A"}, 1)
        self.assertEqual(
            1,
            operations.lookup(storage, "admin", "command", "users_add", {"name": "A"})["revision"],
        )
        for index in range(operations.MAX_RECEIPTS + 3):
            operations.stage(storage, "admin", str(index), "ui", {"language": "en"}, index)
        state = storage.data[operations.ROOT]
        self.assertEqual(operations.MAX_RECEIPTS, len(state["receipts"]))
        for receipt in state["receipts"].values():
            receipt["expires_at"] = 0
        self.assertIsNone(operations.lookup(storage, "admin", str(index), "ui", {"language": "en"}))

    def test_outcomes_are_allowlisted_and_actor_scoped(self):
        storage = SimpleNamespace(data={})
        operations.stage(
            storage,
            "admin",
            "create-module",
            "POST /api/home_alarm/esphome_builder/module#create",
            {"module": {"label": "Panel"}},
            4,
            outcome={
                "module_id": "esp_123",
                "result": "ok",
                "api_key": "must-not-be-stored",
                "yaml": "secret-bearing-artifact",
            },
        )
        receipt = operations.outcome(storage, "admin", "create-module")
        self.assertEqual(
            {"module_id": "esp_123", "result": "ok"},
            receipt["outcome"],
        )
        self.assertIsNone(operations.outcome(storage, "another-admin", "create-module"))
        serialized = json.dumps(storage.data)
        self.assertNotIn("must-not-be-stored", serialized)
        self.assertNotIn("secret-bearing-artifact", serialized)

    def test_corrupt_receipt_authority_fails_closed(self):
        invalid_values = [
            {operations.ROOT: {"key": "bad", "receipts": {}}},
            {operations.ROOT: {"key": "0" * 64, "receipts": {"bad": {}}}},
            {operations.ROOT: {
                "key": "0" * 64,
                "receipts": {
                    "1" * 64: {
                        "digest": "2" * 64,
                        "revision": 1,
                        "expires_at": float("nan"),
                        "outcome": {},
                    }
                },
            }},
            {operations.ROOT: {
                "key": "0" * 64,
                "receipts": {
                    "1" * 64: {
                        "digest": "2" * 64,
                        "revision": 1,
                        "expires_at": 9999999999,
                        "outcome": {"status": {"nested": "invalid"}},
                    }
                },
            }},
        ]
        for value in invalid_values:
            with self.subTest(value=value):
                storage = SimpleNamespace(data=value)
                with self.assertRaisesRegex(
                    ValueError, "panel_receipt_storage_invalid"
                ):
                    operations.outcome(storage, "admin", "operation")

if __name__ == "__main__":
    unittest.main()
