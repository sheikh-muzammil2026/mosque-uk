"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Clock,
  Sunrise,
  Sparkles,
  Upload,
  FileSpreadsheet,
  BellRing,
  Plus,
  Trash2,
  Tv,
  RefreshCw,
  VolumeX,
  AlertTriangle,
  Save,
  CheckCircle2,
  XCircle,
  Loader2,
  Download,
  ExternalLink,
} from "lucide-react";
import Link from "next/link";
import { DEFAULT_DISPLAY_CONFIG, siteConfig } from "@/config/siteConfig";
import {
  fetchMosqueDisplay,
  updateMosqueDisplay,
  importPrayerTimesCsv,
  triggerTvReload,
} from "@/lib/mosqueDisplayApi";

const DISPLAY_MODES = [
  {
    id: "auto",
    label: "Auto Loop",
    description: "Rotates between 5-Waqt Salah screen (25s) and Notices & QR (12s).",
  },
  {
    id: "salah-only",
    label: "Salah Only",
    description: "Locks the 36\"+ hall TV exclusively to the live clock and 5-Waqt timetable.",
  },
  {
    id: "notice-only",
    label: "Notice & QR",
    description: "Locks the screen to rotating mosque announcements, Hadith, and QR donation.",
  },
];

function parseCsvText(csvText) {
  const lines = csvText
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (lines.length === 0) return [];

  const splitCsvLine = (line) =>
    line
      .split(",")
      .map((cell) => cell.trim().replace(/^"|"$/g, ""));

  const firstCells = splitCsvLine(lines[0]).map((c) => c.toLowerCase());
  const hasHeader =
    firstCells[0]?.includes("name") ||
    firstCells[0]?.includes("prayer") ||
    firstCells[1]?.includes("adhan") ||
    firstCells[2]?.includes("iqamah");

  const dataLines = hasHeader ? lines.slice(1) : lines;
  const rows = [];

  for (const line of dataLines) {
    const [name = "", adhan = "", iqamah = ""] = splitCsvLine(line);
    if (!name) continue;
    rows.push({
      name: name.trim(),
      adhan: adhan.trim(),
      iqamah: iqamah.trim(),
    });
  }

  return rows;
}

