import { API_BASE_URL, DEFAULT_DISPLAY_CONFIG } from "@/config/siteConfig";

export function normalizeDisplayConfig(raw) {
  const data = raw && typeof raw === "object" ? raw : {};
  const rawTv = data.tvControl && typeof data.tvControl === "object" ? data.tvControl : {};
  const rawJanazah =
    rawTv.janazahAlert && typeof rawTv.janazahAlert === "object"
      ? rawTv.janazahAlert
      : {};

  return {
    _id: data._id || DEFAULT_DISPLAY_CONFIG._id,
    prayerTimes:
      Array.isArray(data.prayerTimes) && data.prayerTimes.length === 5
        ? data.prayerTimes
        : DEFAULT_DISPLAY_CONFIG.prayerTimes,
    sunrise: data.sunrise || DEFAULT_DISPLAY_CONFIG.sunrise,
    jumuah1: data.jumuah1 || DEFAULT_DISPLAY_CONFIG.jumuah1,
    jumuah2: data.jumuah2 || DEFAULT_DISPLAY_CONFIG.jumuah2,
    announcements: Array.isArray(data.announcements)
      ? data.announcements
      : DEFAULT_DISPLAY_CONFIG.announcements,
    tvControl: {
      displayMode: rawTv.displayMode || DEFAULT_DISPLAY_CONFIG.tvControl.displayMode,
      forceSilentAlert: Boolean(rawTv.forceSilentAlert),
      silentAlertText:
        rawTv.silentAlertText ?? DEFAULT_DISPLAY_CONFIG.tvControl.silentAlertText,
      janazahAlert: {
        active: Boolean(rawJanazah.active),
        deceasedName: rawJanazah.deceasedName || "",
        prayerTime: rawJanazah.prayerTime || "",
        burialLocation: rawJanazah.burialLocation || "",
      },
      reloadTimestamp:
        typeof rawTv.reloadTimestamp === "number" ? rawTv.reloadTimestamp : 0,
    },
    updatedAt: data.updatedAt || null,
  };
}

async function parseJsonResponse(res) {
  const json = await res.json().catch(() => ({}));
  if (!res.ok) {
    const message =
      json.error || json.message || `Request failed (${res.status})`;
    const error = new Error(message);
    error.status = res.status;
    throw error;
  }
  return json;
}

export async function fetchMosqueDisplay() {
  const res = await fetch(`${API_BASE_URL}/api/mosque-display`, {
    method: "GET",
    cache: "no-store",
  });
  const json = await parseJsonResponse(res);
  return normalizeDisplayConfig(json.data);
}

export async function updateMosqueDisplay(payload) {
  const res = await fetch(`${API_BASE_URL}/api/mosque-display`, {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  const json = await parseJsonResponse(res);
  return {
    ...json,
    data: normalizeDisplayConfig(json.data),
  };
}

export async function importPrayerTimesCsv(rows) {
  const res = await fetch(`${API_BASE_URL}/api/mosque-display/import-csv`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ rows }),
  });
  const json = await parseJsonResponse(res);
  return {
    ...json,
    data: normalizeDisplayConfig(json.data),
  };
}

export async function triggerTvReload() {
  const res = await fetch(`${API_BASE_URL}/api/mosque-display/reload-tv`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const json = await parseJsonResponse(res);
  return {
    ...json,
    data: normalizeDisplayConfig(json.data),
  };
}
