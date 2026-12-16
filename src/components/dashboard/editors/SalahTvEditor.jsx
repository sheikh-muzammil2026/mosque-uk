"use client";

import React, { useState, useRef } from "react";
import {
  Clock,
  Sunrise,
  Sparkles,
  Upload,
  FileSpreadsheet,
  Tv,
  VolumeX,
  AlertTriangle,
  Loader2,
  Download,
} from "lucide-react";

const DISPLAY_MODES = [
  {
    id: "auto",
    label: "Auto Loop",
    description:
      "Rotates between 5-Waqt Salah screen (25s) and Notices & QR (12s).",
  },
  {
    id: "salah-only",
    label: "Salah Only",
    description:
      'Locks the 36"+ hall TV exclusively to the live clock and 5-Waqt timetable.',
  },
  {
    id: "notice-only",
    label: "Notice & QR",
    description:
      "Locks the screen to rotating mosque announcements, Hadith, and QR donation.",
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

export default function SalahTvEditor({
  config,
  onChangeConfig,
  onImportCsv,
  importingCsv,
  showToast,
}) {
  const fileInputRef = useRef(null);
  const [csvFileName, setCsvFileName] = useState("");
  const [csvPreviewRows, setCsvPreviewRows] = useState([]);

  const handlePrayerTimeChange = (prayerId, field, value) => {
    onChangeConfig((prev) => ({
      ...prev,
      prayerTimes: prev.prayerTimes.map((p) =>
        p.id === prayerId ? { ...p, [field]: value } : p
      ),
    }));
  };

  const handleTvControlChange = (field, value) => {
    onChangeConfig((prev) => ({
      ...prev,
      tvControl: {
        ...prev.tvControl,
        [field]: value,
      },
    }));
  };

  const handleJanazahChange = (field, value) => {
    onChangeConfig((prev) => ({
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

  const handleImportSubmit = async () => {
    if (csvPreviewRows.length === 0) return;
    const ok = await onImportCsv(csvPreviewRows);
    if (ok) {
      setCsvPreviewRows([]);
      setCsvFileName("");
      if (fileInputRef.current) fileInputRef.current.value = "";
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

  return (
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
                  All times use UK 24-hour format (HH:mm) •{" "}
                  {config.identity?.timezone || "Europe/London"}
                </p>
              </div>
            </div>
          </div>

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
                      handlePrayerTimeChange(
                        prayer.id,
                        "iqamah",
                        e.target.value
                      )
                    }
                    className="w-full rounded-xl border border-amber-400/35 bg-[#040a08] px-3.5 py-2.5 font-mono text-sm font-extrabold text-amber-300 focus:border-amber-400 focus:outline-none [color-scheme:dark]"
                  />
                </div>
              </div>
            ))}
          </div>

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
                  onChangeConfig((prev) => ({
                    ...prev,
                    sunrise: e.target.value,
                  }))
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
                  onChangeConfig((prev) => ({
                    ...prev,
                    jumuah1: e.target.value,
                  }))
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
                  onChangeConfig((prev) => ({
                    ...prev,
                    jumuah2: e.target.value,
                  }))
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
                  <code className="text-emerald-300">Name,Adhan,Iqamah</code> to
                  bulk-update prayer times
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

          <div className="mt-4">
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
                  onClick={handleImportSubmit}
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
      </div>

      {/* RIGHT 5 COLS: Live 36"+ TV Remote Overrides */}
      <div className="space-y-6 xl:col-span-5">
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
              <strong className="text-amber-300">Save &amp; Publish</strong> to
              broadcast this Janazah notice to all mosque hall TVs.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
