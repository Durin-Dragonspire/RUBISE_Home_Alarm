import assert from "node:assert/strict";
import { readFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { chromium } from "../.cache/panel-browser/node_modules/playwright/index.mjs";

const root = path.resolve(fileURLToPath(new URL("../custom_components/home_alarm", import.meta.url)));
const cache = fileURLToPath(new URL("../.cache/panel-browser", import.meta.url));
const modules = path.join(cache, "node_modules");
const imports = {
  "lit": "/vendor/lit/index.js", "lit/": "/vendor/lit/",
  "lit-element/": "/vendor/lit-element/",
  "lit-html": "/vendor/lit-html/lit-html.js", "lit-html/": "/vendor/lit-html/",
  "@lit/reactive-element": "/vendor/@lit/reactive-element/reactive-element.js",
  "@lit/reactive-element/": "/vendor/@lit/reactive-element/",
};
const harness = `<!doctype html><meta charset="utf-8">
<style>body{margin:0;font-family:Arial;background:#fafafa;color:#222;--primary-color:#007b91;--card-background-color:white;--divider-color:#ddd}ha-card{display:block}</style>
<script type="importmap">${JSON.stringify({ imports })}</script>
<script type="module">
import { LitElement, html, css } from "lit";
const query = new URLSearchParams(location.search);
const nativeHistory = query.has("nativeHistory");
if (nativeHistory) {
  customElements.define("ha-card", class extends LitElement {
    render() { return html\`<slot></slot>\`; }
  });
} else {
  Object.assign(window, { LitElement, html, css });
}
class TestSwitch extends LitElement {
 static properties = { checked: { type: Boolean } };
 constructor() { super(); this.checked = false; }
 render() {
  return html\`<button role="switch" aria-checked=\${String(this.checked)}
    aria-label=\${this.getAttribute("aria-label") || "Setting"}
    @click=\${() => {
      this.checked = !this.checked;
      this.dispatchEvent(new Event("change", { bubbles: true, composed: true }));
    }}>\${this.checked ? "On" : "Off"}</button>\`;
 }
}
customElements.define("ha-switch", TestSwitch);
if (nativeHistory) {
  await import("/www/history/panel.js");
} else {
  await import("/www/home_alarm/panel.js");
  await customElements.whenDefined("home-alarm-panel");
}
window.calls = [];
window.sosCalls = [];
let config = {
 _sync:{revision:1,domain_revisions:{modes:1},operation_id:"initial"},
 ui:{language:"en",hidden_tabs:[]}, ui_panels:{app_access:"elevation",history_panel_enabled:false},
 users:[], zones:{}, config_lock:{enabled:false},
 modes:{home:{enabled:true,label:"Home",label_source:"custom",entry_delay:15,exit_delay:30,zones:{}}},
 sensor_manager:{sensors:{},recipes:{}}, notifications:{}, mqtt:{}, compatibility:{},
 security:{sos:{enabled:true,duress_pin_enabled:true,log_to_history:true}},
 state:"disarmed", alarm_state:"disarmed"
};
const panel = document.createElement(nativeHistory ? window.customPanelElement : "home-alarm-panel");
if (!query.has("historyTest")) panel._schedulePostPaintWarmup = () => {};
if (query.has("tab")) config.ui.history_tab_enabled = true;
config.ui_panels.history_panel_enabled = query.has("sidebar");
window.historyCalls = [];
window.subscriptions = new Set();
panel.hass = {
 language:"en", locale:{language:"en"}, config:{time_zone:"UTC"}, states:{},
 user:{id:"admin",is_admin:true},
 connection:{subscribeEvents:async(fn, topic)=>{
   const subscription = {fn,topic};
   subscriptions.add(subscription);
   return () => subscriptions.delete(subscription);
 }},
 callApi:async(method, endpoint, body)=>{
  if (query.has("historyTest")) {
   const ts = "2026-12-10T12:00:00Z";
   const fixtures = {
    "home_alarm/timeline":[{ts,type:"sensor",sensor:"Front door",event:"opened"}],
    "home_alarm/triggers":[{start:ts,mode:"armed_home",initial_sensor:"Front door",events:[{ts,sensor:"Front door"}]}],
    "home_alarm/activity":{}, "home_alarm/sensor_stats":{}, "home_alarm/user_activity":{},
    "home_alarm/history/appearance":{appearance:{theme:"red"},ui:{language:"en"},sync:{revision:1}},
    "home_alarm/history/settings":{settings:{}},
   };
   if (endpoint in fixtures) {
    historyCalls.push(endpoint);
    if (window.pendingHistoryReads) await window.pendingHistoryReads;
    return structuredClone(fixtures[endpoint]);
   }
  }
  if(method==="POST" && endpoint==="home_alarm/config/update") {
    calls.push(structuredClone(body));
    await new Promise(resolve=>window.releaseSave=resolve);
    if(body.section==="modes") for(const [key,value] of Object.entries(body.data)) {
      config.modes[key]={...config.modes[key],...value};
    }
    if(body.section==="ui") Object.assign(config.ui,body.data);
    if(body.section==="ui_panels") Object.assign(config.ui_panels,body.data);
    if(body.section==="security_sos") Object.assign(config.security.sos,body.data);
    config._sync={revision:config._sync.revision+1,domain_revisions:{modes:config._sync.revision+1,system:config._sync.revision+1},operation_id:body.operation_id};
    return {result:"ok",sync:config._sync,snapshot:structuredClone(config)};
  }
  if(method==="POST" && endpoint==="home_alarm/sos/recipient_check") {
    sosCalls.push({endpoint,body:structuredClone(body)});
    return {schema_version:1,notifications_enabled:true,no_one_else:false,ways:[
      {id:"duress_pin",kind:"duress_pin",recipients:[{id:"phone",name:"Test contact"}],no_one_else:false}
    ]};
  }
  if(method==="POST" && endpoint==="home_alarm/sos/safe_test") {
    sosCalls.push({endpoint,body:structuredClone(body)});
    return {ok:true,results:[{id:"phone",name:"Test contact",outcome:"sent"}]};
  }
  if(window.cardSmoke && endpoint==="home_alarm/card/command" && method==="POST"){
    window.cardSmoke.state="armed_home";
    window.cardSmoke.open_sensor_check_failed=true;
    return {accepted:true,state:"armed_home",request_id:body.request_id,open_sensor_check_failed:true};
  }
  if(window.cardSmoke && endpoint.startsWith("home_alarm/card/status")){
    return {...window.cardSmoke};
  }
  if(endpoint==="home_alarm/config") return structuredClone(config);
  if(endpoint==="home_alarm/sync/status") return {sync:config._sync,...config._sync};
  if(endpoint==="home_alarm/panel/preferences") return {ui:config.ui,_sync:config._sync};
  return {state:"disarmed",items:[],_sync:config._sync};
 }
};
document.body.append(panel);
window.panel = panel;
window.leafFocus = () => {
 let node=document.activeElement;
 while(node?.shadowRoot?.activeElement) node=node.shadowRoot.activeElement;
 return node;
};
window.ready = true;
</script>`;

async function servePanel(page) {
  await page.route("http://panel.test/**", async route => {
    const url = new URL(route.request().url());
    if (url.pathname === "/") return route.fulfill({ contentType: "text/html", body: harness });
    const base = url.pathname.startsWith("/vendor/") ? modules : root;
    const relative = url.pathname.startsWith("/vendor/") ? url.pathname.slice(8) : url.pathname.slice(1);
    const target = path.resolve(base, relative);
    if (!target.startsWith(base + path.sep)) return route.fulfill({ status: 403, body: "" });
    try {
      return await route.fulfill({
        contentType: target.endsWith(".css") ? "text/css" : "application/javascript",
        body: await readFile(target),
      });
    } catch (_) { return route.fulfill({ status: 404, body: "" }); }
  });
}

for (const viewport of [{ width: 1280, height: 800 }, { width: 390, height: 844 }]) {
  test(`panel editing and SOS checks at ${viewport.width}px`, async () => {
    const browser = await chromium.launch({
      executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
      headless: true,
    });
    try {
      const page = await browser.newPage({ viewport });
      const errors = [];
      page.on("pageerror", error => { errors.push(error.message); console.error(error.message); });
      page.on("console", message => { if (message.type() === "error") console.error(message.text()); });
      await servePanel(page);
      await page.goto("http://panel.test/");
      try {
        await page.waitForFunction(() => window.ready && window.panel._config, null, { timeout: 8000 });
      } catch (error) {
        console.error(await page.evaluate(() => ({
          ready: window.ready, config: window.panel?._config,
          error: window.panel?._error, fatal: window.panel?._panelFatalError,
        })));
        throw error;
      }
      // The RUBISE emblem and drawn wordmark render in the header, and screen
      // readers get the title once.
      const brand = await page.evaluate(() => {
        const root = window.panel.shadowRoot;
        const size = (selector) => {
          const box = root.querySelector(selector)?.getBoundingClientRect();
          return box ? [Math.round(box.width), Math.round(box.height)] : null;
        };
        return {
          emblem: size(".panel-brand svg"),
          wordmark: size(".panel-wordmark svg"),
          title: root.querySelector(".panel-sr-only")?.textContent,
          descriptor: root.querySelector(".panel-descriptor")?.textContent,
        };
      });
      assert.deepEqual(brand.emblem, [40, 40]);
      assert.ok(brand.wordmark && brand.wordmark[0] >= 96, `wordmark ${brand.wordmark}`);
      assert.equal(brand.title, "RUBISE Home Alarm");
      assert.equal(brand.descriptor, "Home Alarm");
      await page.evaluate(() => window.panel._setTab("modes"));
      const modes = page.locator("ha-alarm-modes");
      await modes.locator(".expand-button").first().click();
      const input = modes.locator(".label-field input").first();
      await input.fill("Home updated");
      await input.press("Tab");
      await page.waitForFunction(() => window.calls.length === 1 && window.releaseSave);
      await page.evaluate(() => {
        window.savedFocus = window.leafFocus();
        window.savedScroll = scrollY;
        window.releaseSave();
      });
      await page.waitForFunction(() => window.panel._saveStatus.state === "saved");
      assert.equal(await input.inputValue(), "Home updated");
      assert.equal(await page.evaluate(() => leafFocus() === savedFocus), true);
      assert.ok(await page.evaluate(() => Math.abs(scrollY - savedScroll) <= 1));
      assert.equal(await modes.locator(".expand-button").first().getAttribute("aria-expanded"), "true");
      assert.equal(await page.evaluate(() => calls.length), 1);
      assert.deepEqual(errors, []);
      await mkdir(cache, { recursive: true });
      await page.screenshot({ path: path.join(cache, `edit-${viewport.width}.png`) });

      await page.evaluate(() => window.panel._setTab("system"));
      const system = page.locator("ha-alarm-system");
      const policy = system.locator(".field-row")
        .filter({ hasText: "Access from the RUBISE app" }).locator("select");
      assert.equal(await policy.inputValue(), "elevation");
      assert.deepEqual(await policy.locator("option").evaluateAll(options =>
        options.map(option => option.value)), ["all", "elevation", "disabled"]);
      let count = 1;
      for (const mode of ["all", "disabled", "elevation"]) {
        count++;
        await policy.selectOption(mode);
        await page.waitForFunction(expected => calls.length === expected, count);
        assert.deepEqual(await page.evaluate(() => ({
          section: calls.at(-1).section, data: calls.at(-1).data,
        })), { section: "ui_panels", data: { app_access: mode } });
        await page.evaluate(() => window.releaseSave());
        await page.waitForFunction(() => window.panel._saveStatus.state === "saved");
        assert.equal(await policy.inputValue(), mode);
        assert.equal(await page.evaluate(() => panel._config.ui_panels.app_access), mode);
      }
      await policy.scrollIntoViewIfNeeded();
      const bounds = await policy.boundingBox();
      assert.ok(bounds && bounds.x >= 0 && bounds.x + bounds.width <= viewport.width);
      assert.equal(await policy.evaluate(select => {
        const style = getComputedStyle(select);
        const context = document.createElement("canvas").getContext("2d");
        context.font = style.font;
        const available = select.clientWidth - parseFloat(style.paddingLeft)
          - parseFloat(style.paddingRight) - 20;
        return [...select.options].every(option =>
          context.measureText(option.textContent).width <= available);
      }), true, "Every localized policy choice must fit the closed dropdown");
      assert.equal(await system.locator(".app-access-control .field-desc").textContent(),
        "Confirm with phone unlock or admin PIN.");
      const users = system.getByRole("switch", { name: "Allow User profiles to open Configuration" });
      assert.equal(await users.getAttribute("aria-checked"), "false");
      for (const allowed of [true, false]) {
        count++;
        await users.click();
        await page.waitForFunction(expected => calls.length === expected, count);
        assert.deepEqual(await page.evaluate(() => ({
          section: calls.at(-1).section, data: calls.at(-1).data,
        })), { section: "ui_panels", data: { app_allow_users_config: allowed } });
        await page.evaluate(() => window.releaseSave());
        await page.waitForFunction(() => window.panel._saveStatus.state === "saved");
        assert.equal(await users.getAttribute("aria-checked"), String(allowed));
        assert.equal(await page.evaluate(() => panel._config.ui_panels.app_allow_users_config), allowed);
        if (allowed) assert.ok(await system.locator(".sidebar-panels-card").textContent()
          .then(text => text.includes("Users on active personal phones can open Configuration")));
      }
      assert.ok(await system.locator(".app-users-config-row").textContent()
        .then(text => text.includes("Config Lock is recommended")));
      assert.deepEqual(errors, []);
      await page.screenshot({ path: path.join(cache, `app-access-${viewport.width}.png`) });

      await page.evaluate(() => window.panel._setTab("sos"));
      const sos = page.locator("ha-alarm-sos");
      await page.waitForFunction(() => {
        const status = window.panel.shadowRoot.querySelector("ha-alarm-sos")?._recipientCheck.status;
        return status === "ready" || status === "failed";
      });
      assert.equal(await sos.evaluate(element => element._recipientCheck.status), "ready");
      await sos.getByText("Test contact", { exact: true }).waitFor();
      assert.equal(await page.locator(".save-status--failed").count(), 0);
      assert.deepEqual(await page.evaluate(() => window.sosCalls[0]), {
        endpoint: "home_alarm/sos/recipient_check", body: {},
      });

      await sos.evaluate(element => element._sendSafeTest());
      assert.equal(await sos.evaluate(element => element._safeTest.results[0]?.outcome), "sent");
      assert.deepEqual(await page.evaluate(() => window.sosCalls.at(-1)), {
        endpoint: "home_alarm/sos/safe_test", body: {},
      });
      assert.equal(await page.locator(".save-status--failed").count(), 0);
      assert.equal(await page.evaluate(() => calls.length), count);

      await sos.evaluate(element => {
        element._patch({log_to_history:false, incident_policy:{log_incidents:false}});
        element._save();
      });
      await page.waitForFunction(expected => calls.length === expected && window.releaseSave, count + 1);
      const saved = await page.evaluate(() => calls.at(-1));
      assert.equal(saved.section, "security_sos");
      assert.equal(saved.data.log_to_history, false);
      assert.equal(saved.panel_write_contract, 1);
      await page.evaluate(() => window.releaseSave());
      await page.waitForFunction(() => window.panel._saveStatus.state === "saved");

      await page.evaluate(async () => {
        await import("/www/card/rubise-alarm-card.js");
        const entity = "alarm_control_panel.home_alarm";
        window.cardSmoke = {state:"disarmed",alarm_entity:entity};
        const card = document.createElement("rubise-alarm-card");
        card.setConfig({entity,show_user_feedback:true});
        card.hass = {
          ...window.panel.hass,
          states:{[entity]:{entity_id:entity,state:"disarmed",attributes:{friendly_name:"Isolated alarm"}}},
        };
        document.body.append(card);
        window.testAlarmCard = card;
      });
      await page.waitForFunction(() => window.testAlarmCard?._status?.state === "disarmed");
      const cardEmblem = await page.evaluate(() => {
        const box = window.testAlarmCard.shadowRoot.querySelector(".sac-brand-icon .rubise-heartguard")?.getBoundingClientRect();
        return box ? Math.round(box.width) : 0;
      });
      if (viewport.width > 400) assert.ok(cardEmblem >= 38, `card emblem ${cardEmblem}`);
      await page.evaluate(() => window.testAlarmCard._sendCommand("arm_home", {force:true,code:"123987"}));
      const card = page.locator("rubise-alarm-card");
      await card.locator(".sac-open-sensor-bypass").getByText("Couldn’t verify doors and windows.").waitFor();
      assert.equal(await card.getByText("Couldn’t verify doors and windows.", { exact: true }).count(), 1);
      assert.equal(await page.evaluate(() => window.testAlarmCard._status.state), "armed_home");
      await page.evaluate(async () => {
        window.cardSmoke.open_sensor_check_failed = false;
        await window.testAlarmCard._loadStatus();
        await window.testAlarmCard.updateComplete;
      });
      assert.equal(await card.getByText("Couldn’t verify doors and windows.", { exact: true }).count(), 0);
      assert.deepEqual(errors, []);
    } finally { await browser.close(); }
  });
}

test("History visibility, explicit opening and shared standalone view", async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    for (const [tab, sidebar] of [[false,false], [false,true], [true,false], [true,true]]) {
      const page = await browser.newPage({ viewport: {width: sidebar ? 390 : 1280, height: 900} });
      const errors = [];
      const assets = [];
      page.on("pageerror", e => errors.push(e.message));
      page.on("request", r => { if (new URL(r.url()).pathname.includes("/history/")) assets.push(r.url()); });
      await servePanel(page);
      await page.addInitScript(() => localStorage.setItem("rubise_home_alarm_panel_last_tab_v1", "history"));
      const url = "http://panel.test/?historyTest" + (tab ? "&tab" : "") + (sidebar ? "&sidebar" : "");
      await page.goto(url);
      await page.waitForFunction(() => window.panel?._config);
      // The Overview tab loads on demand; count its buttons once it has drawn.
      await page.locator("ha-alarm-overview").waitFor();
      await page.locator("ha-alarm-overview").evaluate(async overview => {
        await customElements.whenDefined("ha-alarm-overview");
        await overview.updateComplete;
      });
      const tabButton = page.locator(".tab-btn").filter({hasText:"Alarm History"});
      const shortcut = page.locator("ha-alarm-overview").getByText("Open History", {exact:true});
      assert.equal(await tabButton.count(), Number(tab));
      assert.equal(await shortcut.count(), Number(tab || sidebar));
      if (!tab && sidebar) {
        await shortcut.click();
        assert.equal(new URL(page.url()).pathname, "/alarm-history");
      }
      let historyToggle;
      if (!tab && !sidebar) {
        await page.locator(".tab-btn").filter({hasText:"System"}).click();
        historyToggle = page.locator(".panel-tab-row").filter({hasText:"Alarm History"}).getByRole("switch");
        assert.equal(await historyToggle.getAttribute("aria-checked"), "false");
        await historyToggle.click();
        await page.waitForFunction(() => calls.at(-1)?.data?.history_tab_enabled === true);
        await page.evaluate(() => releaseSave());
        await tabButton.waitFor();
        assert.equal(await page.evaluate(() => panel._tab), "system");
      }
      if (await tabButton.count()) {
        await tabButton.hover();
        await tabButton.focus();
        await tabButton.dispatchEvent("touchstart");
      }
      // Wait until an ordinary tab at the end of the idle warmup queue is defined.
      await page.waitForFunction(() => customElements.get("ha-alarm-esphome-manager"));
      assert.deepEqual(assets, []);
      assert.deepEqual(await page.evaluate(() => historyCalls), []);
      if (historyToggle) {
        await historyToggle.click();
        await page.waitForFunction(() => calls.at(-1)?.data?.history_tab_enabled === false);
        await page.evaluate(() => releaseSave());
        await tabButton.waitFor({state:"detached"});
        assert.deepEqual(assets, []);
      }
      if (tab) {
        const original = await page.evaluate(() => ({
          marker:window.customPanelElement, theme:document.documentElement.getAttribute("data-theme"),
          subs:[...subscriptions].filter(s => s.topic === "home_alarm_config_changed").length,
        }));
        await shortcut.click();
        const history = page.locator("home-alarm-history");
        await history.locator(".filter-chip").first().click();
        assert.equal(await history.count(), 1);
        assert.equal(await page.evaluate(() => panel._tab), "history");
        assert.equal(await history.getAttribute("data-history-theme"), "red");
        await page.waitForFunction(() => getComputedStyle(panel.shadowRoot.querySelector("home-alarm-history")).getPropertyValue("--bg-page").trim());
        const counts = await page.evaluate(() => ({
          marker:window.customPanelElement, theme:document.documentElement.getAttribute("data-theme"),
          subs:[...subscriptions].filter(s => s.topic === "home_alarm_config_changed").length,
          timeline:historyCalls.filter(p => p === "home_alarm/timeline").length,
        }));
        assert.deepEqual(counts, {...original, subs:original.subs + 1, timeline:1});
        const bounds = await history.boundingBox();
        assert.ok(bounds.width > 0 && bounds.x + bounds.width <= (sidebar ? 391 : 1281));
        await history.evaluate(h => h._setTab("alarms"));
        await history.locator(".replay-btn").first().click();
        await history.locator("ha-history-replay-dialog").waitFor();
        await history.evaluate(h => h._closeReplay());
        const download = page.waitForEvent("download");
        await history.evaluate(h => h._export());
        assert.match((await download).suggestedFilename(), /\.csv$/i);
        await history.evaluate(h => h._setTab("maintenance"));
        await page.waitForFunction(() => historyCalls.includes("home_alarm/history/settings"));
        const instance = await history.elementHandle();
        await page.locator(".tab-btn").filter({hasText:"Overview"}).click();
        await history.waitFor({state:"detached"});
        assert.equal(await instance.evaluate(h => h._pollTimer), null);
        assert.equal(await page.evaluate(() => [...subscriptions].filter(s => s.topic === "home_alarm_config_changed").length), original.subs);
        const beforeReload = assets.length;
        await page.reload();
        await page.waitForFunction(() => window.panel?._config && customElements.get("ha-alarm-esphome-manager"));
        assert.deepEqual(await page.evaluate(() => historyCalls), []);
        assert.equal(assets.length, beforeReload);
        // Cold-open the sidebar entry with HA's ha-card and no RUBISE globals.
        await page.goto("http://panel.test/?historyTest&nativeHistory");
        await history.locator(".filter-chip").first().click();
        assert.equal(await history.getAttribute("data-history-theme"), "red");
        assert.equal(await history.evaluate(h => h._timelineData[0].sensor), "Front door");
        await history.evaluate(async h => {
          h.remove();
          document.body.append(h);
          await h.updateComplete;
        });
        await page.waitForFunction(() => {
          const history = document.querySelector("home-alarm-history");
          return history._pollBaseline
            && [...subscriptions].filter(s => s.topic === "home_alarm_config_changed").length === 1;
        });
      }
      assert.deepEqual(errors, []);
      await page.close();
    }
  } finally { await browser.close(); }
});

