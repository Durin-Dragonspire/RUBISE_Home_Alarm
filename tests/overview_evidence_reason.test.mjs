import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import fr from "../custom_components/home_alarm/www/home_alarm/i18n/fr.js";

const source = await readFile(new URL("../custom_components/home_alarm/www/home_alarm/components/overview.js", import.meta.url), "utf8");
const method = source.match(/^  _healthEvidenceReason\(issue\) \{[\s\S]*?^  \}/m)[0];
const { _healthEvidenceReason } = new Function("formatDateTime", `return { ${method.trim()} };`)(() => "10:00");

const host = {
  _healthEvidenceReason,
  _providerTitle: ({ health_id }) => fr.panel.overview.registry.providers[health_id],
};

test("a health reason names the system in the panel language, not by internal code", () => {
  const evidence = { source: "ha_entity_state", provider: "sensors", latest_observed_at: "x", confirmation_count: 2 };
  assert.equal(host._healthEvidenceReason({ evidence }), "Capteurs | 10:00 | 2/2");
  assert.equal(
    host._healthEvidenceReason({ evidence: { source: "mqtt_runtime", provider: "mqtt", latest_observed_at: "x" } }),
    "MQTT | 10:00",
  );
});
