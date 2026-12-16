"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  Tv,
  Compass,
  BellRing,
  Layers,
  Users,
  Heart,
  HelpCircle,
  MapPin,
  RefreshCw,
  RotateCcw,
  Save,
  CheckCircle2,
  XCircle,
  Loader2,
  ExternalLink,
  Globe,
} from "lucide-react";
import { DEFAULT_MOSQUE_CONFIG, siteConfig } from "@/config/siteConfig";
import {
  fetchMosqueConfig,
  updateMosqueConfig,
  resetMosqueConfigSection,
  importPrayerTimesCsv,
  triggerTvReload,
} from "@/lib/mosqueDisplayApi";
import { revalidateMosqueSite } from "@/app/dashboard/actions";
import SalahTvEditor from "@/components/dashboard/editors/SalahTvEditor";
import IdentityHeroEditor from "@/components/dashboard/editors/IdentityHeroEditor";
import NoticesHadithEditor from "@/components/dashboard/editors/NoticesHadithEditor";
import ServicesEditor from "@/components/dashboard/editors/ServicesEditor";
import LeadershipEditor from "@/components/dashboard/editors/LeadershipEditor";
import DonationEditor from "@/components/dashboard/editors/DonationEditor";
import FaqVisitorEditor from "@/components/dashboard/editors/FaqVisitorEditor";
import LocationFooterEditor from "@/components/dashboard/editors/LocationFooterEditor";

export const CMS_TABS = [
  {
    id: "salah-tv",
    label: "Salah & TV Control",
    shortLabel: "Salah & TV",
    icon: Tv,
    resetSections: ["salah", "tvControl"],
  },
  {
    id: "identity",
    label: "Identity & Hero",
    shortLabel: "Identity",
    icon: Compass,
    resetSections: ["identity"],
  },
  {
    id: "notices",
    label: "Notices & Hadith",
    shortLabel: "Notices",
    icon: BellRing,
    resetSections: ["notices"],
  },
  {
    id: "services",
    label: "Mosque Services",
    shortLabel: "Services",
    icon: Layers,
    resetSections: ["servicesConfig"],
  },
  {
    id: "leadership",
    label: "Imams & Trustees",
    shortLabel: "Leadership",
    icon: Users,
    resetSections: ["leadership"],
  },
  {
    id: "donation",
    label: "Donations & Gift Aid",
    shortLabel: "Donations",
    icon: Heart,
    resetSections: ["donation"],
  },
  {
    id: "faq",
    label: "FAQs & Visitor Guide",
    shortLabel: "FAQs",
    icon: HelpCircle,
    resetSections: ["faqSection"],
  },
  {
    id: "location-footer",
    label: "Location & Footer",
    shortLabel: "Location",
    icon: MapPin,
    resetSections: ["locationFooter"],
  },
];