test("failed History dependency can retry while navigation stays responsive", {timeout: 30000}, async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await servePanel(page);
    await page.addInitScript(() => {
      window.panelIdleCallbacks = [];
      window.requestIdleCallback = callback => panelIdleCallbacks.push(callback);
    });
    let release;
    const pending = new Promise(resolve => { release = resolve; });
    let notifyRetry;
    const retryStarted = new Promise(resolve => { notifyRetry = resolve; });
    await page.route("**/history/components/tab-heatmap.js?*", async route => {
      if (!new URL(route.request().url()).searchParams.has("retry")) {
        return route.fulfill({ status:503, body:"Unavailable" });
      }
      notifyRetry();
      await pending;
      return route.fallback();
    });
    await page.goto("http://panel.test/?historyTest&tab");
    const button = page.locator(".tab-btn").filter({hasText:"Alarm History"});
    await button.click();
    await page.locator(".tab-content").getByText("Retry", {exact:true}).click();
    await retryStarted;
    await page.locator(".tab-btn").filter({hasText:"Overview"}).click();
    await page.waitForFunction(() => panelIdleCallbacks.length > 0);
    await page.evaluate(() => { panelIdleCallbacks.shift()({timeRemaining: () => 50}); });
    await page.waitForFunction(() => customElements.get("ha-alarm-system"), null, {timeout: 2000});
    release();
    await page.waitForFunction(() => customElements.get("home-alarm-history"));
    assert.deepEqual(await page.evaluate(() => historyCalls), []);
    await button.click();
    await page.locator("home-alarm-history").locator(".filter-chip").first().waitFor();
    assert.equal(await page.evaluate(() => historyCalls.filter(p => p === "home_alarm/timeline").length), 1);

    // In-flight reads may finish after the user has left the tab.
    await page.locator(".tab-btn").filter({hasText:"Overview"}).click();
    await page.evaluate(() => {
      window.pendingHistoryReads = new Promise(resolve => { window.finishHistoryReads = resolve; });
    });
    await button.click();
    const detached = await page.locator("home-alarm-history").elementHandle();
    await page.waitForFunction(() => historyCalls.filter(p => p === "home_alarm/timeline").length === 2);
    await page.locator(".tab-btn").filter({hasText:"Overview"}).click();
    await page.evaluate(async () => { finishHistoryReads(); await pendingHistoryReads; });
    assert.equal(await detached.evaluate(h => h._timelineData.length), 0);
    assert.equal(await detached.evaluate(h => h._pollTimer), null);
  } finally { await browser.close(); }
});

