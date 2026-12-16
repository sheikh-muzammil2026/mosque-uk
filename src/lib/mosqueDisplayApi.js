import { API_BASE_URL, DEFAULT_MOSQUE_CONFIG } from "@/config/siteConfig";

export function normalizeMosqueConfig(raw) {
  const defaults = DEFAULT_MOSQUE_CONFIG;
  const data = raw && typeof raw === "object" ? raw : {};

  const rawIdentity =
    data.identity && typeof data.identity === "object" ? data.identity : {};
  const rawNotices =
    data.notices && typeof data.notices === "object" ? data.notices : {};
  const rawHadith =
    rawNotices.hadith && typeof rawNotices.hadith === "object"
      ? rawNotices.hadith
      : {};
  const rawServices =
    data.servicesConfig && typeof data.servicesConfig === "object"
      ? data.servicesConfig
      : {};
  const rawLeadership =
    data.leadership && typeof data.leadership === "object"
      ? data.leadership
      : {};
  const rawDonation =
    data.donation && typeof data.donation === "object" ? data.donation : {};
  const rawBank =
    rawDonation.bank && typeof rawDonation.bank === "object"
      ? rawDonation.bank
      : {};
  const rawFaq =
    data.faqSection && typeof data.faqSection === "object"
      ? data.faqSection
      : {};
  const rawFooter =
    data.locationFooter && typeof data.locationFooter === "object"
      ? data.locationFooter
      : {};
  const rawTv =
    data.tvControl && typeof data.tvControl === "object" ? data.tvControl : {};
  const rawJanazah =
    rawTv.janazahAlert && typeof rawTv.janazahAlert === "object"
      ? rawTv.janazahAlert
      : {};

  const announcementsSource = Array.isArray(data.announcements)
    ? data.announcements
    : defaults.announcements;

  const announcements = announcementsSource.map((item, idx) => {
    const desc =
      typeof item?.description === "string" && item.description.length > 0
        ? item.description
        : typeof item?.body === "string"
        ? item.body
        : "";
    return {
      id: item?.id || `ann-${idx + 1}`,
      category: item?.category || "Mosque Notice",
      accent: ["amber", "emerald", "rose"].includes(item?.accent)
        ? item.accent
        : "amber",
      title: item?.title || "",
      description: desc,
      body: desc,
      meta: item?.meta || "",
      active: item?.active !== false,
    };
  });

  return {
    _id: data._id || defaults._id,
    identity: {
      ...defaults.identity,
      ...rawIdentity,
      taglines:
        Array.isArray(rawIdentity.taglines) && rawIdentity.taglines.length > 0
          ? rawIdentity.taglines
          : defaults.identity.taglines,
    },
    prayerTimes:
      Array.isArray(data.prayerTimes) && data.prayerTimes.length === 5
        ? data.prayerTimes
        : defaults.prayerTimes,
    sunrise: data.sunrise || defaults.sunrise,
    jumuah1: data.jumuah1 || defaults.jumuah1,
    jumuah2: data.jumuah2 || defaults.jumuah2,
    announcements,
    notices: {
      autoSlideSeconds:
        typeof rawNotices.autoSlideSeconds === "number" &&
        rawNotices.autoSlideSeconds >= 3
          ? rawNotices.autoSlideSeconds
          : defaults.notices.autoSlideSeconds,
      hadith: {
        ...defaults.notices.hadith,
        ...rawHadith,
      },
    },
    servicesConfig: {
      autoSlideSeconds:
        typeof rawServices.autoSlideSeconds === "number" &&
        rawServices.autoSlideSeconds >= 3
          ? rawServices.autoSlideSeconds
          : defaults.servicesConfig.autoSlideSeconds,
      items: Array.isArray(rawServices.items)
        ? rawServices.items
        : defaults.servicesConfig.items,
    },
    leadership: {
      imams: Array.isArray(rawLeadership.imams)
        ? rawLeadership.imams
        : defaults.leadership.imams,
      trustees: Array.isArray(rawLeadership.trustees)
        ? rawLeadership.trustees
        : defaults.leadership.trustees,
    },
    donation: {
      presetAmounts:
        Array.isArray(rawDonation.presetAmounts) &&
        rawDonation.presetAmounts.length > 0
          ? rawDonation.presetAmounts
          : defaults.donation.presetAmounts,
      donationFunds: Array.isArray(rawDonation.donationFunds)
        ? rawDonation.donationFunds
        : defaults.donation.donationFunds,
      bank: {
        ...defaults.donation.bank,
        ...rawBank,
      },
      donationUrl: rawDonation.donationUrl || defaults.donation.donationUrl,
      qrImageUrl: rawDonation.qrImageUrl || defaults.donation.qrImageUrl,
      tickerMessages: Array.isArray(rawDonation.tickerMessages)
        ? rawDonation.tickerMessages
        : defaults.donation.tickerMessages,
    },
    faqSection: {
      visitBookingHref:
        rawFaq.visitBookingHref || defaults.faqSection.visitBookingHref,
      visitorSteps: Array.isArray(rawFaq.visitorSteps)
        ? rawFaq.visitorSteps
        : defaults.faqSection.visitorSteps,
      faqs: Array.isArray(rawFaq.faqs) ? rawFaq.faqs : defaults.faqSection.faqs,
    },
    locationFooter: {
      ...defaults.locationFooter,
      ...rawFooter,
      quickLinks: Array.isArray(rawFooter.quickLinks)
        ? rawFooter.quickLinks
        : defaults.locationFooter.quickLinks,
      policyLinks: Array.isArray(rawFooter.policyLinks)
        ? rawFooter.policyLinks
        : defaults.locationFooter.policyLinks,
    },
    tvControl: {
      displayMode: rawTv.displayMode || defaults.tvControl.displayMode,
      forceSilentAlert: Boolean(rawTv.forceSilentAlert),
      silentAlertText:
        rawTv.silentAlertText ?? defaults.tvControl.silentAlertText,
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

export const normalizeDisplayConfig = normalizeMosqueConfig;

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

export async function fetchMosqueConfig() {
  const res = await fetch(`${API_BASE_URL}/api/mosque-config`, {
    method: "GET",
    cache: "no-store",
  });
  const json = await parseJsonResponse(res);
  return normalizeMosqueConfig(json.data);
}

export const fetchMosqueDisplay = fetchMosqueConfig;

export async function updateMosqueConfig(payload) {
  const res = await fetch(`${API_BASE_URL}/api/mosque-config`, {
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
    data: normalizeMosqueConfig(json.data),
  };
}

export const updateMosqueDisplay = updateMosqueConfig;

export async function resetMosqueConfigSection(section) {
  const res = await fetch(`${API_BASE_URL}/api/mosque-config/reset-section`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ section }),
  });
  const json = await parseJsonResponse(res);
  return {
    ...json,
    data: normalizeMosqueConfig(json.data),
  };
}

export async function importPrayerTimesCsv(rows) {
  const res = await fetch(`${API_BASE_URL}/api/mosque-config/import-csv`, {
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
    data: normalizeMosqueConfig(json.data),
  };
}

export async function triggerTvReload() {
  const res = await fetch(`${API_BASE_URL}/api/mosque-config/reload-tv`, {
    method: "POST",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
    },
  });
  const json = await parseJsonResponse(res);
  return {
    ...json,
    data: normalizeMosqueConfig(json.data),
  };
}
