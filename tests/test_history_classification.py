import unittest

from history_classification import (
    INTERNAL_PHONE_DEPARTURE_DIAGNOSTIC_ACTIONS,
    classify_history_event,
    count_internal_history_diagnostics,
    count_visible_timeline_activity,
    count_visible_user_activity,
    is_internal_history_diagnostic,
    visible_user_activity_entries,
)


class HistoryClassificationTests(unittest.TestCase):
    def test_exact_phone_refresh_diagnostics_are_internal(self):
        for action in INTERNAL_PHONE_DEPARTURE_DIAGNOSTIC_ACTIONS:
            self.assertTrue(is_internal_history_diagnostic(action))
            self.assertTrue(is_internal_history_diagnostic({"action": action}))

    def test_similar_and_future_location_events_remain_visible(self):
        self.assertFalse(is_internal_history_diagnostic("location_aware_location_refresh_no_response"))
        self.assertFalse(is_internal_history_diagnostic("location_aware_future_diagnostic"))
        self.assertFalse(is_internal_history_diagnostic("arm_away"))

    def test_visible_entries_preserve_order_and_input(self):
        entries = [
            {"action": "arm_home"},
            {"action": "disarm", "user_name": "Resident"},
            {"action": "location_aware_location_refresh_requested"},
            {"action": "unknown_future_action"},
        ]
        visible = visible_user_activity_entries(entries)
        self.assertEqual([entry["action"] for entry in visible], ["disarm"])
        self.assertEqual(len(entries), 4)

    def test_unknown_future_records_remain_visible_as_system_events(self):
        classification = classify_history_event({"action": "future_runtime_event"})
        self.assertEqual(classification["view_category"], "system_event")
        self.assertTrue(classification["show_in_timeline"])
        self.assertFalse(classification["show_in_users"])

    def test_unresolved_security_attempts_remain_user_activity(self):
        self.assertTrue(classify_history_event({"action": "failed_pin"})["show_in_users"])

    def test_visible_count_uses_same_classification(self):
        log = {
            "2026-07-22": [
                {"action": "location_aware_location_refresh_completed"},
                {"action": "disarm", "user_name": "Resident"},
            ],
            "2026-07-23": [
                {"action": "location_aware_location_refresh_no_timely_response"},
                {"action": "location_aware_location_refresh_no_response", "user_name": "Resident"},
            ],
        }
        self.assertEqual(count_visible_user_activity(log), 2)
        self.assertEqual(count_visible_timeline_activity(log), 2)
        self.assertEqual(count_internal_history_diagnostics(log), 2)


if __name__ == "__main__":
    unittest.main()