test("a delayed appearance read cannot revert a successful History save", async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await servePanel(page);
    await page.goto("http://panel.test/?historyTest&tab");
    await page.locator(".tab-btn").filter({hasText:"Alarm History"}).click();
    const history = page.locator("home-alarm-history");
    await page.waitForFunction(() =>
      panel.shadowRoot.querySelector("home-alarm-history")?.getAttribute("data-history-theme") === "red");
    await history.evaluate(h => {
      const callApi = h.hass.callApi;
      const oldAppearance = new Promise(resolve => {
        window.finishOldAppearance = () => resolve({
          appearance: {theme: "red"}, ui: {language: "en"}, sync: {revision: 1},
        });
      });
      h.hass.callApi = (method, endpoint, body) => {
        if (endpoint !== "home_alarm/history/appearance") return callApi(method, endpoint, body);
        if (method === "GET") return oldAppearance;
        if (body.base_revision !== 1) throw Error("Unexpected save baseline");
        return Promise.resolve({appearance: body.appearance, sync: {revision: 2}});
      };
      window.oldAppearanceRead = h._loadPanelLanguage(true);
    });
    await history.getByTitle("Appearance", {exact:true}).click();
    await history.getByRole("button", {name:"Gold", exact:true}).click();
    await page.waitForFunction(() =>
      panel.shadowRoot.querySelector("home-alarm-history").getAttribute("data-history-theme") === "gold");
    await page.evaluate(async () => { finishOldAppearance(); await oldAppearanceRead; });
    assert.equal(await history.getAttribute("data-history-theme"), "gold");
    assert.equal(await page.evaluate(() => localStorage.getItem("alarm-history-family")), "gold");
  } finally { await browser.close(); }
});

