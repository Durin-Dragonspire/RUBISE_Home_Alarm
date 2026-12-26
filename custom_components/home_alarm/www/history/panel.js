// Home Assistant reads the custom panel element from its entry module.
if (!customElements.get("home-alarm-history")) await import("./view.js?v=15");
window.customPanelElement = "home-alarm-history";
