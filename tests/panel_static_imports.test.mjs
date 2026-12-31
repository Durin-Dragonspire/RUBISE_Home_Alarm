import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// panel.js sets window.LitElement while it runs. Anything it imports statically
// runs earlier, so a component there extends undefined and the panel never loads.
test("panel.js has no static import that needs the Lit globals", async () => {
  const seen = new Set();
  const offenders = [];
  const visit = async (url, trail) => {
    if (seen.has(url.pathname)) return;
    seen.add(url.pathname);
    const source = await readFile(url, "utf8");
    if (/^(?:const|let|var)\b.*=\s*getLit\(\)/m.test(source)) offenders.push(trail.join(" > "));
    for (const [, path] of source.matchAll(/^(?:import|export)\s+(?:[^"';]*?\sfrom\s+)?"(\.[^"?]+)[^"]*"/gm)) {
      await visit(new URL(path, url), [...trail, path]);
    }
  };
  await visit(new URL("../custom_components/home_alarm/www/home_alarm/panel.js", import.meta.url), ["panel.js"]);
  assert.ok(seen.size > 5, "the import scan found no imports");
  assert.deepEqual(offenders, []);
});