test("toggles that need an admin PIN ask for it and never show an unsaved value", async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await servePanel(page);
    await page.goto("http://panel.test/");
    await page.waitForFunction(() => window.ready && window.panel._config, null, { timeout: 8000 });
    await page.evaluate(() => {
      const refuse = (status, body) => Object.assign(new Error(body.error), { status, status_code: status, body });
      const server = { rf_bridge: { enabled: false }, revision: 5 };
      window.server = server;
      window.pinsSent = [];
      const callApi = panel.hass.callApi;
      const snapshot = config => ({
        ...config, rf_bridge: { ...server.rf_bridge },
        _sync: { ...config._sync, revision: server.revision },
      });
      panel.hass.callApi = async (method, endpoint, body) => {
        if (endpoint === "home_alarm/config" && method === "GET") return snapshot(await callApi(method, endpoint));
        if (endpoint !== "home_alarm/config/update") return callApi(method, endpoint, body);
        window.pinsSent.push(body.pin ?? null);
        if (!body.pin) throw refuse(400, { error: "admin_pin_required", code: "admin_pin_required" });
        if (body.pin !== "740291") throw refuse(403, { error: "Invalid PIN" });
        Object.assign(server.rf_bridge, body.data);
        server.revision += 1;
        const config = snapshot(await callApi("GET", "home_alarm/config"));
        config._sync = { ...config._sync, operation_id: body.operation_id };
        return { result: "ok", sync: config._sync, snapshot: config };
      };
      window.turnOn = () => {
        window.saved = null;
        window.saving = panel._enqueueConfigMutation("rf_bridge_settings", { enabled: true })
          .then(result => { window.saved = result.ok; });
      };
    });
    const prompt = page.locator(".admin-pin-prompt");
    const shown = () => page.evaluate(() => panel._config.rf_bridge?.enabled);
    const settled = () => page.waitForFunction(() =>
      window.saved !== null && !panel._saveCoordinator.hasPendingWork && !panel._configWritesInFlight);

    // Cancelled: nothing is saved, the page goes back to the stored value.
    await page.evaluate(() => turnOn());
    await prompt.waitFor();
    await prompt.getByText("Cancel", { exact: true }).click();
    await settled();
    await page.waitForFunction(() => panel._config.rf_bridge?.enabled === false);
    assert.equal(await page.evaluate(() => saved), false);
    assert.match(await page.evaluate(() => panel._error), /needs an admin PIN/);

    // Wrong PIN: same, with the reason.
    await page.evaluate(() => turnOn());
    await prompt.locator("input").fill("111222");
    await prompt.locator("input").press("Enter");
    await settled();
    await page.waitForFunction(() => panel._config.rf_bridge?.enabled === false);
    assert.match(await page.evaluate(() => panel._error), /PIN is wrong/);

    // Right PIN: saved, and the refused attempts left nothing to retry.
    await page.evaluate(() => turnOn());
    await prompt.locator("input").fill("740291");
    await prompt.locator("input").press("Enter");
    await settled();
    assert.equal(await page.evaluate(() => saved), true);
    assert.equal(await shown(), true);
    assert.equal(await page.evaluate(() => server.rf_bridge.enabled), true);
    assert.deepEqual(await page.evaluate(() => pinsSent), [null, null, "111222", null, "740291"]);
  } finally { await browser.close(); }
});

