import ast
import unittest
from pathlib import Path


ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
API_SOURCE = (ROOT / "api.py").read_text(encoding="utf-8")
RF_VIEWS_SOURCE = (ROOT / "rf_bridge" / "views.py").read_text(encoding="utf-8")


def _load_boolean_validator():
    tree = ast.parse(API_SOURCE)
    function = next(
        node
        for node in tree.body
        if isinstance(node, ast.FunctionDef)
        and node.name == "_reject_non_boolean_fields"
    )
    namespace = {"_error": lambda message, status=400: (message, status)}
    exec(
        compile(
            ast.fix_missing_locations(ast.Module(body=[function], type_ignores=[])),
            str(ROOT / "api.py"),
            "exec",
        ),
        namespace,
    )
    return namespace["_reject_non_boolean_fields"]


reject_non_boolean_fields = _load_boolean_validator()


def _load_integer_parsers():
    tree = ast.parse(API_SOURCE)
    functions = [
        node
        for node in tree.body
        if isinstance(node, ast.FunctionDef)
        and node.name in {
            "_parse_integral_config_value",
            "_parse_bounded_request_integer",
        }
    ]
    namespace = {"re": __import__("re")}
    exec(
        compile(
            ast.fix_missing_locations(ast.Module(body=functions, type_ignores=[])),
            str(ROOT / "api.py"),
            "exec",
        ),
        namespace,
    )
    return namespace["_parse_bounded_request_integer"]


parse_bounded_request_integer = _load_integer_parsers()


class ApiBooleanContractTests(unittest.TestCase):
    def test_json_string_false_is_rejected(self):
        error = reject_non_boolean_fields("test", {"confirm": "false"}, {"confirm"})
        self.assertEqual(error[1], 400)
        self.assertIn("confirm", error[0])

    def test_real_booleans_and_missing_optional_fields_are_accepted(self):
        self.assertIsNone(
            reject_non_boolean_fields("test", {"confirm": False}, {"confirm"})
        )
        self.assertIsNone(reject_non_boolean_fields("test", {}, {"confirm"}))

    def test_request_body_is_never_coerced_with_python_truthiness(self):
        self.assertNotIn('bool(body.get(', API_SOURCE)
        self.assertNotIn(
            'action.get("requires_confirmation") and not body.get("confirm_risky")',
            API_SOURCE,
        )

    def test_sensor_manager_enablement_requires_wire_booleans(self):
        validation = API_SOURCE.split(
            'if section == "sensor_manager_add":', 1
        )[1].split('if section == "security":', 1)[0]
        self.assertIn(
            '"enabled" in data and not isinstance(data.get("enabled"), bool)',
            validation,
        )
        self.assertIn(
            '"enabled" in patch and not isinstance(patch.get("enabled"), bool)',
            validation,
        )

    def test_recipe_manual_state_requires_a_real_boolean(self):
        mutation = (ROOT / "recipe_mutations.py").read_text(encoding="utf-8").split(
            "def _apply_recipe_mutation", 1
        )[1]
        self.assertIn("if not isinstance(manual_on, bool):", mutation)
        self.assertNotIn('candidate["manual_on"] = bool(data.get("manual_on"))', mutation)

    def test_sos_policy_precheck_does_not_coerce_malformed_values(self):
        self.assertIn(
            "if isinstance(requested, bool) and requested != current:",
            API_SOURCE,
        )
        self.assertNotIn(
            'requested = bool(data.get("require_admin_to_clear", current))',
            API_SOURCE,
        )

    def test_rf_manual_create_requires_a_wire_boolean(self):
        self.assertIn('"create" in payload and not isinstance(payload.get("create"), bool)', RF_VIEWS_SOURCE)
        self.assertNotIn("create = bool(payload.get(\"create\"))", RF_VIEWS_SOURCE)

    def test_json_booleans_and_decimals_are_not_request_integers(self):
        for value in (True, False, 1.5, "1.5", None):
            with self.subTest(value=value):
                with self.assertRaises(ValueError):
                    parse_bounded_request_integer(
                        value,
                        minimum=0,
                        maximum=10,
                        error="invalid_integer",
                    )

    def test_bounded_request_integer_accepts_integer_strings_and_enforces_bounds(self):
        self.assertEqual(
            parse_bounded_request_integer(
                " 2 ",
                minimum=0,
                maximum=10,
                error="invalid_integer",
            ),
            2,
        )
        for value in (-1, 11):
            with self.subTest(value=value):
                with self.assertRaises(ValueError):
                    parse_bounded_request_integer(
                        value,
                        minimum=0,
                        maximum=10,
                        error="invalid_integer",
                    )


if __name__ == "__main__":
    unittest.main()
