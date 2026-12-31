from __future__ import annotations

import unittest

from external_event_contract import (
    MAX_EXTERNAL_EVENT_SOURCES,
    validate_external_event_sources,
    validate_input_adapters,
)


def _source(**patch):
    source = {
        "id": "source_1",
        "label": "External bridge",
        "event_type": "custom_alarm_event",
        "enabled": True,
        "field_mappings": {"sensor_id": "device_id", "state": "state"},
    }
    source.update(patch)
    return source


class ExternalEventContractTests(unittest.TestCase):
    def test_valid_source_is_accepted_without_mutation(self):
        sources = [_source()]
        self.assertIs(validate_external_event_sources(sources), sources)

    def test_malformed_records_and_mappings_are_rejected(self):
        invalid = (
            ["not-an-object"],
            [_source(event_type="state changed")],
            [_source(field_mappings=[])],
            [_source(field_mappings={"state": "state"})],
            [_source(field_mappings={"sensor_id": "id", "secret": "token"})],
            [_source(enabled="yes")],
            [_source(), _source()],
        )
        for sources in invalid:
            with self.subTest(sources=sources), self.assertRaises(ValueError):
                validate_external_event_sources(sources)

    def test_dotted_home_assistant_event_name_is_supported(self):
        validate_external_event_sources([
            _source(event_type="html5_notification.clicked")
        ])

    def test_source_count_is_bounded(self):
        sources = [
            _source(id=f"source_{index}")
            for index in range(MAX_EXTERNAL_EVENT_SOURCES + 1)
        ]
        with self.assertRaises(ValueError):
            validate_external_event_sources(sources)

    def test_input_adapter_requires_valid_entity_and_live_target(self):
        adapter = {
            "id": "adapter_1",
            "enabled": True,
            "entity_id": "event.front_door",
            "target_sensor_id": "front_door",
            "active_states": [],
            "event_types": ["pressed"],
        }
        adapters = [adapter]
        self.assertIs(
            validate_input_adapters(
                adapters, managed_sensor_ids={"front_door"}
            ),
            adapters,
        )
        invalid = (
            ["bad"],
            [{**adapter, "entity_id": "event/front_door"}],
            [{**adapter, "target_sensor_id": "missing"}],
            [{**adapter, "event_types": "pressed"}],
            [adapter, dict(adapter)],
        )
        for adapters in invalid:
            with self.subTest(adapters=adapters), self.assertRaises(ValueError):
                validate_input_adapters(
                    adapters, managed_sensor_ids={"front_door"}
                )


if __name__ == "__main__":
    unittest.main()