test("the RF Bridge switch returns to the stored value after a refused save", async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await servePanel(page);
    await page.goto("http://panel.test/");
    await page.waitForFunction(() => window.ready && window.panel._config, null, { timeout: 8000 });
    // The panel shows the new value while it saves, then the stored one again.
    const states = await page.evaluate(async () => {
      await import("/www/home_alarm/components/rf_bridge/views/rf-bridge-settings-view.js");
      const view = document.createElement("ha-rf-bridge-settings-view");
      view.t = key => key;
      view.config = { rf_bridge: { enabled: false } };
      document.body.append(view);
      await view.updateComplete;
      const toggle = view.shadowRoot.querySelector("ha-switch");
      const seen = [];
      for (const enabled of [true, false]) {
        if (enabled) toggle.checked = true;
        view.config = { rf_bridge: { enabled } };
        await view.updateComplete;
        seen.push(toggle.checked);
      }
      view.t = key => `x:${key}`;
      await view.updateComplete;
      return [...seen, view.shadowRoot.querySelector("h2").textContent.startsWith("x:")];
    });
    assert.deepEqual(states, [true, false, true]);
  } finally { await browser.close(); }
});

test("reopening Overview asks the server instead of keeping the old status", async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await servePanel(page);
    await page.goto("http://panel.test/");
    await page.waitForFunction(() => window.ready && window.panel._config, null, { timeout: 8000 });
    await page.evaluate(() => {
      window.sensorCount = 0;
      const callApi = panel.hass.callApi;
      panel.hass.callApi = async (method, endpoint, body) => {
        if (!endpoint.startsWith("home_alarm/card/status")) return callApi(method, endpoint, body);
        const provider = {
          health_id: "protection_coverage", category: "core_protection", state: "healthy", severity: "ok",
          relevant: true, enabled: true, visible: true, issues: [], action: { panel: "sensors" },
          summary_key: "overview.registry.summary.protection", icon: "mdi:shield",
          summary_args: { modes: 1, sensors: window.sensorCount }, metrics: [],
        };
        return { state: "disarmed", available: true, system_health: {
          revision: window.sensorCount + 1, providers: [provider], all_providers: [provider], issues: [], categories: [],
        } };
      };
    });
    const count = () => panel.shadowRoot.querySelector("ha-alarm-overview")
      ?._healthState.snapshot?.providers[0]?.summary_args.sensors;
    await page.evaluate(() => panel._setTab("overview"));
    await page.locator("ha-alarm-overview").waitFor({ state: "attached" });
    await page.evaluate(() => panel.shadowRoot.querySelector("ha-alarm-overview")._loadCardStatus(true));
    await page.waitForFunction(count => new Function(`return (${count})()`)() === 0, count.toString());
    await page.evaluate(() => panel._setTab("zones"));
    await page.waitForFunction(() => !panel.shadowRoot.querySelector("ha-alarm-overview"));
    await page.evaluate(() => { window.sensorCount = 3; });
    await page.evaluate(() => panel._setTab("overview"));
    await page.waitForFunction(count => new Function(`return (${count})()`)() === 3, count.toString(), { timeout: 5000 });
  } finally { await browser.close(); }
});

