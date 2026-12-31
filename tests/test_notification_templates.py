from __future__ import annotations

import unittest
import unittest.mock

import notification_i18n
import notification_templates


class NotificationTemplateTests(unittest.TestCase):
    def test_name_free_projection_omits_configuration_in_every_catalog(self):
        for locale in notification_i18n.MESSAGES:
            for event in notification_templates.EVENT_DEFINITIONS:
                with self.subTest(locale=locale, event=event):
                    projection = notification_templates.render_name_free_speech(
                        locale, event, {"sensor": "PRIVATE_SENSOR", "sensor_name": "PRIVATE_SENSOR",
                        "mode_label": "PRIVATE_MODE", "remaining_seconds": 30})
                    self.assertIsNotNone(projection)
                    self.assertNotIn("PRIVATE", str(projection))
                    self.assertNotIn("{", projection["title"] + projection["body"])

    def test_name_free_entry_preserves_instruction_and_countdown(self):
        projection = notification_templates.render_name_free_speech(
            "en", "entry_delay_started", {"sensor_name": "sensor_1", "remaining_seconds": 30})
        self.assertIn("Disarm", projection["body"])
        self.assertIn(notification_templates.format_notification_duration(30, "en"), projection["body"])
        self.assertNotIn("sensor_1", projection["body"])
        self.assertIsNone(notification_templates.render_name_free_speech("en", "unknown_event"))

    def test_name_free_speech_uses_the_message_editor_text_without_names(self):
        context = {"sensor": "PRIVATE_SENSOR", "sensor_name": "PRIVATE_SENSOR", "zone": "PRIVATE_ZONE"}
        projection = notification_templates.render_name_free_speech(
            "en", "alarm_triggered", context,
            {"title": "Break-in at home! {sensor} in {zone}.", "message": "Call Rui now."},
        )
        self.assertEqual(projection["title"], "Break-in at home!")
        self.assertEqual(projection["body"], "Call Rui now.")
        self.assertNotIn("PRIVATE", str(projection))

    def test_custom_text_made_only_of_names_falls_back_to_the_catalog(self):
        context = {"sensor": "PRIVATE_SENSOR", "sensor_name": "PRIVATE_SENSOR"}
        catalog = notification_templates.render_name_free_speech("en", "alarm_triggered", context)
        projection = notification_templates.render_name_free_speech(
            "en", "alarm_triggered", context, {"title": "{sensor}"},
        )
        self.assertEqual(projection["title"], catalog["title"])
        self.assertNotIn("PRIVATE", str(projection))

    def test_rendered_fields_expose_the_custom_source_for_speech(self):
        data = {"notifications": {"message_templates": {
            "enabled": True,
            "language_overrides": {"en": {"alarm_triggered": {"title": "Break-in! {sensor}"}}},
        }}}
        result = notification_templates.render_notification_template_fields(
            data, "alarm_triggered", "en", {"sensor": "Door"},
        )
        self.assertEqual(result["custom_sources"].get("title"), "Break-in! {sensor}")

    def test_default_mode_label_follows_device_language_but_custom_label_is_kept(self):
        default = {"mode": "Home", "armed_mode": "armed_home", "mode_label_source": "translated_default"}
        custom = {"mode": "Kids Home", "armed_mode": "armed_home", "mode_label_source": "custom"}
        self.assertEqual(notification_i18n.resolve_mode_label("de", default), "Zuhause")
        self.assertEqual(notification_i18n.resolve_mode_label("de", custom), "Kids Home")
        self.assertEqual(notification_i18n.resolve_mode_label("de", {"mode": "Home"}), "Home")
        for lang, expected in (("de", "Zuhause"), ("en", "Home")):
            context = notification_templates.template_context("alarm_armed", default, language=lang)
            self.assertEqual(context["mode_label"], expected)
        context = notification_templates.template_context("alarm_armed", custom, language="de")
        self.assertEqual(context["mode_label"], "Kids Home")

    def test_current_mode_shows_the_mode_name_not_the_state_id(self):
        # Callers pass the raw alarm state; the "already armed in ..." text
        # must name the mode in the device language.
        for lang in ("en", "fr", "de"):
            with self.subTest(lang=lang):
                context = notification_templates.template_context(
                    "arm_request_already_armed", {"current_mode": "armed_away"}, language=lang)
                self.assertEqual(
                    context["current_mode"],
                    notification_i18n.get_notification_label(lang, "modes", "armed_away"),
                )
                self.assertNotIn("armed_away", context["current_mode"])
        self.assertEqual(
            notification_templates.template_context(
                "arm_request_already_armed", {"current_mode": "Kids Home"}, language="fr")["current_mode"],
            "Kids Home",
        )
        self.assertEqual(
            notification_templates.template_context("arm_request_already_armed", {}, language="fr")["current_mode"],
            "",
        )

    def test_sos_trigger_source_id_is_rendered_as_label(self):
        context = notification_templates.template_context(
            "sos_triggered", {"trigger": "card_gesture", "mode": "Away"}, language="en")
        self.assertEqual(context["trigger"], "Card gesture")
        rendered = notification_i18n.build_notification(
            "sos_triggered", {"trigger": "pin", "mode": "Away", "armed_mode": "armed_away"}, "en")
        self.assertNotIn("pin •", str(rendered))
        self.assertIn("PIN", str(rendered))

    def test_template_time_respects_explicit_timezone_and_clock_format(self):
        context_12h = notification_templates.template_context(
            "alarm_triggered",
            {
                "time_zone": "America/New_York",
                "clock_format": "12h",
            },
            language="en",
        )
        context_24h = notification_templates.template_context(
            "alarm_triggered",
            {
                "time_zone": "Europe/Lisbon",
                "clock_format": "24h",
            },
            language="en",
        )
        self.assertRegex(context_12h["time"], r"^\d{1,2}:\d{2} (AM|PM)$")
        self.assertRegex(context_24h["time"], r"^\d{2}:\d{2}$")

    def test_phone_departure_identity_is_rendered_from_context(self):
        rendered = notification_templates.render_notification_template_fields(
            {},
            "phone_departure_arm_success",
            "en",
            {
                "departure_actor_name": "Household member",
                "departure_trigger_entity_id": "person.household_member",
                "armed_mode": "armed_away",
            },
        )

        self.assertIn("Household member", rendered["rendered"]["message"])
        self.assertNotIn("?", rendered["rendered"]["message"])

    def test_phone_departure_default_names_everyone_and_the_time(self):
        rendered = notification_templates.render_notification_template_fields(
            {},
            "phone_departure_arm_success",
            "en",
            {
                "departure_actor_name": "User X",
                "departure_subject_names": ["User X", "User Y"],
                "departure_subject_count": 2,
                "armed_mode": "armed_away",
                "time": "16:00",
            },
        )
        self.assertEqual(
            "Alarm armed by phone departure at 16:00 after User X and User Y left.",
            rendered["rendered"]["message"],
        )

    def test_phone_departure_default_has_names_and_time_in_every_language(self):
        for language in notification_i18n.SUPPORTED_NOTIFICATION_LANGUAGES:
            with self.subTest(language=language):
                rendered = notification_templates.render_notification_template_fields(
                    {},
                    "phone_departure_arm_success",
                    language,
                    {
                        "departure_actor_name": "Alpha",
                        "departure_subject_names": ["Alpha", "Bravo", "Charlie"],
                        "armed_mode": "armed_away",
                        "time": "16:00",
                    },
                )["rendered"]["message"]
                for expected in ("Alpha", "Bravo", "Charlie", "16:00"):
                    self.assertIn(expected, rendered)
                self.assertNotIn("{", rendered)

    def test_departure_names_are_joined_for_the_language(self):
        join = notification_templates.format_departure_subjects
        self.assertEqual("A", join(["A"], "en"))
        self.assertEqual("A and B", join(["A", "B"], "en"))
        self.assertEqual("A, B and C", join(["A", "B", "C"], "en"))
        self.assertEqual("A, B und C", join(["A", "B", "C"], "de"))
        self.assertEqual("A、B和C", join(["A", "B", "C"], "zh-Hans"))
        self.assertEqual("A and B", join(["A", "B"], "unknown"))
        for language in notification_i18n.SUPPORTED_NOTIFICATION_LANGUAGES:
            self.assertIn(language, notification_templates._DEPARTURE_LIST_JOINERS)

    def test_phone_departure_legacy_identity_alias_is_preserved(self):
        context = notification_templates.template_context(
            "phone_departure_quick_arm_prompt",
            {"departure_entity_name": "Tracked phone", "armed_mode": "armed_home"},
            language="en",
        )

        self.assertEqual(context["departure_actor"], "Tracked phone")
        self.assertEqual(context["departure_entity_name"], "Tracked phone")

    def test_phone_departure_missing_identity_uses_localized_fallback(self):
        context = notification_templates.template_context(
            "phone_departure_arm_success",
            {"departure_actor_name": "?", "departure_trigger_entity_id": "person.unresolved"},
            language="pt-PT",
        )

        self.assertEqual(context["departure_actor"], "o dispositivo monitorizado")
        self.assertNotIn("?", context.values())

    def test_phone_departure_backend_generic_fallback_is_localized(self):
        context = notification_templates.template_context(
            "phone_departure_arm_success",
            {
                "departure_actor_name": "Tracked device",
                "departure_actor_source": "generic_fallback",
                "armed_mode": "armed_away",
            },
            language="pt-PT",
        )

        self.assertEqual(context["departure_actor"], "o dispositivo monitorizado")

    def test_phone_departure_placeholders_are_available_to_message_editor(self):
        allowed = notification_templates.allowed_placeholders("phone_departure_quick_arm_prompt")

        self.assertTrue({
            "departure_actor", "departure_person", "departure_device", "departure_profile",
            "departure_subjects", "departure_subject_count", "departure_trigger_policy",
            "departure_trigger_entity_id", "home_zone", "person", "device", "tracker",
        }.issubset(allowed))

    def test_custom_template_renders(self):
        storage = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "overrides": {
                        "en": {
                            "alarm_triggered": {
                                "title": "Alarm from {sensor_name}",
                                "message": "{sensor_name} triggered in {zone_name}",
                            }
                        }
                    },
                }
            }
        }
        rendered = notification_templates.render_notification_template_fields(
            storage,
            "alarm_triggered",
            "en",
            {"sensor": "Hall Motion", "zone": "Entrance"},
        )

        self.assertEqual(rendered["rendered"]["title"], "Alarm from Hall Motion")
        self.assertEqual(rendered["rendered"]["message"], "Hall Motion triggered in Entrance")
        self.assertEqual(rendered["fallback"]["title"], "custom")

    def test_device_override_wins_over_language_override(self):
        storage = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "language_overrides": {
                        "en": {
                            "alarm_triggered": {
                                "title": "Language alarm {sensor_name}",
                                "message": "Language message {sensor_name}",
                            }
                        }
                    },
                    "device_overrides": {
                        "mobile_app_pixel_9": {
                            "alarm_triggered": {
                                "title": "Pixel alarm {sensor_name}",
                                "message": "Pixel message {sensor_name}",
                            }
                        }
                    },
                }
            }
        }

        rendered = notification_templates.render_notification_template_fields(
            storage,
            "alarm_triggered",
            "en",
            {"sensor": "Hall Motion"},
            device_id="mobile_app_pixel_9",
        )

        self.assertEqual(rendered["rendered"]["title"], "Pixel alarm Hall Motion")
        self.assertEqual(rendered["rendered"]["message"], "Pixel message Hall Motion")
        self.assertEqual(rendered["fallback"]["title"], "custom")

    def test_language_override_is_used_when_device_override_is_missing(self):
        storage = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "language_overrides": {
                        "en": {
                            "alarm_triggered": {
                                "title": "Language alarm {sensor_name}",
                                "message": "Language message {sensor_name}",
                            }
                        }
                    },
                    "device_overrides": {
                        "other_device": {
                            "alarm_triggered": {
                                "title": "Other alarm {sensor_name}",
                                "message": "Other message {sensor_name}",
                            }
                        }
                    },
                }
            }
        }

        rendered = notification_templates.render_notification_template_fields(
            storage,
            "alarm_triggered",
            "en",
            {"sensor": "Hall Motion"},
            device_id="mobile_app_pixel_9",
        )

        self.assertEqual(rendered["rendered"]["title"], "Language alarm Hall Motion")

    def test_device_override_invalid_field_falls_back_without_blocking_message(self):
        storage = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "language_overrides": {
                        "en": {
                            "alarm_triggered": {
                                "title": "Language alarm {sensor_name}",
                                "message": "Language message {sensor_name}",
                            }
                        }
                    },
                    "device_overrides": {
                        "mobile_app_pixel_9": {
                            "alarm_triggered": {
                                "title": "Device alarm {pin}",
                                "message": "Device message {sensor_name}",
                            }
                        }
                    },
                }
            }
        }

        rendered = notification_templates.render_notification_template_fields(
            storage,
            "alarm_triggered",
            "en",
            {"sensor": "Hall Motion"},
            device_id="mobile_app_pixel_9",
        )

        self.assertEqual(rendered["rendered"]["title"], "Language alarm Hall Motion")
        self.assertEqual(rendered["fallback"]["title"], "custom")
        self.assertEqual(rendered["rendered"]["message"], "Device message Hall Motion")

    def test_unknown_placeholder_is_rejected_and_falls_back(self):
        validation = notification_templates.validate_template_payload(
            "alarm_triggered",
            {"title": "Alarm {bad_name}", "message": "Alarm from {sensor_name}"},
        )
        self.assertFalse(validation["ok"])
        self.assertEqual(validation["errors"][0]["reason"], "unknown_placeholder")

        storage = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "overrides": {
                        "en": {
                            "alarm_triggered": {
                                "title": "Alarm {bad_name}",
                                "message": "Alarm from {sensor_name}",
                            }
                        }
                    },
                }
            }
        }
        rendered = notification_templates.render_notification_template_fields(
            storage,
            "alarm_triggered",
            "en",
            {"sensor": "Hall Motion"},
        )

        self.assertNotEqual(rendered["fallback"]["title"], "custom")
        self.assertEqual(rendered["fallback"]["message"], "custom")

    def test_format_specs_and_attribute_access_are_refused(self):
        for field in ("{sensor_name:>999999}", "{sensor_name!r}", "{sensor_name.__class__}",
                      "{sensor_name:x^50}"):
            with self.subTest(field=field):
                validation = notification_templates.validate_template_payload(
                    "alarm_triggered", {"title": "Alarm!", "message": f"Alarm: {field}."})
                self.assertFalse(validation["ok"])
                self.assertEqual("unsupported_syntax", validation["errors"][0]["reason"])
                with self.assertRaises(ValueError):
                    notification_templates._render_string(f"x {field}", {"sensor_name": "Hall"})
        # Ordinary punctuation outside a field is still fine.
        ok = notification_templates.validate_template_payload(
            "alarm_triggered", {"title": "Alarm!", "message": "Alarm: {sensor_name}. Check now!"})
        self.assertTrue(ok["ok"], ok["errors"])
        self.assertEqual("Alarm: Hall. {x}", notification_templates._render_string(
            "Alarm: {sensor_name}. {{x}}", {"sensor_name": "Hall"}))

    def test_sensitive_placeholder_is_rejected(self):
        validation = notification_templates.validate_template_payload(
            "alarm_triggered",
            {"title": "Alarm {sensor_name}", "message": "PIN {pin}"},
        )

        self.assertFalse(validation["ok"])
        self.assertTrue(
            any(error["reason"] == "sensitive_placeholder" for error in validation["errors"])
        )

    def test_emergency_template_without_clear_terms_is_warning(self):
        validation = notification_templates.validate_template_payload(
            "sos_incident_created",
            {"title": "A thing happened", "message": "Check the app"},
        )

        self.assertTrue(validation["ok"])
        self.assertTrue(
            any(warning["reason"] == "critical_terms_missing" for warning in validation["warnings"])
        )

    def test_ignored_template_warnings_are_filtered(self):
        validation = notification_templates.validate_template_payload(
            "alarm_triggered",
            {"title": "Alarm", "message": "Door opened"},
        )

        self.assertTrue(validation["warnings"])
        filtered = notification_templates.apply_ignored_template_warnings(
            validation,
            ["missing_placeholder:alarm_state"],
        )

        self.assertLess(len(filtered["warnings"]), len(validation["warnings"]))
        self.assertTrue(
            any(item["warning_id"] == "missing_placeholder:alarm_state" for item in filtered["ignored_warnings"])
        )

    def test_missing_language_falls_back_to_english(self):
        rendered = notification_templates.render_notification_template_fields(
            {},
            "alarm_triggered",
            "not-a-language",
            {"sensor": "Hall"},
        )

        self.assertIn("Alarm", rendered["rendered"]["title"])
        self.assertIn(rendered["fallback"]["title"], {"language_default", "english_default"})

    def _sent(self, templates, event, context=None, *, device_id=None, override=None, devices=None):
        data = {"notifications": {"message_templates": {
            "enabled": True, "language_overrides": {"en": templates}, "device_overrides": devices or {}}}}
        return notification_templates.render_notification_template_fields(
            data, event, "en", context or {}, device_id=device_id, runtime_override=override)["rendered"]

    def test_the_plain_events_text_is_used_by_its_variants(self):
        plain = {"alarm_armed": {"title": "House is locked"}}
        for mode in ("home", "away", "night", "vacation", "custom_bypass"):
            self.assertEqual("House is locked", self._sent(plain, "alarm_armed", {"mode": f"armed_{mode}"})["title"])
        for sent, written in (
            ("alarm_triggered_actionable", "alarm_triggered"),
            ("entry_delay_started_actionable", "entry_delay_started"),
            ("alarm_still_triggered_reminder_actionable", "alarm_still_triggered_reminder"),
            ("sos_incident_created_actionable", "sos_triggered"),
        ):
            with self.subTest(sent=sent):
                text = {written: {"title": "Alarm SOS emergency at home"}}
                self.assertEqual("Alarm SOS emergency at home", self._sent(text, sent)["title"])
        # A field the plain text leaves out keeps the built-in wording.
        self.assertIn("Home", self._sent(plain, "alarm_armed", {"mode": "armed_home", "mode_label": "Home"})["message"])

    def test_a_variants_own_text_wins_and_delivery_does_not_fall_back(self):
        both = {"alarm_armed": {"title": "Any mode", "delivery_behavior": "silent"}, "alarm_armed_home": {"title": "Home only"}}
        self.assertEqual("Home only", self._sent(both, "alarm_armed", {"mode": "armed_home"})["title"])
        self.assertEqual("Any mode", self._sent(both, "alarm_armed", {"mode": "armed_away"})["title"])
        self.assertEqual("Typed now", self._sent(both, "alarm_armed_away", override={"title": "Typed now"})["title"])
        data = {"notifications": {"message_templates": {"enabled": True, "language_overrides": {"en": both}}}}
        delivery = notification_templates.render_notification_template_fields(
            data, "alarm_armed", "en", {"mode": "armed_away"})["delivery"]
        self.assertEqual("event_default", delivery["source"])

    def test_sos_and_duress_texts_are_never_mixed_up(self):
        texts = {"sos_incident_created": {"title": "SOS emergency text"}, "duress_incident_created": {"title": "Duress emergency text"}}
        self.assertEqual("SOS emergency text", self._sent(texts, "sos_triggered", {"profile": "sos"})["title"])
        self.assertEqual("Duress emergency text", self._sent(texts, "sos_triggered", {"profile": "duress"})["title"])
        self.assertNotIn("Duress", self._sent({"duress_incident_created": {"title": "Duress emergency text"}}, "sos_incident_created_actionable")["title"])

    def test_every_text_fallback_names_known_events(self):
        for event, fallbacks in notification_templates.TEXT_FALLBACK_EVENTS.items():
            self.assertTrue({event, *fallbacks} <= set(notification_templates.EVENT_DEFINITIONS), event)

    def test_backend_registry_exposes_expected_event_types(self):
        payload = notification_templates.public_payload({"notifications": {}})
        event_ids = {event["id"] for event in payload["event_types"]}

        self.assertIn("alarm_triggered", event_ids)
        self.assertIn("entry_delay_started", event_ids)
        self.assertIn("entry_delay_started_actionable", event_ids)
        self.assertIn("alarm_still_triggered_reminder", event_ids)
        self.assertIn("alarm_still_triggered_reminder_actionable", event_ids)
        self.assertIn("sos_still_active_reminder_actionable", event_ids)
        self.assertIn("duress_still_active_reminder_actionable", event_ids)
        self.assertIn("sos_incident_created", event_ids)
        self.assertIn("alarm_scheduler_run", event_ids)
        self.assertIn("title", payload["limits"])
        self.assertIn("language_overrides", payload["templates"])
        self.assertIn("device_overrides", payload["templates"])

    def test_delivery_behavior_can_be_saved_without_custom_text(self):
        normalized = notification_templates.normalize_template_payload(
            {"delivery_behavior": "device_default"},
            "alarm_triggered",
        )
        validation = notification_templates.validate_template_payload("alarm_triggered", normalized)

        self.assertEqual(normalized, {"delivery_behavior": "device_default"})
        self.assertTrue(validation["ok"])

    def test_receipt_policy_can_be_saved_without_custom_text(self):
        normalized = notification_templates.normalize_template_payload(
            {"receipt_policy": "request"},
            "alarm_triggered",
        )
        validation = notification_templates.validate_template_payload("alarm_triggered", normalized)

        self.assertEqual(normalized, {"receipt_policy": "request"})
        self.assertTrue(validation["ok"])

    def test_invalid_receipt_policy_is_rejected(self):
        validation = notification_templates.validate_template_payload(
            "alarm_triggered",
            {"receipt_policy": "deliver_for_real"},
        )

        self.assertFalse(validation["ok"])
        self.assertEqual(validation["errors"][0]["reason"], "invalid_receipt_policy")

    def test_delivery_behavior_defaults_are_exposed(self):
        payload = notification_templates.public_payload({"notifications": {}})
        events = {event["id"]: event for event in payload["event_types"]}

        self.assertEqual(events["alarm_triggered"]["default_delivery_behavior"], "device_default")
        self.assertEqual(events["alarm_still_triggered_reminder"]["default_delivery_behavior"], "device_default")
        self.assertEqual(events["sos_incident_created"]["default_delivery_behavior"], "emergency")
        self.assertEqual(events["sensor_alert"]["default_delivery_behavior"], "rule_severity")
        self.assertIn("rule_severity", events["sensor_alert"]["delivery_behaviors"])
        self.assertNotIn("rule_severity", events["alarm_triggered"]["delivery_behaviors"])

    def test_delivery_behavior_resolution_order(self):
        storage = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "language_overrides": {
                        "en": {
                            "alarm_triggered": {"delivery_behavior": "emergency"}
                        }
                    },
                    "device_overrides": {
                        "mobile_app_pixel_9": {
                            "alarm_triggered": {"delivery_behavior": "device_default"}
                        }
                    },
                }
            }
        }

        rendered = notification_templates.render_notification_template_fields(
            storage,
            "alarm_triggered",
            "en",
            {"severity": "emergency"},
            device_id="mobile_app_pixel_9",
        )

        self.assertEqual(rendered["delivery"]["behavior"], "device_default")
        self.assertEqual(rendered["delivery"]["source"], "device_override")
        self.assertIsNone(rendered["delivery"]["severity"])

    def test_alarm_lifecycle_inherits_immutable_mode_severity(self):
        context = {
            "severity": "critical",
            "alarm_mode_key": "armed_home",
            "mode_notification_severity": "warning",
            "mode_notification_resolution": "incident_snapshot",
            "mode_notification_snapshot_at": "2026-07-22T12:00:00+00:00",
        }

        for event_type in (
            "alarm_triggered",
            "alarm_triggered_actionable",
            "alarm_still_triggered_reminder",
            "alarm_still_triggered_reminder_actionable",
        ):
            with self.subTest(event_type=event_type):
                resolved = notification_templates.resolve_notification_delivery_behavior(
                    {}, event_type, "en", context
                )
                self.assertEqual(resolved["behavior"], "warning")
                self.assertEqual(resolved["effective_behavior"], "warning")
                self.assertEqual(resolved["severity"], "warning")
                self.assertEqual(resolved["resolution_source"], "arm_mode")
                self.assertEqual(resolved["mode_key"], "armed_home")

    def test_explicit_device_default_bypasses_mode_severity(self):
        storage = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "device_overrides": {
                        "mobile_app_pixel_9": {
                            "alarm_triggered": {"delivery_behavior": "device_default"}
                        }
                    },
                }
            }
        }
        resolved = notification_templates.resolve_notification_delivery_behavior(
            storage,
            "alarm_triggered",
            "en",
            {
                "alarm_mode_key": "armed_away",
                "mode_notification_severity": "emergency",
                "mode_notification_resolution": "incident_snapshot",
            },
            device_id="mobile_app_pixel_9",
        )

        self.assertEqual(resolved["behavior"], "device_default")
        self.assertIsNone(resolved["severity"])
        self.assertEqual(resolved["source"], "device_override")
        self.assertEqual(resolved["resolution_source"], "message_editor_device_default")

    def test_language_override_precedes_mode_severity(self):
        storage = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "language_overrides": {
                        "en": {"alarm_triggered": {"delivery_behavior": "info"}}
                    },
                }
            }
        }
        resolved = notification_templates.resolve_notification_delivery_behavior(
            storage,
            "alarm_triggered",
            "en",
            {
                "alarm_mode_key": "armed_night",
                "mode_notification_severity": "emergency",
                "mode_notification_resolution": "incident_snapshot",
            },
        )

        self.assertEqual(resolved["behavior"], "info")
        self.assertEqual(resolved["severity"], "info")
        self.assertEqual(resolved["source"], "language_override")
        self.assertEqual(resolved["resolution_source"], "message_editor_language")

    def test_mode_severity_does_not_leak_to_unrelated_events(self):
        context = {
            "alarm_mode_key": "armed_away",
            "mode_notification_severity": "emergency",
            "mode_notification_resolution": "incident_snapshot",
        }
        entry_delay = notification_templates.resolve_notification_delivery_behavior(
            {}, "entry_delay_started", "en", context
        )
        sensor = notification_templates.resolve_notification_delivery_behavior(
            {}, "sensor_alert", "en", {**context, "severity": "warning"}
        )

        self.assertEqual(entry_delay["behavior"], "device_default")
        self.assertIsNone(entry_delay["severity"])
        self.assertEqual(sensor["behavior"], "rule_severity")
        self.assertEqual(sensor["severity"], "warning")

    def test_missing_or_legacy_mode_snapshot_falls_back_safely(self):
        for context in (
            {},
            {
                "alarm_mode_key": "armed_away",
                "mode_notification_severity": "emergency",
                "mode_notification_resolution": "legacy_incident",
            },
            {
                "alarm_mode_key": "armed_away",
                "mode_notification_severity": "loudest",
                "mode_notification_resolution": "incident_snapshot",
            },
        ):
            with self.subTest(context=context):
                resolved = notification_templates.resolve_notification_delivery_behavior(
                    {}, "alarm_triggered", "en", context
                )
                self.assertEqual(resolved["behavior"], "device_default")
                self.assertIsNone(resolved["severity"])
                self.assertEqual(resolved["resolution_source"], "fallback_device_default")

    def test_receipt_policy_resolution_order(self):
        storage = {
            "notifications": {
                "message_templates": {
                    "enabled": True,
                    "language_overrides": {
                        "en": {
                            "alarm_triggered": {"receipt_policy": "disabled"}
                        }
                    },
                    "device_overrides": {
                        "mobile_app_pixel_9": {
                            "alarm_triggered": {"receipt_policy": "request"}
                        }
                    },
                }
            }
        }

        rendered = notification_templates.render_notification_template_fields(
            storage,
            "alarm_triggered",
            "en",
            {},
            device_id="mobile_app_pixel_9",
        )

        self.assertEqual(rendered["receipt_policy"]["policy"], "request")
        self.assertEqual(rendered["receipt_policy"]["source"], "device_override")

    def test_alarm_sos_and_sensor_default_delivery_resolution(self):
        alarm = notification_templates.resolve_notification_delivery_behavior(
            {},
            "alarm_triggered",
            "en",
            {"severity": "emergency"},
        )
        sos = notification_templates.resolve_notification_delivery_behavior(
            {},
            "sos_incident_created",
            "en",
            {},
        )
        sensor = notification_templates.resolve_notification_delivery_behavior(
            {},
            "sensor_alert",
            "en",
            {"severity": "critical"},
        )

        self.assertEqual(alarm["behavior"], "device_default")
        self.assertIsNone(alarm["severity"])
        self.assertEqual(sos["behavior"], "emergency")
        self.assertEqual(sos["severity"], "emergency")
        self.assertEqual(sensor["behavior"], "rule_severity")
        self.assertEqual(sensor["effective_behavior"], "critical")
        self.assertEqual(sensor["severity"], "critical")

    def test_entry_delay_template_uses_readable_remaining_time(self):
        rendered = notification_templates.render_notification_template_fields(
            {},
            "entry_delay_started",
            "en",
            {
                "sensor_name": "Front Door",
                "alarm_state": "armed_away",
                "remaining_seconds": 75,
            },
        )

        self.assertEqual(rendered["rendered"]["title"], "Entry delay started")
        self.assertIn("Front Door", rendered["rendered"]["message"])
        self.assertIn("1 minute", rendered["rendered"]["message"])
        self.assertNotIn("75s", rendered["rendered"]["message"])

    def test_human_duration_formatter_handles_common_ranges(self):
        self.assertEqual(notification_i18n.format_notification_duration(30, "en"), "less than 1 minute")
        self.assertEqual(notification_i18n.format_notification_duration(60, "en"), "1 minute")
        self.assertEqual(notification_i18n.format_notification_duration(300, "en"), "5 minutes")
        self.assertEqual(notification_i18n.format_notification_duration(3600, "en"), "1 hour")
        self.assertEqual(notification_i18n.format_notification_duration(4800, "en"), "1 hour 20 minutes")

    def test_human_duration_formatter_is_localized(self):
        self.assertEqual(notification_i18n.format_notification_duration(30, "pt-PT"), "menos de 1 minuto")
        self.assertEqual(notification_i18n.format_notification_duration(300, "pt-PT"), "5 minutos")
        self.assertEqual(notification_i18n.format_notification_duration(4800, "pt-PT"), "1 hora e 20 minutos")

    def test_human_duration_formatter_uses_the_language_plural_form(self):
        fake = {
            "lt_minute": "<1", "minute": "1 minute", "minutes": "{count} many",
            "minutes_one": "{count} one", "minutes_few": "{count} few",
            "hour": "1 hour", "hours": "{count} hours", "join": " ",
        }
        with unittest.mock.patch.dict(notification_i18n._DURATION_FORMATS, {"ru": fake}):
            spoken = {
                minutes: notification_i18n.format_notification_duration(minutes * 60, "ru")
                for minutes in (1, 2, 5, 11, 21, 22, 25)
            }
        self.assertEqual(spoken, {
            1: "1 minute", 2: "2 few", 5: "5 many", 11: "11 many",
            21: "21 one", 22: "22 few", 25: "25 many",
        })

    def test_plural_categories_follow_cldr_for_whole_numbers(self):
        cases = {
            "en": {1: "one", 2: "other"},
            "fr": {0: "one", 1: "one", 2: "other"},
            "pl": {1: "one", 2: "few", 5: "many", 21: "many", 22: "few"},
            "uk": {21: "one", 11: "many", 24: "few"},
            "cs": {1: "one", 4: "few", 5: "other"},
            "hr": {21: "one", 23: "few", 25: "other"},
            "ro": {0: "few", 19: "few", 20: "other", 101: "few"},
            "sl": {1: "one", 102: "two", 3: "few", 5: "other"},
            "ja": {1: "other"},
        }
        for language, expected in cases.items():
            for count, category in expected.items():
                self.assertEqual(notification_i18n._plural_category(language, count), category, (language, count))

    def test_portuguese_still_triggered_reminder_is_alarm_first(self):
        rendered = notification_templates.render_notification_template_fields(
            {},
            "alarm_still_triggered_reminder",
            "pt-PT",
            {"sensor": "Hall Motion", "duration": 300},
        )

        self.assertEqual(rendered["rendered"]["title"], "Alarme ainda disparado")
        self.assertEqual(
            rendered["rendered"]["message"],
            "O alarme está disparado há 5 minutos. Sensor mais recente: Hall Motion.",
        )

    def test_english_still_triggered_reminder_is_alarm_first(self):
        rendered = notification_templates.render_notification_template_fields(
            {},
            "alarm_still_triggered_reminder",
            "en",
            {"sensor": "Hall Motion", "duration": 300},
        )

        self.assertEqual(rendered["rendered"]["title"], "Alarm still triggered")
        self.assertEqual(
            rendered["rendered"]["message"],
            "The alarm has been triggered for 5 minutes. Latest sensor: Hall Motion.",
        )

    def test_duration_placeholder_remains_backward_compatible(self):
        rendered = notification_templates.render_notification_template_fields(
            {
                "notifications": {
                    "message_templates": {
                        "enabled": True,
                        "language_overrides": {
                            "en": {
                                "alarm_still_triggered_reminder": {
                                    "title": "Raw duration",
                                    "message": "{sensor} active for {duration}s",
                                }
                            }
                        },
                    }
                }
            },
            "alarm_still_triggered_reminder",
            "en",
            {"sensor": "Hall Motion", "duration": 300},
        )

        self.assertEqual(rendered["rendered"]["message"], "Hall Motion active for 300s")

    def test_translated_mode_label_placeholder_uses_device_language(self):
        rendered = notification_templates.render_notification_template_fields(
            {},
            "alarm_triggered",
            "pt-PT",
            {"sensor": "Hall Motion", "mode": "armed_home"},
        )

        self.assertIn("Hall Motion", rendered["rendered"]["message"])
        self.assertIn("Casa", rendered["rendered"]["message"])
        self.assertNotIn("armed_home", rendered["rendered"]["message"])

    def test_translated_alarm_state_label_placeholder_uses_device_language(self):
        rendered = notification_templates.render_notification_template_fields(
            {
                "notifications": {
                    "message_templates": {
                        "enabled": True,
                        "language_overrides": {
                            "pt-PT": {
                                "alarm_triggered": {
                                    "title": "Estado",
                                    "message": "{sensor_name} · {alarm_state_label}",
                                }
                            }
                        },
                    }
                }
            },
            "alarm_triggered",
            "pt-PT",
            {"sensor_name": "Hall Motion", "alarm_state": "armed_home"},
        )

        self.assertEqual(rendered["rendered"]["message"], "Hall Motion · Armado em casa")

    def test_raw_enum_placeholder_remains_backward_compatible(self):
        rendered = notification_templates.render_notification_template_fields(
            {
                "notifications": {
                    "message_templates": {
                        "enabled": True,
                        "language_overrides": {
                            "en": {
                                "alarm_triggered": {
                                    "title": "Raw mode",
                                    "message": "{sensor_name} · {mode}",
                                }
                            }
                        },
                    }
                }
            },
            "alarm_triggered",
            "en",
            {"sensor_name": "Hall Motion", "mode": "armed_home"},
        )

        self.assertEqual(rendered["rendered"]["message"], "Hall Motion · armed_home")

    def test_raw_enum_placeholder_warning_is_non_blocking(self):
        validation = notification_templates.validate_template_payload(
            "alarm_triggered",
            {"title": "Alarm", "message": "{sensor_name} · {mode}"},
        )

        self.assertTrue(validation["ok"])
        warning = next(
            item for item in validation["warnings"]
            if item["reason"] == "raw_enum_placeholder"
        )
        self.assertEqual(warning["placeholder"], "mode")
        self.assertEqual(warning["replacement"], "mode_label")

    def test_unknown_enum_label_humanizes_without_raw_underscores(self):
        text = notification_i18n.get_notification_label("pt-PT", "modes", "future_custom_mode")

        self.assertEqual(text, "Future custom mode")

    def test_public_payload_groups_translated_and_raw_placeholders(self):
        payload = notification_templates.public_payload({"notifications": {}})
        groups = payload["contexts"]["alarm_triggered"]["placeholder_groups"]

        self.assertIn("mode_label", groups["translatedLabels"])
        self.assertIn("mode", groups["rawAdvanced"])

    def test_raw_seconds_template_warning_is_non_blocking(self):
        validation = notification_templates.validate_template_payload(
            "alarm_still_triggered_reminder",
            {"title": "Sensor still active", "message": "{sensor} active for {duration}s"},
        )

        self.assertTrue(validation["ok"])
        self.assertTrue(
            any(warning["reason"] == "raw_duration_seconds" for warning in validation["warnings"])
        )

    def test_all_official_notification_languages_have_default_templates(self):
        official_languages = [
            entry["id"]
            for entry in notification_i18n.LANGUAGE_REGISTRY
            if entry.get("category") == "official" and entry.get("notificationSupported")
        ]
        english_events = set(notification_i18n.MESSAGES["en"])

        self.assertEqual(len(official_languages), 29)
        for language in official_languages:
            with self.subTest(language=language):
                self.assertEqual(set(notification_i18n.MESSAGES[language]), english_events)
                for event_id, template in notification_i18n.MESSAGES[language].items():
                    self.assertTrue(template.get("title"), f"{language}.{event_id}.title")
                    self.assertTrue(template.get("message"), f"{language}.{event_id}.message")

    def test_all_official_notification_languages_have_action_labels(self):
        official_languages = [
            entry["id"]
            for entry in notification_i18n.LANGUAGE_REGISTRY
            if entry.get("category") == "official" and entry.get("notificationSupported")
        ]
        english_actions = set(notification_i18n._NOTIFICATION_ACTION_LABELS["en"])

        for language in official_languages:
            with self.subTest(language=language):
                labels = notification_i18n._NOTIFICATION_ACTION_LABELS[language]
                self.assertEqual(set(labels), english_actions)
                for label in labels.values():
                    self.assertTrue(label.strip())
                    self.assertLessEqual(len(label), notification_templates.FIELD_LIMITS["action"])

    def test_default_notification_templates_do_not_use_raw_seconds(self):
        for language, templates in notification_i18n.MESSAGES.items():
            for event_id, template in templates.items():
                for field in ("title", "message"):
                    with self.subTest(language=language, event_id=event_id, field=field):
                        value = template.get(field, "")
                        self.assertNotIn("{duration}s", value)
                        self.assertNotIn("{remaining_seconds}s", value)

    def test_default_notification_templates_prefer_translated_enum_placeholders(self):
        raw_enum_placeholders = {
            "{mode}",
            "{alarm_state}",
            "{severity}",
            "{sensor_type}",
            "{incident_type}",
            "{source}",
            "{state}",
            "{action}",
            "{result}",
            "{reason}",
        }

        for language, templates in notification_i18n.MESSAGES.items():
            for event_id, template in templates.items():
                for field in ("title", "message"):
                    value = template.get(field, "")
                    for placeholder in raw_enum_placeholders:
                        with self.subTest(language=language, event_id=event_id, field=field, placeholder=placeholder):
                            self.assertNotIn(placeholder, value)

    def test_all_official_notification_languages_have_core_enum_labels(self):
        official_languages = [
            entry["id"]
            for entry in notification_i18n.LANGUAGE_REGISTRY
            if entry.get("category") == "official" and entry.get("notificationSupported")
        ]

        for language in official_languages:
            with self.subTest(language=language):
                for category, value in (
                    ("modes", "armed_home"),
                    ("mode_states", "armed_home"),
                    ("severity", "emergency"),
                    ("sensor_types", "motion"),
                ):
                    label = notification_i18n.get_notification_label(language, category, value)
                    self.assertTrue(label.strip())
                    self.assertNotEqual(label, value)
                    self.assertNotIn("_", label)

    def test_duration_formatter_returns_text_for_every_official_language(self):
        official_languages = [
            entry["id"]
            for entry in notification_i18n.LANGUAGE_REGISTRY
            if entry.get("category") == "official" and entry.get("notificationSupported")
        ]

        for language in official_languages:
            for seconds in (30, 60, 300, 3600, 4800):
                with self.subTest(language=language, seconds=seconds):
                    text = notification_i18n.format_notification_duration(seconds, language)
                    self.assertTrue(text.strip())
                    self.assertNotEqual(text, f"{seconds}s")

    def test_actionable_translation_regressions_are_cleaned_up(self):
        checks = {
            ("pt-PT", "sos_action_acknowledge_accepted"): ["limpeza", "resolvê-lo"],
            ("fr", "sos_action_acknowledge_accepted"): ["compensation"],
            ("ja", "alarm_action_disarm_accepted"): ["武装"],
            ("id", "alarm_action_disarm_accepted"): ["melucuti", "pelucutan"],
        }

        for (language, event_id), blocked_fragments in checks.items():
            template = notification_i18n.MESSAGES[language][event_id]
            combined = f"{template['title']} {template['message']}".casefold()
            for fragment in blocked_fragments:
                with self.subTest(language=language, event_id=event_id, fragment=fragment):
                    self.assertNotIn(fragment.casefold(), combined)

    def test_portuguese_actionable_disarm_uses_device_language(self):
        rendered = notification_templates.render_notification_template_fields(
            {},
            "alarm_action_disarm_accepted",
            "pt-PT",
            {},
        )

        self.assertEqual(rendered["rendered"]["title"], "Desarme aceite")
        self.assertIn("notificação", rendered["rendered"]["message"])
        self.assertNotIn("accepted", rendered["rendered"]["message"].lower())


if __name__ == "__main__":
    unittest.main()
