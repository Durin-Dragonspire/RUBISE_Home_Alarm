// Registers the "rubise" icon set with Home Assistant, so the sidebar can show
// the miniature Heartguard as rubise:heartguard. Loaded on every Home Assistant
// page (see __init__.py), so it is self-contained and does nothing else.
//
// The path is the miniature Heartguard of the Rubise design system 3.0.1,
// unchanged; components/rubise_brand.js carries the same data.
// Brand artwork, Copyright (C) 2026 Durin-Dragonspire, all rights reserved.
// It is not licensed under the AGPL: see NOTICE.
(() => {
  const ICONS = {
    heartguard: {
      viewBox: "0 0 1000 1000",
      path: "M500.0 38.0Q650.0 109.0 860.0 119.0Q901.0 121.0 901.0 162.0V373.0Q901.0 760.0 500.0 964.0Q99.0 760.0 99.0 373.0V162.0Q99.0 121.0 140.0 119.0Q350.0 109.0 500.0 38.0ZM500.0 368.0C349.0 227.0 144.0 457.0 312.0 568.0L371.0 614.0H629.0L688.0 568.0C856.0 457.0 651.0 227.0 500.0 394.0ZM196.0 316.0Q378.0 207.0 595.0 254.0L720.0 245.0L684.0 229.0L807.0 192.0Q676.0 103.0 569.0 192.0Q293.0 130.0 196.0 316.0ZM344.0 696.0 500.0 848.0 656.0 696.0 600.0 675.0H400.0ZM544.0 456.0C559.0 343.0 699.0 343.0 714.0 456.0Q713.401 463.486 709.485 466.22Q700.322 472.616 673.0 453.0Q629.0 421.0 585.0 453.0Q557.678 472.616 548.515 466.22Q544.599 463.486 544.0 456.0ZM286.0 456.0C301.0 343.0 441.0 343.0 456.0 456.0Q455.401 463.486 451.485 466.22Q442.322 472.616 415.0 453.0Q371.0 421.0 327.0 453.0Q299.678 472.616 290.515 466.22Q286.599 463.486 286.0 456.0ZM414.0 530.0Q500.0 479.0 586.0 530.0L500.0 589.0Z",
    },
  };
  const registry = (window.customIcons = window.customIcons || {});
  if (registry.rubise) return;
  registry.rubise = {
    getIcon: async (name) => ICONS[name] || ICONS.heartguard,
    getIconList: async () => Object.keys(ICONS).map((name) => ({ name })),
  };

  // On a cold load the sidebar can draw before this script arrives; Home
  // Assistant does not retry an unknown icon set, so the entry would stay
  // blank until a refresh. Re-apply any rubise: icon that was drawn too early.
  const refresh = () => {
    const sidebar = document.querySelector("home-assistant")?.shadowRoot
      ?.querySelector("home-assistant-main")?.shadowRoot
      ?.querySelector("ha-sidebar")?.shadowRoot;
    if (!sidebar) return;
    for (const el of sidebar.querySelectorAll("ha-icon")) {
      const icon = el.icon;
      if (typeof icon !== "string" || !icon.startsWith("rubise:")) continue;
      if (el.shadowRoot?.querySelector("ha-svg-icon")) continue;
      el.icon = "";
      Promise.resolve().then(() => { el.icon = icon; });
    }
  };
  for (const delay of [0, 1000, 4000]) setTimeout(refresh, delay);
})();