test("double-clicking the button that opens a dialog leaves the dialog open", async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await servePanel(page);
    await page.goto("http://panel.test/");
    await page.waitForFunction(() => window.ready, null, { timeout: 8000 });
    await page.evaluate(() => import("/www/home_alarm/components/rubise_dialog.js"));
    await page.evaluate(() => {
      const button = document.createElement("button");
      button.id = "opener";
      button.textContent = "Add";
      button.style.cssText = "position:fixed;left:4px;top:4px;z-index:1";
      button.onclick = () => {
        const dialog = document.createElement("rubise-dialog");
        dialog.open = true;
        dialog.heading = "Add sensor";
        dialog.addEventListener("closed", () => dialog.remove());
        document.body.append(dialog);
      };
      document.body.append(button);
    });
    await page.locator("#opener").dblclick({ delay: 20 });
    await page.waitForTimeout(700);
    assert.equal(await page.locator("rubise-dialog").count(), 1);
    // A separate click outside still closes it.
    await page.mouse.click(6, 6);
    await page.waitForFunction(() => !document.querySelector("rubise-dialog"));
  } finally {
    await browser.close();
  }
});

async function openComponent(page, module, tag, config) {
  await servePanel(page);
  await page.goto("http://panel.test/");
  await page.waitForFunction(() => window.ready);
  await page.evaluate(async ([module, tag, config]) => {
    const [{ createTranslator }] = await Promise.all([
      import("/www/home_alarm/i18n/index.js"), import(`/www/home_alarm/components/${module}`),
    ]);
    const el = window.el = document.createElement(tag);
    Object.assign(el, { t: createTranslator("en"), language: "en", hass: panel.hass, config });
    window.sent = [];
    el._dispatch = (section, data) => { sent.push({ section, data: structuredClone(data) }); };
    panel.replaceWith(el);
    await el.updateComplete;
  }, [module, tag, config]);
}

test("a zone saved in another window is merged into the open dialog and reported", async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage();
    const config = {
      zones: {
        hall: { name: "Hall", sensors: ["door"], always_on: false, confirmation: { enabled: false, window_seconds: 60 } },
        attic: { name: "Attic", sensors: [] },
      },
      modes: {},
      sensor_manager: { sensors: Object.fromEntries(["door", "window", "motion"].map(id =>
        [id, { sensor_id: id, sensor_name: id, sensor_type: "door", enabled: true, bindings: [] }])) },
    };
    await openComponent(page, "zones.js", "ha-alarm-zones", config);
    const elsewhere = zone => page.evaluate(async zone => {
      const zones = structuredClone(el.config.zones);
      if (zone) Object.assign(zones.hall, zone); else delete zones.hall;
      el.config = { ...el.config, zones };
      await el.updateComplete;
      return [...el.renderRoot.querySelectorAll("rubise-dialog ha-alert")].map(node => node.textContent.trim());
    }, zone);

    await page.evaluate(async () => {
      el._openEdit("hall");
      el._patchForm({ sensors: ["door", "window"] });
      await el.updateComplete;
    });
    assert.deepEqual(await elsewhere({}), [], "an unrelated refresh says nothing");
    const merged = await elsewhere({ name: "Hallway", sensors: ["motion"] });
    assert.equal(merged.length, 1);
    assert.match(merged[0], /just changed somewhere else/);
    await page.evaluate(() => el._saveEdit());
    let sent = await page.evaluate(() => window.sent.at(-1).data.hall);
    assert.equal(sent.name, "Hallway", "their new name survives");
    assert.deepEqual([...sent.sensors].sort(), ["motion", "window"], "both sensor changes survive");

    await page.evaluate(async () => { el._openEdit("hall"); el._patchForm({ name: "Entrance" }); await el.updateComplete; });
    const conflict = await elsewhere({ name: "Corridor" });
    assert.equal(conflict.length, 1);
    assert.match(conflict[0], /Zone name: Corridor.*Saving keeps your version/);
    await page.evaluate(() => el._saveEdit());
    sent = await page.evaluate(() => window.sent.at(-1).data.hall);
    assert.equal(sent.name, "Entrance");

    const count = await page.evaluate(async () => { el._openEdit("hall"); await el.updateComplete; return window.sent.length; });
    assert.match((await elsewhere(null))[0], /deleted somewhere else/);
    assert.equal(await page.evaluate(() => { el._saveEdit(); return window.sent.length; }), count,
      "a deleted zone is not created again");
  } finally {
    await browser.close();
  }
});

test("zone options are saved, and an alert-only sensor can be moved into a zone", async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage();
    await openComponent(page, "zones.js", "ha-alarm-zones", {
      zones: {
        hall: { name: "Hall", sensors: ["door", "window"] },
        water: { name: "Water", sensors: ["door"], always_on: true },
        __alert_only__: { name: "Alert-only sensors", hidden: true, system: "alert_only", sensors: ["leak"] },
      },
      modes: {},
      sensor_manager: { sensors: Object.fromEntries(["door", "window", "leak"].map(id =>
        [id, { sensor_id: id, sensor_name: id, sensor_type: "door", enabled: true, bindings: [] }])) },
    });
    // Saving closes the dialog, and with it the form, before the save is sent.
    const save = (open, patch) => page.evaluate(async ({ open, patch }) => {
      if (open) el._openEdit(open); else el._openAdd();
      el._patchForm(patch);
      await el.updateComplete;
      if (open) el._saveEdit(); else el._saveAdd();
      return Object.values(window.sent.at(-1).data)[0];
    }, { open, patch });

    assert.deepEqual((await save("hall", { confirm: true, confirmWindow: 45 })).confirmation, { enabled: true, window_seconds: 45 });
    assert.equal((await save("hall", { alwaysOn: true })).always_on, true);
    assert.equal((await save("water", { name: "Leaks" })).always_on, true, "renaming a zone keeps it Always on");

    const row = await page.evaluate(async () => {
      el._openAdd();
      await el.updateComplete;
      return [...el.renderRoot.querySelectorAll(".sensor-option")].find(node => node.textContent.includes("leak"))?.textContent;
    });
    assert.match(row, /Alert-only now/);
    const added = await save(null, { name: "Gas", sensors: ["leak"], alwaysOn: true });
    assert.deepEqual([added.always_on, added.sensors, added.from_alert_only], [true, ["leak"], ["leak"]]);
    assert.equal("from_alert_only" in await save("hall", {}), false);
  } finally {
    await browser.close();
  }
});

