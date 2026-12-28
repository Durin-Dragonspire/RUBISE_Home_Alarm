import { formatDateTime as formatSharedDateTime } from "../../../utils.js?v=33";

export function formatPercent(value) {
    if (value == null || Number.isNaN(value)) {
        return "0%";
    }
    return `${Math.round(value * 100)}%`;
}

export function humanizeValue(value) {
    return String(value || "")
        .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
        .replace(/[_-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim()
        .replace(/\b\w/g, (char) => char.toUpperCase());
}

export function translatedLabel(t, key, fallback = "") {
    const tt = t || ((keyPath) => keyPath);
    const label = tt(key);
    if (label && label !== key && !String(label).startsWith(`${key}.`)) {
        return label;
    }
    return fallback || humanizeValue(String(key || "").split(".").pop());
}

export function formatDateTime(value, t = null, options = {}) {
    const tt = t || ((key) => key);
    if (value == null || value === "") {
        return tt("rfBridge.time.never");
    }
    const date = typeof value === "number" ? new Date(value * 1000) : new Date(String(value));
    if (Number.isNaN(date.getTime())) {
        return String(value);
    }
    return formatSharedDateTime(date, {
        language: options.language,
        clockFormat: options.clockFormat,
        fallback: String(value),
    });
}
export function formatCountMap(counts, t = null) {
    const tt = t || ((key) => key);
    if (!counts || Object.keys(counts).length === 0) {
        return tt("rfBridge.time.none");
    }
    return Object.entries(counts)
        .map(([key, value]) => `${key}: ${value}`)
        .join(", ");
}
export function formatRelativeActivity(now, ts, t = null) {
    const tt = t || ((key) => key);
    if (!ts) {
        return tt("rfBridge.time.noRecentActivity");
    }
    const delta = Math.max(0, now - ts);
    if (delta < 2) {
        return tt("rfBridge.time.justNow");
    }
    if (delta < 60) {
        return tt("rfBridge.time.secondsAgo", { count: Math.round(delta) });
    }
    if (delta < 3600) {
        return tt("rfBridge.time.minutesAgo", { count: Math.round(delta / 60) });
    }
    return tt("rfBridge.time.hoursAgo", { count: Math.round(delta / 3600) });
}
export function downloadJson(filename, payload) {
    const blob = new Blob([JSON.stringify(payload, null, 2)], {
        type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}
export function parseCodeList(raw) {
    return raw
        .split(/[\n,]+/)
        .map((value) => value.trim())
        .filter(Boolean);
}
export function uniqueSorted(values) {
    return Array.from(new Set(values)).sort();
}

