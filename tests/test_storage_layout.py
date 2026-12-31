from __future__ import annotations

import asyncio
import copy
import unittest

from tests.test_setup_wizard_storage import storage_module


layout = __import__(
    f"{storage_module.__package__}.storage_layout", fromlist=["storage_layout"]
)


class MemoryStore:
    def __init__(self, value=None):
        self.value = copy.deepcopy(value)
        self.saves = []

    async def async_load(self):
        return copy.deepcopy(self.value)

    async def async_save(self, value):
        self.value = copy.deepcopy(value)
        self.saves.append(copy.deepcopy(value))

    async def async_remove(self):
        self.value = None


def manager(main=None):
    instance = object.__new__(layout.SplitStorageLayout)
    instance.main_store = MemoryStore(main)
    instance.history_store = MemoryStore()
    instance.migration_store = MemoryStore()
    instance.recovery_store = MemoryStore()
    instance.cleanup_store = MemoryStore()
    instance.last_report = None
    return instance


class SplitStorageLayoutTests(unittest.TestCase):
    def test_unpromoted_modes_preserve_legacy_configuration(self):
        source = {"schema_version": 1, "modes": {"armed_away": {"enabled": True}},
                  "delays": {"exit_away": 37},
                  "armed_modes_policy": {"armed_away": {"trigger_type": "entry"}}}
        projected = layout.configuration_payload(source, "generation")
        self.assertEqual(projected["delays"], source["delays"])
        self.assertEqual(projected["armed_modes_policy"], source["armed_modes_policy"])

    def test_missing_builtin_modes_preserve_legacy_configuration(self):
        source = {"schema_version": 1,
                  "modes": {"armed_home": copy.deepcopy(layout.DEFAULT_MODES["armed_home"])},
                  "delays": {"exit_away": 37},
                  "armed_modes_policy": {"armed_away": {"enabled": False}}}
        projected = layout.configuration_payload(source, "generation")
        self.assertEqual(projected["delays"], source["delays"])
        self.assertEqual(projected["armed_modes_policy"], source["armed_modes_policy"])

    def test_generation_cleanup_recovers_both_activation_outcomes(self):
        instance = layout.SplitStorageLayout(None, MemoryStore())
        source = {"schema_version": 1, "activity_log": {"day": []}}
        asyncio.run(instance.save_history(source, "old"))
        asyncio.run(instance.save_history(source, "staged"))
        instance.activate_generation("old")
        asyncio.run(instance.queue_generation_cleanup("old", "staged"))

        asyncio.run(instance.cleanup_pending_generations("old"))

        self.assertIsNotNone(
            asyncio.run(instance._generation_store("old").async_load())
        )
        self.assertIsNone(
            asyncio.run(instance._generation_store("staged").async_load())
        )
        self.assertEqual(
            asyncio.run(instance.cleanup_store.async_load())["pending"], []
        )

        asyncio.run(instance.save_history(source, "new"))
        asyncio.run(instance.queue_generation_cleanup("old", "new"))
        instance.activate_generation("new")
        asyncio.run(instance.cleanup_pending_generations("new"))

        self.assertIsNone(
            asyncio.run(instance._generation_store("old").async_load())
        )
        self.assertIsNotNone(
            asyncio.run(instance._generation_store("new").async_load())
        )
        self.assertEqual(
            asyncio.run(instance.cleanup_store.async_load())["pending"], []
        )

    def test_generation_stores_are_isolated_and_only_inactive_can_be_removed(self):
        instance = layout.SplitStorageLayout(None, MemoryStore())
        first = {"schema_version": 1, "activity_log": {"day": [{"id": 1}]}}
        second = {"schema_version": 1, "activity_log": {"day": [{"id": 2}]}}

        asyncio.run(instance.save_history(first, "generation-first"))
        instance.activate_generation("generation-first")
        asyncio.run(instance.save_history(second, "generation-second"))
        instance.activate_generation("generation-second")

        self.assertFalse(asyncio.run(instance.remove_generation("generation-second")))
        self.assertTrue(asyncio.run(instance.remove_generation("generation-first")))
        self.assertIsNone(
            asyncio.run(instance._generation_store("generation-first").async_load())
        )
        self.assertIsNotNone(
            asyncio.run(instance._generation_store("generation-second").async_load())
        )

    def test_restore_history_delta_preserves_only_concurrent_observations(self):
        baseline = {
            "activity_log": {"day": [{"id": "old"}]},
            "sensor_stats": {"door": {"last_seen": "old"}},
        }
        live = copy.deepcopy(baseline)
        live["activity_log"]["day"].append({"id": "during-restore"})
        live["sensor_stats"]["door"]["last_seen"] = "new"
        target = {
            "activity_log": {"day": [{"id": "from-backup"}]},
            "sensor_stats": {"door": {"last_seen": "from-backup"}},
        }

        layout.merge_history_runtime_delta(target, baseline, live)

        self.assertEqual(
            target["activity_log"]["day"],
            [{"id": "from-backup"}, {"id": "during-restore"}],
        )
        self.assertEqual(target["sensor_stats"]["door"]["last_seen"], "new")

    def test_restore_history_delta_keeps_append_after_bounded_list_pruning(self):
        baseline = {
            "activity_log": {"day": [{"id": "one"}, {"id": "two"}]},
        }
        live = {
            "activity_log": {"day": [{"id": "two"}, {"id": "new"}]},
        }
        target = {
            "activity_log": {"day": [{"id": "from-backup"}]},
        }

        layout.merge_history_runtime_delta(target, baseline, live)

        self.assertEqual(
            target["activity_log"]["day"],
            [{"id": "from-backup"}, {"id": "new"}],
        )

    def test_restore_history_delta_merges_path_created_during_restore(self):
        baseline = {}
        live = {"activity_log": {"day": [{"id": "new"}]}}
        target = {"activity_log": {"day": [{"id": "from-backup"}]}}

        layout.merge_history_runtime_delta(target, baseline, live)

        self.assertEqual(
            target["activity_log"]["day"],
            [{"id": "from-backup"}, {"id": "new"}],
        )
    def test_history_head_finalizes_interrupted_write_after_document_commit(self):
        instance = layout.SplitStorageLayout(None, MemoryStore())
        generation = "generation-finalize"
        first = {"schema_version": 1, "activity_log": {"day": [{"id": 1}]}}
        second = {"schema_version": 1, "activity_log": {"day": [{"id": 2}]}}
        asyncio.run(instance.save_history(first, generation))
        document = layout.history_document(second, generation, sequence=2)
        preparing = {
            "version": layout.HISTORY_HEAD_STORE_VERSION,
            "generation": generation,
            "state": "preparing",
            "sequence": 2,
            "payload_checksum": document["payload_checksum"],
            "previous_sequence": 1,
            "previous_payload_checksum": layout.history_document(
                first, generation, sequence=1
            )["payload_checksum"],
            "prepared_at": "test",
        }
        asyncio.run(instance._generation_head_store(generation).async_save(preparing))
        asyncio.run(instance._generation_store(generation).async_save(document))
        configuration = layout.configuration_payload(second, generation)

        composed = asyncio.run(instance.load_composed(configuration))

        head = asyncio.run(instance._generation_head_store(generation).async_load())
        self.assertEqual(head["state"], "committed")
        self.assertEqual(head["sequence"], 2)
        self.assertEqual(composed["activity_log"], second["activity_log"])

    def test_history_head_rolls_back_interrupted_write_before_document_commit(self):
        instance = layout.SplitStorageLayout(None, MemoryStore())
        generation = "generation-rollback"
        first = {"schema_version": 1, "activity_log": {"day": [{"id": 1}]}}
        second = {"schema_version": 1, "activity_log": {"day": [{"id": 2}]}}
        asyncio.run(instance.save_history(first, generation))
        previous = asyncio.run(instance._generation_store(generation).async_load())
        next_document = layout.history_document(second, generation, sequence=2)
        preparing = {
            "version": layout.HISTORY_HEAD_STORE_VERSION,
            "generation": generation,
            "state": "preparing",
            "sequence": 2,
            "payload_checksum": next_document["payload_checksum"],
            "previous_sequence": 1,
            "previous_payload_checksum": previous["payload_checksum"],
            "prepared_at": "test",
        }
        asyncio.run(instance._generation_head_store(generation).async_save(preparing))
        configuration = layout.configuration_payload(first, generation)

        composed = asyncio.run(instance.load_composed(configuration))

        head = asyncio.run(instance._generation_head_store(generation).async_load())
        self.assertEqual(head["state"], "committed")
        self.assertEqual(head["sequence"], 1)
        self.assertEqual(composed["activity_log"], first["activity_log"])
    def test_history_head_rejects_older_checksum_valid_document(self):
        instance = layout.SplitStorageLayout(None, MemoryStore())
        generation = "generation-watermark"
        first = {"schema_version": 1, "activity_log": {"day": [{"id": 1}]}}
        second = {"schema_version": 1, "activity_log": {"day": [{"id": 2}]}}
        asyncio.run(instance.save_history(first, generation))
        old_document = copy.deepcopy(
            asyncio.run(instance._generation_store(generation).async_load())
        )
        asyncio.run(instance.save_history(second, generation))
        instance.activate_generation(generation)
        asyncio.run(instance._generation_store(generation).async_save(old_document))
        configuration = layout.configuration_payload(second, generation)

        with self.assertRaisesRegex(ValueError, "history_head_mismatch"):
            asyncio.run(instance.load_composed(configuration))

    def test_legacy_history_without_head_is_promoted_on_load(self):
        instance = layout.SplitStorageLayout(None, MemoryStore())
        generation = "generation-legacy-head"
        source = {"schema_version": 1, "activity_log": {"day": [{"id": 1}]}}
        document = layout.history_document(source, generation)
        asyncio.run(instance._generation_store(generation).async_save(document))
        configuration = layout.configuration_payload(source, generation)

        composed = asyncio.run(instance.load_composed(configuration))

        self.assertEqual(composed["activity_log"], source["activity_log"])
        head = asyncio.run(instance._generation_head_store(generation).async_load())
        self.assertEqual(head["sequence"], 0)
        self.assertEqual(head["payload_checksum"], document["payload_checksum"])
    def test_configuration_projection_size_is_history_independent(self):
        class HistorySentinel:
            def __deepcopy__(self, _memo):
                raise AssertionError("configuration projection copied history")

        base = {
            "schema_version": 1,
            "ui": {"language": "en"},
            "activity_log": {"day": [{"id": 1}]},
        }
        large = copy.deepcopy(base)
        large["activity_log"]["day"] = [
            {"id": index, "payload": "x" * 1000} for index in range(10000)
        ]

        compact_base = layout.configuration_payload(base, "generation")
        compact_large = layout.configuration_payload(large, "generation")

        self.assertEqual(compact_base, compact_large)
        sentinel = copy.deepcopy(base)
        sentinel["activity_log"] = {"day": [HistorySentinel()]}
        self.assertNotIn(
            "activity_log",
            layout.configuration_payload(sentinel, "generation"),
        )

    def test_partition_preserves_mixed_settings_and_unknown_fields(self):
        value = {
            "schema_version": 1,
            "unknown_additive": {"preserve": True},
            "activity_log": {"2026-09-09": [{"sensor_id": "door"}]},
            "phone_departure_history": {
                "enabled": True,
                "retention_days": 30,
                "records": [{"id": "departure"}],
            },
            "notifications": {
                "enabled": True,
                "history": {
                    "retention_days": 90,
                    "records": [{"id": "delivery"}],
                },
            },
            "rf_bridge": {
                "enabled": True,
                "paired_sensors": {"door": {"id": "door"}},
                "bursts": [{"id": "burst"}],
            },
        }
        generation = "generation-a"
        configuration = layout.configuration_payload(value, generation)
        history = layout.history_document(value, generation)

        self.assertNotIn("activity_log", configuration)
        self.assertNotIn("records", configuration["phone_departure_history"])
        self.assertEqual(configuration["notifications"]["history"]["retention_days"], 90)
        self.assertNotIn("records", configuration["notifications"]["history"])
        self.assertNotIn("bursts", configuration["rf_bridge"])
        self.assertEqual(configuration["rf_bridge"]["paired_sensors"]["door"]["id"], "door")
        self.assertEqual(configuration["unknown_additive"], {"preserve": True})
        recomposed = layout.compose(configuration, history)
        expected = copy.deepcopy(value)
        expected["_storage_layout"] = configuration["_storage_layout"]
        self.assertEqual(recomposed, expected)

    def test_migration_writes_history_before_activation_and_retains_exact_source(self):
        source = {"schema_version": 1, "activity_log": {"day": [{"id": 1}]}}
        instance = manager(source)

        result, report = asyncio.run(instance.migrate(source, copy.deepcopy(source)))

        self.assertTrue(report["committed"])
        self.assertEqual(instance.recovery_store.value["data"], source)
        self.assertEqual(instance.migration_store.value["status"], "complete")
        self.assertNotIn("activity_log", instance.main_store.value)
        self.assertEqual(result["activity_log"], source["activity_log"])

    def test_active_generation_requires_matching_verified_history(self):
        source = {"schema_version": 1, "activity_log": {"day": []}}
        generation = "expected"
        configuration = layout.configuration_payload(source, generation)
        instance = manager(configuration)
        instance.history_store.value = layout.history_document(source, "other")

        with self.assertRaisesRegex(ValueError, "history_generation_mismatch"):
            asyncio.run(instance.load_composed(configuration))

    def test_active_layout_requires_supported_history_schema(self):
        source = {"schema_version": 1, "activity_log": {"day": []}}
        generation = "expected"
        configuration = layout.configuration_payload(source, generation)
        configuration["_storage_layout"]["history_schema_version"] = 99
        instance = manager(configuration)
        instance.history_store.value = layout.history_document(source, generation)

        with self.assertRaisesRegex(ValueError, "history_schema_unsupported"):
            asyncio.run(instance.load_composed(configuration))

    def test_restart_finishes_journal_only_after_active_store_verifies(self):
        source = {"schema_version": 1, "activity_log": {}}
        generation = "active"
        configuration = layout.configuration_payload(source, generation)
        instance = manager(configuration)
        instance.history_store.value = layout.history_document(source, generation)
        instance.migration_store.value = {
            "status": "verifying",
            "generation": generation,
        }

        asyncio.run(instance.load_composed(configuration))

        self.assertEqual(
            instance.migration_store.value["status"],
            "complete_after_restart",
        )

    def test_recovery_removal_requires_completed_migration(self):
        instance = manager()
        instance.recovery_store.value = {"data": {"schema_version": 1}}
        instance.migration_store.value = {"status": "verifying"}

        with self.assertRaisesRegex(ValueError, "recovery_in_use"):
            asyncio.run(instance.remove_recovery())
        self.assertIsNotNone(instance.recovery_store.value)

        instance.migration_store.value["status"] = "complete"
        self.assertTrue(asyncio.run(instance.remove_recovery()))
        self.assertIsNone(instance.recovery_store.value)

    def test_recovery_removal_fails_closed_without_journal(self):
        instance = manager()
        instance.recovery_store.value = {"data": {"schema_version": 1}}

        with self.assertRaisesRegex(ValueError, "recovery_in_use"):
            asyncio.run(instance.remove_recovery())

        self.assertIsNotNone(instance.recovery_store.value)

    def test_migration_retains_a_different_original_recovery_source(self):
        source = {"schema_version": 1, "activity_log": {"day": []}}
        instance = manager(source)
        instance.recovery_store.value = {
            "source_checksum": layout.checksum({"schema_version": 1, "other": True}),
            "data": {"schema_version": 1, "other": True},
        }
        retained = copy.deepcopy(instance.recovery_store.value)

        result, report = asyncio.run(
            instance.migrate(source, copy.deepcopy(source))
        )

        self.assertEqual(instance.recovery_store.value, retained)
        self.assertTrue(report["committed"])
        self.assertEqual(result["activity_log"], source["activity_log"])
        self.assertEqual(
            instance.migration_store.value["recovery_source_checksum"],
            retained["source_checksum"],
        )


if __name__ == "__main__":
    unittest.main()