test("a restore that needs the admin PIN says so where the user can see it", async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 700 } });
    await openComponent(page, "system.js", "ha-alarm-system", { ui: {}, modes: {}, zones: {} });
    const shown = await page.evaluate(async () => {
      const host = document.createElement("div");
      host.style.height = "3000px"; // the message starts off screen
      el.before(host);
      el.render = () => el._renderBackupRestore();
      el._backupMode = "import";
      el._backupValidation = { ok: true, sections: [], warnings: [] };
      el._backupCompare = { ok: true, plan_id: "p", plan_checksum: "c", requires_admin_pin: true, safe_state: { safe: true }, sections: [] };
      el._backupConfirmation = "RESTORE";
      el.requestUpdate();
      await el.updateComplete;
      window.scrollTo(0, 0);
      await el._applyBackupRestore();
      await el.updateComplete;
      const message = el.renderRoot.querySelector("#backup-status");
      const box = message.getBoundingClientRect();
      return { text: message.textContent, visible: box.top >= 0 && box.bottom <= innerHeight };
    });
    assert.deepEqual(shown, { text: "Enter an admin PIN.", visible: true });
  } finally {
    await browser.close();
  }
});

test("editing a person sends only what changed, so it cannot undo another change", async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage();
    await openComponent(page, "users.js", "ha-alarm-users", {
      users: [{ id: "ana", name: "Ana", role: "user", enabled: true }], security: {},
    });
    const result = await page.evaluate(async () => {
      const user = el.config.users[0];
      el._openEdit(user);
      await el._saveEdit();
      const untouched = { sent: window.sent.length, dialog: el._dialog };
      el._openEdit(user);
      el._form = { ...el._form, name: "Ana Silva" };
      await el._saveEdit();
      return { untouched, data: window.sent.at(-1).data };
    });
    assert.deepEqual(result.untouched, { sent: 0, dialog: null });
    assert.deepEqual(result.data, { id: "ana", name: "Ana Silva" });
  } finally {
    await browser.close();
  }
});

test("choosing Guest says that a guest can't disarm", async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage();
    await openComponent(page, "users.js", "ha-alarm-users", {
      users: [{ id: "ana", name: "Ana", role: "user", enabled: true }], security: {},
    });
    await page.evaluate(() => el._openEdit(el.config.users[0]));
    const note = page.getByText("A guest can arm but not disarm.");
    const role = page.locator("select").filter({ has: page.locator("option[value=guest]") }).filter({ visible: true }).first();
    await role.waitFor();
    assert.equal(await note.count(), 0);
    await role.selectOption("guest");
    await note.waitFor();
    await role.selectOption("user");
    await note.waitFor({ state: "detached" });
  } finally {
    await browser.close();
  }
});

test("every tab shows its name on a small phone", async () => {
  const browser = await chromium.launch({ channel: "msedge", headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 320, height: 568 } });
    await servePanel(page);
    await page.goto("http://panel.test/");
    await page.waitForFunction(() => window.ready);
    const tabs = await page.locator(".tab-btn").evaluateAll(buttons => buttons.map(button => {
      const label = button.querySelector(".tab-label");
      const box = label.getBoundingClientRect();
      const area = button.getBoundingClientRect();
      return {
        name: label.textContent.trim(), visible: box.width > 0 && box.height > 0,
        fits: box.left >= area.left - 0.5 && box.right <= area.right + 0.5 && label.scrollWidth <= label.clientWidth + 1,
        tall: area.height >= 44,
      };
    }));
    assert.ok(tabs.length > 5);
    assert.deepEqual(tabs.filter(tab => !tab.name || !tab.visible || !tab.fits || !tab.tall), []);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  } finally {
    await browser.close();
  }
});