function formatUkTimestamp(isoString, timezone) {
  if (!isoString) return "Not yet synced";
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone || siteConfig.timezone,
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

export default function MosqueAdminCms() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab") || "salah-tv";
  const activeTabObj =
    CMS_TABS.find((t) => t.id === rawTab) || CMS_TABS[0];
  const activeTab = activeTabObj.id;

  const [config, setConfig] = useState(DEFAULT_MOSQUE_CONFIG);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [hasUnsaved, setHasUnsaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resetting, setResetting] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const [reloadingTv, setReloadingTv] = useState(false);
  const [importingCsv, setImportingCsv] = useState(false);

  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = (type, message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ type, message });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 5000);
  };

  useEffect(() => {
    let active = true;

    async function loadConfig() {
      try {
        const data = await fetchMosqueConfig();
        if (active) {
          setConfig(data);
          setHasUnsaved(false);
        }
      } catch (err) {
        if (active) {
          showToast(
            "error",
            err?.message ||
              "Could not load live config from server. Showing local defaults."
          );
        }
      } finally {
        if (active) setLoadingInitial(false);
      }
    }

    loadConfig();
    return () => {
      active = false;
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleConfigChange = (updater) => {
    setConfig((prev) =>
      typeof updater === "function" ? updater(prev) : updater
    );
    setHasUnsaved(true);
    setConfirmReset(false);
  };

  const handleSelectTab = (tabId) => {
    setConfirmReset(false);
    router.replace(`/dashboard/tv-control?tab=${tabId}`, { scroll: false });
  };

  const triggerRevalidation = async () => {
    try {
      await revalidateMosqueSite();
    } catch {
      // Non-blocking if local cache revalidation is unavailable
    }
  };

  const handleSaveAndPublish = async () => {
    setSaving(true);
    try {
      const result = await updateMosqueConfig({
        identity: config.identity,
        prayerTimes: config.prayerTimes,
        sunrise: config.sunrise,
        jumuah1: config.jumuah1,
        jumuah2: config.jumuah2,
        announcements: config.announcements,
        notices: config.notices,
        servicesConfig: config.servicesConfig,
        leadership: config.leadership,
        donation: config.donation,
        faqSection: config.faqSection,
        locationFooter: config.locationFooter,
        tvControl: config.tvControl,
      });
      setConfig(result.data);
      setHasUnsaved(false);
      await triggerRevalidation();
      showToast(
        "success",
        "Saved & published! Public homepage updated immediately and /tv screens sync within 15s."
      );
    } catch (err) {
      showToast("error", err?.message || "Failed to save configuration.");
    } finally {
      setSaving(false);
    }
  };

  const handleResetCurrentSection = async () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    setResetting(true);
    setConfirmReset(false);
    try {
      let latestData = config;
      for (const secKey of activeTabObj.resetSections) {
        const result = await resetMosqueConfigSection(secKey);
        latestData = result.data;
      }
      setConfig(latestData);
      setHasUnsaved(false);
      await triggerRevalidation();
      showToast(
        "success",
        `"${activeTabObj.label}" reset to default values and published.`
      );
    } catch (err) {
      showToast("error", err?.message || "Failed to reset section.");
    } finally {
      setResetting(false);
    }
  };

  const handleImportCsv = async (rows) => {
    setImportingCsv(true);
    try {
      const result = await importPrayerTimesCsv(rows);
      setConfig(result.data);
      setHasUnsaved(false);
      await triggerRevalidation();
      showToast(
        "success",
        result.message || "CSV prayer timetable imported & published!"
      );
      return true;
    } catch (err) {
      showToast("error", err?.message || "CSV import failed.");
      return false;
    } finally {
      setImportingCsv(false);
    }
  };

  const handleForceReloadTv = async () => {
    setReloadingTv(true);
    try {
      const result = await triggerTvReload();
      setConfig(result.data);
      showToast(
        "success",
        'Force Reload signal sent! Connected 36"+ mosque TV screens will refresh within 15 seconds.'
      );
    } catch (err) {
      showToast("error", err?.message || "Failed to broadcast TV reload.");
    } finally {
      setReloadingTv(false);
    }
  };

  if (loadingInitial) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.04] px-6 py-4">
          <Loader2 className="h-5 w-5 animate-spin text-amber-400" />
          <span className="text-sm font-semibold text-slate-200">
            Loading live Mosque CMS configuration...
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-16">
      {/* Floating Toast Notification */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-6 right-6 z-50 flex max-w-md items-start gap-3 rounded-2xl border px-5 py-4 shadow-2xl backdrop-blur-xl ${
            toast.type === "success"
              ? "border-emerald-400/50 bg-[#071f17]/95 text-emerald-100"
              : "border-rose-400/50 bg-[#260b11]/95 text-rose-100"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
          ) : (
            <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-400" />
          )}
          <div className="text-sm font-semibold leading-snug">
            {toast.message}
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-2 text-xs opacity-70 hover:opacity-100"
          >
            ✕
          </button>
        </div>
      )}

      {/* Top Sticky CMS Action Header */}
      <div className="sticky top-0 z-30 rounded-3xl border border-white/15 bg-gradient-to-r from-[#081712]/95 via-[#07130f]/95 to-[#0a1b14]/95 p-5 sm:p-6 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate text-xs font-bold uppercase tracking-[0.22em] text-amber-400">
                {config.identity?.mosqueName || siteConfig.mosqueName}
              </p>
              {hasUnsaved && (
                <span className="rounded-full border border-amber-400/50 bg-amber-400/15 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-200">
                  Unsaved Changes
                </span>
              )}
            </div>
            <h1 className="mt-1 text-xl sm:text-2xl lg:text-3xl font-extrabold tracking-tight text-white">
              {activeTabObj.label}
            </h1>
            <p className="mt-1 text-xs text-slate-400">
              Last published (UK Time):{" "}
              <strong className="font-mono text-slate-200">
                {formatUkTimestamp(
                  config.updatedAt,
                  config.identity?.timezone
                )}
              </strong>{" "}
              • Live sync to <code>/</code> &amp; <code>/tv</code>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-bold text-slate-200 transition hover:border-amber-400/45 hover:text-amber-200"
            >
              <Globe className="h-3.5 w-3.5 text-amber-400" />
              <span>Site</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </Link>

            <Link
              href="/tv"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2.5 text-xs font-bold text-slate-200 transition hover:border-emerald-400/45 hover:text-emerald-200"
            >
              <Tv className="h-3.5 w-3.5 text-emerald-400" />
              <span>/tv</span>
              <ExternalLink className="h-3 w-3 opacity-60" />
            </Link>

            <button
              type="button"
              onClick={handleResetCurrentSection}
              disabled={resetting || saving}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-bold transition disabled:opacity-50 ${
                confirmReset
                  ? "border-rose-400 bg-rose-500/25 text-rose-100"
                  : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-rose-400/50 hover:text-rose-200"
              }`}
            >
              <RotateCcw
                className={`h-3.5 w-3.5 ${resetting ? "animate-spin" : ""}`}
              />
              <span>
                {resetting
                  ? "Resetting..."
                  : confirmReset
                  ? `Confirm Reset ${activeTabObj.shortLabel}?`
                  : "Reset Section"}
              </span>
            </button>

            <button
              type="button"
              onClick={handleForceReloadTv}
              disabled={reloadingTv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-sky-400/35 bg-sky-500/15 px-3.5 py-2.5 text-xs font-bold text-sky-200 transition hover:bg-sky-500/25 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${reloadingTv ? "animate-spin" : ""}`}
              />
              <span>{reloadingTv ? "Sending..." : "Reload TVs"}</span>
            </button>

            <button
              type="button"
              onClick={handleSaveAndPublish}
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-2.5 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg transition hover:from-amber-300 hover:to-amber-400 disabled:opacity-60"
            >
              {saving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Publishing...</span>
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  <span>Save &amp; Publish</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Horizontal Tab Bar (Quick switch on all viewports) */}
        <div className="mt-4 flex items-center gap-1.5 overflow-x-auto border-t border-white/10 pt-3.5 pb-0.5">
          {CMS_TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleSelectTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  isActive
                    ? "border border-amber-400/45 bg-amber-400/15 text-amber-300"
                    : "border border-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{tab.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Section Editor */}
      {activeTab === "salah-tv" && (
        <SalahTvEditor
          config={config}
          onChangeConfig={handleConfigChange}
          onImportCsv={handleImportCsv}
          importingCsv={importingCsv}
          showToast={showToast}
        />
      )}

      {activeTab === "identity" && (
        <IdentityHeroEditor
          config={config}
          onChangeConfig={handleConfigChange}
        />
      )}

      {activeTab === "notices" && (
        <NoticesHadithEditor
          config={config}
          onChangeConfig={handleConfigChange}
          showToast={showToast}
        />
      )}

      {activeTab === "services" && (
        <ServicesEditor
          config={config}
          onChangeConfig={handleConfigChange}
          showToast={showToast}
        />
      )}

      {activeTab === "leadership" && (
        <LeadershipEditor
          config={config}
          onChangeConfig={handleConfigChange}
          showToast={showToast}
        />
      )}

      {activeTab === "donation" && (
        <DonationEditor
          config={config}
          onChangeConfig={handleConfigChange}
          showToast={showToast}
        />
      )}

      {activeTab === "faq" && (
        <FaqVisitorEditor
          config={config}
          onChangeConfig={handleConfigChange}
          showToast={showToast}
        />
      )}

      {activeTab === "location-footer" && (
        <LocationFooterEditor
          config={config}
          onChangeConfig={handleConfigChange}
        />
      )}
    </div>
  );
}
