from __future__ import annotations

import unittest

from mqtt_diagnostics import MAX_MQTT_PAYLOAD_BYTES, MQTTDiagnostics, evaluate_binding_payload


class _Manager:
    _binding_topics = {"house/hall/pir": []}
    _tag_reader_topics = {"reader": "house/tag"}

    def _topics(self):
        return {"command": "house/command"}

    def get_status(self):
        return {"available": True, "subscriptions": 1}

    def _mqtt_available(self):
        return True

    def _cfg(self):
        return {"commands": {"enabled": True}}


class MQTTBindingEvaluatorTests(unittest.TestCase):
    def setUp(self):
        self.sensor = {"sensor_type": "pir", "sensor_name": "Hall PIR"}
        self.cfg = {
            "payload_format": "text",
            "active_payloads": ["ON"],
            "inactive_payloads": ["OFF"],
            "ignore_retained": True,
        }

    def test_exact_case_sensitive_mapping(self):
        self.assertTrue(evaluate_binding_payload(b"ON", self.sensor, self.cfg)["accepted"])
        self.assertFalse(evaluate_binding_payload(b"on", self.sensor, self.cfg)["accepted"])

    def test_whitespace_and_windows_line_endings_are_normalized(self):
        result = evaluate_binding_payload(b"  ON\r\n", self.sensor, self.cfg)
        self.assertTrue(result["accepted"])
        self.assertEqual(result["normalized_payload"], "ON")
        self.assertIn("line_endings", result["normalization_changes"])
        self.assertIn("trim_whitespace", result["normalization_changes"])

    def test_windows_cmd_apostrophes_remain_literal_by_default(self):
        result = evaluate_binding_payload(b"'ON'", self.sensor, self.cfg)
        self.assertFalse(result["accepted"])
        self.assertEqual(result["normalized_payload"], "'ON'")
        compatible = {**self.cfg, "strip_surrounding_quotes": True}
        self.assertTrue(evaluate_binding_payload(b"'ON'", self.sensor, compatible)["accepted"])

    def test_retained_message_is_rejected(self):
        result = evaluate_binding_payload(b"ON", self.sensor, self.cfg, retained=True)
        self.assertFalse(result["accepted"])
        self.assertEqual(result["reason"], "retained_message_ignored")

    def test_legacy_empty_mapping_uses_type_default(self):
        result = evaluate_binding_payload(b"OPEN", {"sensor_type": "door"}, {"payload_format": "text"})
        self.assertTrue(result["accepted"])
        self.assertEqual(result["mapped_state"], "open")

    def test_custom_mapping_is_not_replaced_by_default(self):
        cfg = {"payload_format": "text", "active_payloads": ["MOVING"], "inactive_payloads": ["IDLE"]}
        self.assertTrue(evaluate_binding_payload(b"MOVING", self.sensor, cfg)["accepted"])
        self.assertFalse(evaluate_binding_payload(b"ON", self.sensor, cfg)["accepted"])

    def test_json_shared_topic_sensor_id(self):
        cfg = {
            "payload_format": "json",
            "json_state_path": "payload.state",
            "json_sensor_id_path": "payload.id",
            "match_sensor_id": "hall",
            "active_payloads": ["ON"],
            "inactive_payloads": ["OFF"],
        }
        accepted = evaluate_binding_payload('{"payload":{"id":"hall","state":"ON"}}', self.sensor, cfg)
        rejected = evaluate_binding_payload('{"payload":{"id":"other","state":"ON"}}', self.sensor, cfg)
        self.assertTrue(accepted["accepted"])
        self.assertEqual(rejected["reason"], "sensor_id_mismatch")

    def test_oversized_payload_is_rejected_before_decode_or_parse(self):
        result = evaluate_binding_payload(
            b"X" * (MAX_MQTT_PAYLOAD_BYTES + 1), self.sensor, self.cfg
        )
        self.assertFalse(result["accepted"])
        self.assertEqual(result["reason"], "payload_too_large")
        self.assertNotIn("raw_bytes", result)


class MQTTDiagnosticsBufferTests(unittest.TestCase):
    def test_sensitive_topics_hide_payload(self):
        diagnostics = MQTTDiagnostics(_Manager())
        event = diagnostics.add_event(topic="house/command", payload='{"code":"1234"}', result="observed")
        self.assertTrue(event["payload_hidden"])
        self.assertNotIn("payload_preview_safe", event)

    def test_buffer_is_bounded(self):
        diagnostics = MQTTDiagnostics(_Manager(), max_events=2)
        for value in ("one", "two", "three"):
            diagnostics.add_event(topic="house/hall/pir", payload=value, result="observed")
        self.assertEqual(len(diagnostics.events(limit=10)), 2)

    def test_identical_rejections_collapse_in_local_buffer(self):
        diagnostics = MQTTDiagnostics(_Manager())
        diagnostics.add_event(topic="house/hall/pir", payload="BAD", result="rejected", reason="payload_not_mapped")
        diagnostics.add_event(topic="house/hall/pir", payload="BAD", result="rejected", reason="payload_not_mapped")
        events = diagnostics.events(limit=10)
        self.assertEqual(len(events), 1)
        self.assertEqual(events[0]["repeat_count"], 2)

    def test_repeated_rejection_is_rate_limited_by_safe_hash(self):
        diagnostics = MQTTDiagnostics(_Manager())
        first = diagnostics.should_publish_rejection(
            binding_id="pir", topic="house/hall/pir", payload=b"BAD", reason="payload_not_mapped"
        )
        second = diagnostics.should_publish_rejection(
            binding_id="pir", topic="house/hall/pir", payload=b"BAD", reason="payload_not_mapped"
        )
        self.assertEqual(first, (True, 0))
        self.assertEqual(second, (False, 1))

    def test_capture_failure_is_isolated(self):
        diagnostics = MQTTDiagnostics(_Manager())
        diagnostics.is_sensitive_topic = lambda _topic: (_ for _ in ()).throw(RuntimeError("diagnostic failure"))
        self.assertIsNone(diagnostics.add_event(topic="house/hall/pir", payload="ON", result="accepted"))


if __name__ == "__main__":
    unittest.main()
