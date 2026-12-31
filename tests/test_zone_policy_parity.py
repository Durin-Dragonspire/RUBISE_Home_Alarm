"""The panel's zone_policy.js must resolve sensor policy exactly like zone_membership.py."""
from __future__ import annotations

import ast
import itertools
import json
import shutil
import subprocess
import unittest
from pathlib import Path

from zone_membership import NON_ALARM_SENSOR_TYPES, effective_zone_delay_seconds, resolve_sensor_mode_policy

ROOT = (Path(__file__).resolve().parents[1] / "custom_components" / "home_alarm")
MODULE = (ROOT / "www/home_alarm/components/zone_policy.js").as_uri()


def default_modes():
    tree = ast.parse((ROOT / "const.py").read_text(encoding="utf-8"))
    return next(
        ast.literal_eval(node.value) for node in tree.body
        if isinstance(node, ast.AnnAssign) and getattr(node.target, "id", "") == "DEFAULT_MODES"
    )


def cases():
    zones = {
        "entrance": {"name": "Entrance", "sensors": ["door", "both"]},
        "perimeter": {"name": "Perimeter", "sensors": ["window", "both"]},
        "interior": {"name": "Interior", "sensors": ["pir"]},
        "_sos": {"name": "SOS", "sensors": ["panic"]},
        "__alert_only__": {"name": "Alert only", "sensors": ["leak"]},
    }
    modes = list(default_modes().values())
    modes.append({"trigger_type": "entry", "entry_delay": 45, "zones": {"interior": True},
                  "zone_trigger_delays": {"entrance": 30, "perimeter": "0", "interior": "5.5"}})
    modes.append({"trigger_type": "entry", "entry_delay": None, "zones": {"_unassigned": False},
                  "zone_trigger_delays": {"entrance": True}, "excluded_sensors": ["window"]})
    modes.append({})
    sensors = ["door", "window", "pir", "both", "panic", "leak", "loose"]
    result = [{"zones": zones, "mode": mode, "sensor": sensor} for mode, sensor in itertools.product(modes, sensors)]
    # Always on and two-sensor confirmation, alone and overlapping normal zones.
    special = {
        **zones,
        "entrance": {"name": "Entrance", "sensors": ["door", "gas_door"]},
        "hazard": {"name": "Hazard", "always_on": True, "sensors": ["gas", "gas_door"],
                   "confirmation": {"enabled": True, "window_seconds": 30}},
        "hall": {"name": "Hall", "sensors": ["hall_a", "hall_b", "mixed"],
                 "confirmation": {"enabled": True, "window_seconds": 45}},
        "landing": {"name": "Landing", "sensors": ["mixed", "hall_b"],
                    "confirmation": {"enabled": True, "window_seconds": "5"}},
        "garden": {"name": "Garden", "sensors": ["mixed", "odd"],
                   "confirmation": {"enabled": True, "window_seconds": "abc"}},
        "odd": {"name": "Odd", "sensors": ["odd"], "confirmation": {"enabled": "yes", "window_seconds": 9999}},
    }
    special_modes = modes + [{"zones": {"hazard": False, "hall": True}, "excluded_sensors": ["gas", "hall_a"]}]
    special_sensors = ["gas", "gas_door", "hall_a", "hall_b", "mixed", "odd", "door"]
    result += [{"zones": special, "mode": mode, "sensor": sensor}
               for mode, sensor in itertools.product(special_modes, special_sensors)]
    return result