function formatUkTimestamp(isoString) {
  if (!isoString) return "Not yet synced";
  try {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: siteConfig.timezone,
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

export default function TvControlDashboardPage() {
  const [config, setConfig] = useState(DEFAULT_DISPLAY_CONFIG);
  const [loadingInitial, setLoadingInitial] = useState(true);
  const [saving, setSaving] = useState(false);
  const [reloadingTv, setReloadingTv] = useState(false);
  const [importingCsv, setImportingCsv] = useState(false);

  // CSV Importer state
  const fileInputRef = useRef(null);
  const [csvFileName, setCsvFileName] = useState("");
  const [csvPreviewRows, setCsvPreviewRows] = useState([]);

  // New Announcement draft state
  const [newAnnouncement, setNewAnnouncement] = useState({
    category: "Mosque Notice",
    title: "",
    body: "",
  });

  // Toast notification state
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
        const data = await fetchMosqueDisplay();
        if (active) setConfig(data);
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

  const handlePrayerTimeChange = (prayerId, field, value) => {
    setConfig((prev) => ({
      ...prev,
      prayerTimes: prev.prayerTimes.map((p) =>
        p.id === prayerId ? { ...p, [field]: value } : p
      ),
    }));
  };

  const handleTvControlChange = (field, value) => {
    setConfig((prev) => ({
      ...prev,
      tvControl: {
        ...prev.tvControl,
        [field]: value,
      },
    }));
  };

  const handleJanazahChange = (field, value) => {
    setConfig((prev) => ({
      ...prev,
      tvControl: {
        ...prev.tvControl,
        janazahAlert: {
          ...prev.tvControl.janazahAlert,
          [field]: value,
        },
      },
    }));
  };

  const handleAddAnnouncement = (e) => {
    e.preventDefault();
    const title = newAnnouncement.title.trim();
    const body = newAnnouncement.body.trim();
    const category = newAnnouncement.category.trim() || "Notice";

    if (!title) {
      showToast("error", "Please enter an announcement title before adding.");
      return;
    }

    const item = {
      id: `ann-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      category,
      title,
      body,
    };

    setConfig((prev) => ({
      ...prev,
      announcements: [item, ...(prev.announcements || [])],
    }));

    setNewAnnouncement({
      category: "Mosque Notice",
      title: "",
      body: "",
    });
    showToast(
      "success",
      'Announcement added to list. Click "Save & Publish" to push live to TVs.'
    );
  };

  const handleDeleteAnnouncement = (id) => {
    setConfig((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((item) => item.id !== id),
    }));
  };

  const handleCsvFileSelect = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const parsed = parseCsvText(text);
      if (parsed.length === 0) {
        showToast(
          "error",
          "CSV appears empty. Expected columns: Name,Adhan,Iqamah"
        );
        setCsvPreviewRows([]);
        setCsvFileName("");
        return;
      }
      setCsvFileName(file.name);
      setCsvPreviewRows(parsed);
    } catch {
      showToast("error", "Failed to read the selected CSV file.");
    }
  };

  const handleImportCsvSubmit = async () => {
    if (csvPreviewRows.length === 0) return;
    setImportingCsv(true);
    try {
      const result = await importPrayerTimesCsv(csvPreviewRows);
      setConfig(result.data);
      setCsvPreviewRows([]);
      setCsvFileName("");
      if (fileInputRef.current) fileInputRef.current.value = "";
      showToast(
        "success",
        result.message || "CSV prayer timetable imported & published!"
      );
    } catch (err) {
      showToast("error", err?.message || "CSV import failed.");
    } finally {
      setImportingCsv(false);
    }
  };

  const handleDownloadSampleCsv = () => {
    const sampleLines = [
      "Name,Adhan,Iqamah",
      ...config.prayerTimes.map((p) => `${p.name},${p.adhan},${p.iqamah}`),
      `Sunrise,${config.sunrise},${config.sunrise}`,
      `Jumuah1,${config.jumuah1},${config.jumuah1}`,
      `Jumuah2,${config.jumuah2},${config.jumuah2}`,
    ].join("\n");

    const blob = new Blob([sampleLines], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "salah-timetable-sample.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSaveAndPublish = async () => {
    setSaving(true);
    try {
      const result = await updateMosqueDisplay({
        prayerTimes: config.prayerTimes,
        sunrise: config.sunrise,
        jumuah1: config.jumuah1,
        jumuah2: config.jumuah2,
        announcements: config.announcements,
        tvControl: config.tvControl,
      });
      setConfig(result.data);
      showToast(
        "success",
        result.message ||
          "Saved & published! All TV displays & homepage will sync within 15 seconds."
      );
    } catch (err) {
      showToast("error", err?.message || "Failed to save configuration.");
    } finally {
      setSaving(false);
    }
  };

  const handleForceReloadTv = async () => {
    setReloadingTv(true);
    try {
      const result = await triggerTvReload();
      setConfig(result.data);
      showToast(
        "success",
        "Force Reload signal sent! Connected 36\"+ mosque TV screens will refresh within 15 seconds."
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
            Loading live Salah timetable &amp; TV controls...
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

      {/* Top Sticky Action Header */}
      <div className="flex flex-col justify-between gap-4 rounded-3xl border border-white/15 bg-gradient-to-r from-[#081712] via-[#07130f] to-[#0a1b14] p-5 sm:p-6 lg:flex-row lg:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400">
            {siteConfig.mosqueName}
          </p>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
            Salah Timetable &amp; 36&quot;+ TV Screen Control
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-slate-400">
            Last published (UK Time):{" "}
            <strong className="font-mono text-slate-200">
              {formatUkTimestamp(config.updatedAt)}
            </strong>{" "}
            • Auto-syncs to <code>/tv</code> &amp; <code>/</code> every 15s
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/tv"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-xs sm:text-sm font-bold text-slate-200 transition hover:border-amber-400/45 hover:text-amber-200"
          >
            <Tv className="h-4 w-4 text-emerald-400" />
            <span>Preview /tv</span>
            <ExternalLink className="h-3.5 w-3.5 opacity-60" />
          </Link>

          <button
            type="button"
            onClick={handleForceReloadTv}
            disabled={reloadingTv}
            className="inline-flex items-center gap-2 rounded-xl border border-sky-400/35 bg-sky-500/15 px-4 py-3 text-xs sm:text-sm font-bold text-sky-200 transition hover:bg-sky-500/25 disabled:opacity-50"
          >
            <RefreshCw
              className={`h-4 w-4 ${reloadingTv ? "animate-spin" : ""}`}
            />
            <span>{reloadingTv ? "Sending Signal..." : "Force Reload TVs"}</span>
          </button>

          <button
            type="button"
            onClick={handleSaveAndPublish}
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-amber-400 to-amber-500 px-5 py-3 text-xs sm:text-sm font-extrabold text-slate-950 shadow-lg transition hover:from-amber-300 hover:to-amber-400 disabled:opacity-60"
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

      {/* Main 12-Column Responsive Dashboard Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        {/* LEFT 7 COLS: Daily Salah & Jumu'ah Editor + CSV Importer */}
        <div className="space-y-6 xl:col-span-7">
          {/* Daily Salah Timetable Card */}
          <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                  <Clock className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    Daily 5-Waqt Salah &amp; Jumu&apos;ah Times
                  </h2>
                  <p className="text-xs text-slate-400">
                    All times use UK 24-hour format (HH:mm) • Europe/London
                  </p>
                </div>
              </div>
            </div>

            {/* 5 Prayers Table */}
            <div className="mt-5 space-y-3">
              <div className="hidden grid-cols-12 gap-3 px-3 text-[11px] font-bold uppercase tracking-wider text-slate-400 sm:grid">
                <span className="col-span-4">Prayer</span>
                <span className="col-span-4">Start / Adhan (24H)</span>
                <span className="col-span-4 text-amber-300">Iqamah (24H)</span>
              </div>

              {config.prayerTimes.map((prayer) => (
                <div
                  key={prayer.id}
                  className="grid grid-cols-1 items-center gap-3 rounded-2xl border border-white/10 bg-black/35 p-3.5 sm:grid-cols-12"
                >
                  <div className="sm:col-span-4">
                    <p className="text-base font-extrabold text-white">
                      {prayer.name}
                    </p>
                    <p className="text-xs text-slate-400">{prayer.arabic}</p>
                  </div>

                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-400 sm:hidden">
                      Adhan (24H)
                    </label>
                    <input
                      type="time"
                      value={prayer.adhan}
                      onChange={(e) =>
                        handlePrayerTimeChange(prayer.id, "adhan", e.target.value)
                      }
                      className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3.5 py-2.5 font-mono text-sm font-bold text-white focus:border-amber-400 focus:outline-none [color-scheme:dark]"
                    />
                  </div>

                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[11px] font-semibold text-amber-300 sm:hidden">
                      Iqamah (24H)
                    </label>
                    <input
                      type="time"
                      value={prayer.iqamah}
                      onChange={(e) =>
                        handlePrayerTimeChange(prayer.id, "iqamah", e.target.value)
                      }
                      className="w-full rounded-xl border border-amber-400/35 bg-[#040a08] px-3.5 py-2.5 font-mono text-sm font-extrabold text-amber-300 focus:border-amber-400 focus:outline-none [color-scheme:dark]"
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Sunrise, 1st Jumu'ah, 2nd Jumu'ah */}
            <div className="mt-5 grid grid-cols-1 gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-black/35 p-3.5">
                <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-slate-300">
                  <Sunrise className="h-4 w-4 text-amber-400" />
                  <span>Sunrise</span>
                </label>
                <input
                  type="time"
                  value={config.sunrise}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, sunrise: e.target.value }))
                  }
                  className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3.5 py-2.5 font-mono text-sm font-bold text-white focus:border-amber-400 focus:outline-none [color-scheme:dark]"
                />
              </div>

              <div className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-3.5">
                <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  <span>1st Jumu&apos;ah</span>
                </label>
                <input
                  type="time"
                  value={config.jumuah1}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, jumuah1: e.target.value }))
                  }
                  className="w-full rounded-xl border border-amber-400/35 bg-[#040a08] px-3.5 py-2.5 font-mono text-sm font-extrabold text-amber-300 focus:border-amber-400 focus:outline-none [color-scheme:dark]"
                />
              </div>

              <div className="rounded-2xl border border-amber-400/25 bg-amber-400/[0.06] p-3.5">
                <label className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-300">
                  <Sparkles className="h-4 w-4 text-amber-300" />
                  <span>2nd Jumu&apos;ah</span>
                </label>
                <input
                  type="time"
                  value={config.jumuah2}
                  onChange={(e) =>
                    setConfig((prev) => ({ ...prev, jumuah2: e.target.value }))
                  }
                  className="w-full rounded-xl border border-amber-400/35 bg-[#040a08] px-3.5 py-2.5 font-mono text-sm font-extrabold text-amber-300 focus:border-amber-400 focus:outline-none [color-scheme:dark]"
                />
              </div>
            </div>
          </section>

          {/* CSV Bulk Importer Card */}
          <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                  <FileSpreadsheet className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    CSV Timetable Importer
                  </h2>
                  <p className="text-xs text-slate-400">
                    Upload a CSV with columns{" "}
                    <code className="text-emerald-300">Name,Adhan,Iqamah</code>{" "}
                    to bulk-update prayer times
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadSampleCsv}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:border-emerald-400/45 hover:text-emerald-300"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Sample CSV</span>
              </button>
            </div>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,text/csv"
                onChange={handleCsvFileSelect}
                className="block w-full cursor-pointer rounded-xl border border-dashed border-white/25 bg-black/35 p-3 text-xs text-slate-300 file:mr-3 file:rounded-lg file:border-0 file:bg-emerald-500/20 file:px-3 file:py-1.5 file:text-xs file:font-bold file:text-emerald-200 hover:border-emerald-400/50"
              />
            </div>

            {csvPreviewRows.length > 0 && (
              <div className="mt-4 rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.06] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-bold text-emerald-200">
                    Parsed {csvPreviewRows.length} row(s) from{" "}
                    <span className="underline">{csvFileName}</span>
                  </p>
                  <button
                    type="button"
                    onClick={handleImportCsvSubmit}
                    disabled={importingCsv}
                    className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-extrabold text-slate-950 transition hover:bg-emerald-300 disabled:opacity-50"
                  >
                    {importingCsv ? (
                      <>
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        <span>Importing...</span>
                      </>
                    ) : (
                      <>
                        <Upload className="h-3.5 w-3.5" />
                        <span>Apply &amp; Publish CSV</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead>
                      <tr className="border-b border-white/10 text-slate-400">
                        <th className="py-1.5 pr-3">Name</th>
                        <th className="py-1.5 pr-3">Adhan</th>
                        <th className="py-1.5">Iqamah</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 font-mono">
                      {csvPreviewRows.map((row, idx) => (
                        <tr key={`${row.name}-${idx}`}>
                          <td className="py-1.5 pr-3 font-sans font-semibold text-white">
                            {row.name}
                          </td>
                          <td className="py-1.5 pr-3 text-slate-200">
                            {row.adhan}
                          </td>
                          <td className="py-1.5 font-bold text-amber-300">
                            {row.iqamah}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </section>

          {/* TV Rotating Announcements Manager */}
          <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                <BellRing className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  TV Screen Rotating Announcements
                </h2>
                <p className="text-xs text-slate-400">
                  Displayed on Slide 2 of <code>/tv</code> ({config.announcements.length}{" "}
                  active)
                </p>
              </div>
            </div>

            {/* Add Announcement Form */}
            <form
              onSubmit={handleAddAnnouncement}
              className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-black/35 p-4"
            >
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Category Badge
                  </label>
                  <input
                    type="text"
                    value={newAnnouncement.category}
                    onChange={(e) =>
                      setNewAnnouncement((prev) => ({
                        ...prev,
                        category: e.target.value,
                      }))
                    }
                    placeholder="e.g. Jumu'ah Khutbah"
                    className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Headline Title
                  </label>
                  <input
                    type="text"
                    value={newAnnouncement.title}
                    onChange={(e) =>
                      setNewAnnouncement((prev) => ({
                        ...prev,
                        title: e.target.value,
                      }))
                    }
                    placeholder="Enter clear, distance-readable headline"
                    className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  Announcement Body
                </label>
                <textarea
                  rows={2}
                  value={newAnnouncement.body}
                  onChange={(e) =>
                    setNewAnnouncement((prev) => ({
                      ...prev,
                      body: e.target.value,
                    }))
                  }
                  placeholder="Short details visible from across the prayer hall..."
                  className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl border border-amber-400/40 bg-amber-400/15 px-4 py-2 text-xs font-extrabold text-amber-200 transition hover:bg-amber-400/25"
              >
                <Plus className="h-4 w-4" />
                <span>Add Announcement</span>
              </button>
            </form>

            {/* Current Announcements List */}
            <div className="mt-4 space-y-3">
              {config.announcements.length === 0 ? (
                <p className="rounded-2xl border border-dashed border-white/15 p-5 text-center text-xs text-slate-400">
                  No announcements configured. Add one above to display on the
                  Notice &amp; QR slide.
                </p>
              ) : (
                config.announcements.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-start justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-4"
                  >
                    <div className="min-w-0">
                      <span className="inline-block rounded-full border border-amber-400/30 bg-amber-400/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-300">
                        {item.category}
                      </span>
                      <h3 className="mt-1.5 text-sm font-extrabold text-white">
                        {item.title}
                      </h3>
                      {item.body && (
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {item.body}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleDeleteAnnouncement(item.id)}
                      title="Delete announcement"
                      className="shrink-0 rounded-xl border border-white/10 p-2 text-slate-400 transition hover:border-rose-400/50 hover:bg-rose-500/15 hover:text-rose-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </section>
        </div>

        {/* RIGHT 5 COLS: Live 36"+ TV Remote Overrides */}
        <div className="space-y-6 xl:col-span-5">
          {/* Display Mode Selector */}
          <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
            <div className="flex items-center gap-3 border-b border-white/10 pb-4">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                <Tv className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  36&quot;+ TV Display Mode
                </h2>
                <p className="text-xs text-slate-400">
                  Control what appears on mosque hall TV screens remotely
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {DISPLAY_MODES.map((mode) => {
                const selected = config.tvControl.displayMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => handleTvControlChange("displayMode", mode.id)}
                    className={`flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left transition ${
                      selected
                        ? "border-amber-400 bg-amber-400/15 shadow-[0_0_25px_rgba(251,191,36,0.12)]"
                        : "border-white/10 bg-black/30 hover:border-white/25"
                    }`}
                  >
                    <div>
                      <p
                        className={`text-sm font-extrabold ${
                          selected ? "text-amber-300" : "text-white"
                        }`}
                      >
                        {mode.label}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-300">
                        {mode.description}
                      </p>
                    </div>
                    <span
                      className={`mt-1 h-4 w-4 shrink-0 rounded-full border-2 ${
                        selected
                          ? "border-amber-300 bg-amber-400"
                          : "border-slate-500"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </section>

          {/* Instant Silent Phone Banner Override */}
          <section className="rounded-3xl border border-amber-400/25 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-300">
                  <VolumeX className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    Silent Phone Banner Override
                  </h2>
                  <p className="text-xs text-slate-400">
                    Manually show alert anytime (also auto-shows 3 mins before
                    Iqamah)
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={config.tvControl.forceSilentAlert}
                onClick={() =>
                  handleTvControlChange(
                    "forceSilentAlert",
                    !config.tvControl.forceSilentAlert
                  )
                }
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                  config.tvControl.forceSilentAlert
                    ? "bg-rose-500"
                    : "bg-white/15"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    config.tvControl.forceSilentAlert
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Silent Alert Banner Text
              </label>
              <input
                type="text"
                value={config.tvControl.silentAlertText}
                onChange={(e) =>
                  handleTvControlChange("silentAlertText", e.target.value)
                }
                placeholder="Please Straighten the Rows & Switch Mobile Phones to Silent"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-400 focus:outline-none"
              />
            </div>
          </section>

          {/* Urgent Janazah TV Alert Override */}
          <section
            className={`rounded-3xl border p-5 sm:p-6 shadow-xl transition ${
              config.tvControl.janazahAlert.active
                ? "border-rose-400/70 bg-gradient-to-b from-rose-950/50 to-[#081511]"
                : "border-white/15 bg-[#081511]/90"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/20 text-rose-300">
                  <AlertTriangle className="h-5 w-5" />
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-white">
                    Urgent Janazah TV Alert
                  </h2>
                  <p className="text-xs text-slate-400">
                    Immediately overrides the top of all 36&quot;+ hall screens
                  </p>
                </div>
              </div>

              <button
                type="button"
                role="switch"
                aria-checked={config.tvControl.janazahAlert.active}
                onClick={() =>
                  handleJanazahChange(
                    "active",
                    !config.tvControl.janazahAlert.active
                  )
                }
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition ${
                  config.tvControl.janazahAlert.active
                    ? "bg-rose-500"
                    : "bg-white/15"
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition ${
                    config.tvControl.janazahAlert.active
                      ? "translate-x-6"
                      : "translate-x-1"
                  }`}
                />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Name of Deceased (Marhum / Marhumah)
                </label>
                <input
                  type="text"
                  value={config.tvControl.janazahAlert.deceasedName}
                  onChange={(e) =>
                    handleJanazahChange("deceasedName", e.target.value)
                  }
                  placeholder="e.g. Haji Abdul Rahman (Rahimahullah)"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Salat al-Janazah Time
                </label>
                <input
                  type="text"
                  value={config.tvControl.janazahAlert.prayerTime}
                  onChange={(e) =>
                    handleJanazahChange("prayerTime", e.target.value)
                  }
                  placeholder="e.g. Today after Dhuhr Jama'ah (13:15)"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Burial Location / Cemetery
                </label>
                <input
                  type="text"
                  value={config.tvControl.janazahAlert.burialLocation}
                  onChange={(e) =>
                    handleJanazahChange("burialLocation", e.target.value)
                  }
                  placeholder="e.g. Gardens of Peace Muslim Cemetery, Ilford"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-rose-400 focus:outline-none"
                />
              </div>
            </div>

            {config.tvControl.janazahAlert.active && (
              <div className="mt-4 rounded-2xl border border-rose-400/40 bg-rose-500/15 p-3 text-xs font-semibold text-rose-100">
                Live preview enabled — click{" "}
                <strong className="text-amber-300">Save &amp; Publish</strong>{" "}
                to broadcast this Janazah notice to all mosque hall TVs.
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