async function withPanel(check) {
  const browser = await chromium.launch({
    executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage();
    await servePanel(page);
    await page.goto("http://panel.test/");
    await page.waitForFunction(() => window.ready, null, { timeout: 8000 });
    await check(page);
  } finally {
    await browser.close();
  }
}

test("Tab can't leave an open dialog for Home Assistant's own menu", () => withPanel(async page => {
  await page.evaluate(async () => {
    await import("/www/home_alarm/components/rubise_dialog.js");
    // Home Assistant's page: its menu and the panel each have their own shadow root.
    const main = document.createElement("home-assistant-main");
    main.attachShadow({ mode: "open" }).innerHTML = `<button id="menu">Menu</button><div id="panel"></div>`;
    const inner = main.shadowRoot.getElementById("panel").attachShadow({ mode: "open" });
    inner.innerHTML = `<rubise-dialog heading="Add user"><input id="name"></rubise-dialog>`;
    const picker = document.createElement("button");
    picker.id = "picker";
    document.body.replaceChildren(main, picker);
    const dialog = window.dialog = inner.querySelector("rubise-dialog");
    dialog.addEventListener("closed", () => { window.closedBy = "yes"; });
    dialog.open = true;
    await dialog.updateComplete;
  });
  const inside = () => page.evaluate(() => {
    let node = document.activeElement;
    while (node?.shadowRoot?.activeElement) node = node.shadowRoot.activeElement;
    return dialog.contains(node) || dialog.shadowRoot.contains(node);
  });
  await page.evaluate(() => document.querySelector("home-assistant-main").shadowRoot.getElementById("menu").focus());
  assert.equal(await inside(), true);
  // A picker that Home Assistant opens beside its page keeps the focus.
  await page.locator("#picker").focus();
  assert.equal(await inside(), false);
  await page.evaluate(() => dialog.querySelector("input").focus());
  await page.keyboard.press("Escape");
  assert.equal(await page.evaluate(() => window.closedBy), "yes");
}));

test("Escape after the last wiring step leaves the form behind it open", () => withPanel(async page => {
  await page.evaluate(async () => {
    await import("/www/home_alarm/components/rubise_dialog.js");
    await import("/www/home_alarm/components/esphome_wiring.js");
    const dialog = document.createElement("rubise-dialog");
    dialog.heading = "Module";
    const view = window.view = document.createElement("rubise-wiring-preview");
    view.plan = { type: "alarm_panel", board: { preset: "esp32dev" }, cfg: { keypad_enabled: false, i2c_sda_gpio: "GPIO21", i2c_scl_gpio: "GPIO22",
      led_red_gpio: "GPIO16", led_green_gpio: "GPIO17", led_blue_gpio: "GPIO18" },
      display: { bus_type: "i2c", label: "OLED", width: 128, height: 64 } };
    window.formClosed = false;
    dialog.addEventListener("closed", () => { window.formClosed = true; });
    dialog.append(view);
    document.body.replaceChildren(dialog);
    dialog.open = true;
    await view.updateComplete;
    await view._startSteps();
    await view.updateComplete;
  });
  const next = page.locator("rubise-wiring-preview dialog .buttons .next");
  for (let i = 0; i < 60 && await page.evaluate(() => view._step); i++) await next.click();
  assert.equal(await page.evaluate(() => view._step), "");
  assert.equal(await page.evaluate(() => view._full), true);
  await page.keyboard.press("Escape");
  await page.waitForFunction(() => !view._full);
  assert.equal(await page.evaluate(() => window.formClosed), false);
}));

test("controls without a label of their own are named after their row", () => withPanel(async page => {
  const names = await page.evaluate(async () => {
    const { nameControls } = await import("/www/home_alarm/utils.js");
    const root = document.createElement("div");
    root.innerHTML = `
      <div class="field"><div><div class="field-label">Duress PIN</div><div class="field-desc">Help</div></div><ha-switch></ha-switch></div>
      <div class="field"><div class="field-label">SOS PIN</div><ha-switch></ha-switch></div>
      <div class="field"><div class="field-label">Severity</div><select></select></div>
      <label>Theme <select></select></label>
      <div class="field"><div class="field-label">Mode</div><ha-switch aria-label="Night: on"></ha-switch></div>`;
    document.body.append(root);
    nameControls(root);
    const first = root.querySelector(".field-label");
    const before = [...root.querySelectorAll("ha-switch, select")].map(x => x.accessibleLabel ?? x.getAttribute("aria-label"));
    first.textContent = "PIN de coação";
    nameControls(root);
    return [...before, root.querySelector("ha-switch").accessibleLabel];
  });
  assert.deepEqual(names, ["Duress PIN", "SOS PIN", "Severity", null, "Night: on", "PIN de coação"]);
  const open = await page.evaluate(() => [...panel.shadowRoot.querySelectorAll(".tab-btn")].map(x => x.getAttribute("aria-current")));
  assert.equal(open.filter(x => x === "page").length, 1);
}));

test("Alarm History works from the keyboard, and a replay follows along", async () => {
  const browser = await chromium.launch({
    executablePath: process.env.PANEL_TEST_BROWSER || "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    headless: true,
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await servePanel(page);
    await page.goto("http://panel.test/?historyTest&tab");
    await page.waitForFunction(() => window.panel?._config);
    await page.locator(".tab-btn").filter({ hasText: "Alarm History" }).click();
    const history = page.locator("home-alarm-history");
    await history.locator(".filter-chip").first().waitFor();
    const focused = () => page.evaluate(() => {
      let node = document.activeElement;
      while (node?.shadowRoot?.activeElement) node = node.shadowRoot.activeElement;
      return `${node?.localName}.${node?.className ?? ""}`;
    });

    // The calendar takes the focus, a day can be chosen with Enter, and Escape gives the focus back.
    const calendar = history.locator("ha-history-calendar-dialog");
    const openCalendar = async () => {
      await history.locator("ha-history-timeline").evaluate(tab =>
        tab.dispatchEvent(new CustomEvent("open-calendar", { bubbles: true, composed: true })));
      await calendar.waitFor();
    };
    await history.locator(".filter-chip").first().focus();
    await openCalendar();
    assert.match(await focused(), /^ha-history-calendar-dialog/);
    await page.keyboard.press("Shift+Tab");
    assert.match(await focused(), /day-cell active/, "Shift+Tab stays inside the calendar");
    await page.keyboard.press("Escape");
    await calendar.waitFor({ state: "detached" });
    assert.match(await focused(), /filter-chip/);
    await openCalendar();
    await calendar.locator(".day-cell.active").first().press("Enter");
    await calendar.waitFor({ state: "detached" });

    // A row opens with Enter; Enter on the Replay button inside it starts the replay instead.
    await history.evaluate(h => h._setTab("alarms"));
    const row = history.locator(".trigger-header").first();
    await row.waitFor();
    await row.press("Enter");
    assert.equal(await row.getAttribute("aria-expanded"), "true");
    await row.locator(".replay-btn").press("Enter");
    const replay = history.locator("ha-history-replay-dialog");
    await replay.waitFor();
    assert.equal(await row.getAttribute("aria-expanded"), "true");
    assert.ok(await replay.locator(".play-btn").getAttribute("aria-label"));

    // Newly reached events light up and scroll into view.
    const reached = await replay.evaluate(async dialog => {
      dialog.events = Array.from({ length: 60 }, (_, i) => ({ t: i, label: `Event ${i}` }));
      await dialog.updateComplete;
      dialog._currentTime = 50;
      dialog._applyFiredState(false);
      dialog.requestUpdate();
      await dialog.updateComplete;
      await new Promise(done => setTimeout(done, 50));
      const lit = dialog.renderRoot.querySelectorAll(".event-row.pulse").length;
      await new Promise(done => setTimeout(done, 1200));
      return { lit, scrolled: dialog.renderRoot.querySelector(".events-list").scrollTop };
    });
    assert.equal(reached.lit, 51);
    assert.ok(reached.scrolled > 0);

    // The phone sheet counts days in the home's time zone, like the desktop view does.
    const days = await history.evaluate(async () => {
      const sheet = document.createElement("ha-history-heatmap-detail-dialog");
      Object.assign(sheet, {
        open: true, sensorId: "door", hass: { config: { time_zone: "Pacific/Auckland" } },
        t: (key, values) => (key === "history.heatmap.inRange" ? `days:${values.count}` : key),
        rangeData: [{ ts: "2026-12-10T10:30:00Z" }, { ts: "2026-12-10T11:30:00Z" }],
      });
      document.body.append(sheet);
      await sheet.updateComplete;
      const text = sheet.renderRoot.textContent;
      sheet.remove();
      return text.match(/days:(\d+)/)[1];
    });
    assert.equal(days, "2");
  } finally {
    await browser.close();
  }
});