@unittest.skipUnless(shutil.which("node"), "node is required")
class ZonePolicyParityTests(unittest.TestCase):
    def run_js(self, script: str):
        # stdin: Windows limits the length of a command line.
        result = subprocess.run(
            ["node", "--input-type=module"], input=script,
            capture_output=True, text=True, check=True, encoding="utf-8",
        )
        return json.loads(result.stdout)

    def test_resolution_matches_python(self):
        data = cases()
        script = (
            f"const m = await import({json.dumps(MODULE)});\n"
            f"const cases = {json.dumps(data)};\n"
            "process.stdout.write(JSON.stringify(cases.map(c => m.resolveSensorModePolicy(c.zones, c.mode, c.sensor))));"
        )
        from_js = self.run_js(script)
        for case, js in zip(data, from_js):
            expected = resolve_sensor_mode_policy(case["zones"], case["mode"], case["sensor"])
            with self.subTest(sensor=case["sensor"], mode=case["mode"]):
                self.assertEqual(js, json.loads(json.dumps(expected)))

    def test_delay_matches_python(self):
        modes = [m["mode"] for m in cases()[:63:7]]
        zones = ["entrance", "perimeter", "interior", "_unassigned"]
        script = (
            f"const m = await import({json.dumps(MODULE)});\n"
            f"const modes = {json.dumps(modes)}; const zones = {json.dumps(zones)};\n"
            "process.stdout.write(JSON.stringify(modes.map(mode => zones.map(z => m.effectiveZoneDelaySeconds(mode, z)))));"
        )
        from_js = self.run_js(script)
        self.assertEqual(from_js, [[effective_zone_delay_seconds(mode, zone) for zone in zones] for mode in modes])

    def test_suggestions_and_placement(self):
        config = {"zones": cases()[0]["zones"], "modes": default_modes()}
        script = (
            f"const m = await import({json.dumps(MODULE)});\n"
            f"const config = {json.dumps(config)};\n"
            "const types = ['door','window','pir','vibration','smoke','water','co','remote','unknown'];\n"
            "const out = {suggest: Object.fromEntries(types.map(t => [t, m.suggestedPlacement(config, t)])),\n"
            " named: Object.fromEntries(['Front door','Back door','Porta traseira','Fenêtre salon','back_window','Interior hatch','Backup door']\n"
            "   .map(n => [n, m.suggestedPlacement(config, 'contact', n).zoneId])),\n"
            " canTrigger: types.concat('rf').filter(m.typeCanTriggerAlarm),\n"
            " interior: m.placementModePolicy(config, {zoneId: 'interior'}),\n"
            " none: m.placementModePolicy(config, {}),\n"
            " notify: m.placementModePolicy(config, {notify: true})};\n"
            "process.stdout.write(JSON.stringify(out));"
        )
        out = self.run_js(script)
        self.assertEqual(out["suggest"]["door"], {"zoneId": "entrance"})
        self.assertEqual(out["suggest"]["window"], {"zoneId": "perimeter"})
        self.assertEqual(out["suggest"]["pir"], {"zoneId": "interior"})
        self.assertEqual(out["suggest"]["smoke"], {"notify": True})
        self.assertEqual(out["suggest"]["remote"], {})
        self.assertEqual(out["named"], {
            "Front door": "entrance", "Back door": "perimeter", "Porta traseira": "perimeter",
            "Fenêtre salon": "perimeter", "back_window": "perimeter", "Interior hatch": "interior",
            "Backup door": "entrance",
        })
        types = ["door", "window", "pir", "vibration", "smoke", "water", "co", "remote", "unknown", "rf"]
        self.assertEqual(out["canTrigger"], [kind for kind in types if kind not in NON_ALARM_SENSOR_TYPES])
        by_mode = lambda rows: {row["modeKey"]: (row["active"], row["delay"]) for row in rows}
        # Interior stays off at home and gives the Away entry delay.
        self.assertEqual(by_mode(out["interior"])["armed_home"], (False, 0))
        self.assertEqual(by_mode(out["interior"])["armed_away"], (True, 60))
        # No zone: active in Home with no delay - the case the wizard warns about.
        self.assertEqual(by_mode(out["none"])["armed_home"], (True, 0))
        self.assertTrue(all(not active for active, _delay in by_mode(out["notify"]).values()))


if __name__ == "__main__":
    unittest.main()
