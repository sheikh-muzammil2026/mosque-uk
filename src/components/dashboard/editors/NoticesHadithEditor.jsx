"use client";

import React, { useState } from "react";
import {
  BellRing,
  BookOpen,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
} from "lucide-react";

const ACCENT_OPTIONS = [
  { value: "amber", label: "Gold (Amber)" },
  { value: "emerald", label: "Emerald" },
  { value: "rose", label: "Urgent (Rose)" },
];

export default function NoticesHadithEditor({
  config,
  onChangeConfig,
  showToast,
}) {
  const [draft, setDraft] = useState({
    category: "Mosque Notice",
    accent: "amber",
    title: "",
    description: "",
    meta: "",
    active: true,
  });

  const announcements = config.announcements || [];
  const notices = config.notices || {
    autoSlideSeconds: 9,
    hadith: { arabic: "", english: "", reference: "" },
  };

  const handleAdd = (e) => {
    e.preventDefault();
    if (!draft.title.trim()) {
      showToast("error", "Please enter a notice title before adding.");
      return;
    }
    const desc = draft.description.trim();
    const newItem = {
      id: `ann-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      category: draft.category.trim() || "Mosque Notice",
      accent: draft.accent,
      title: draft.title.trim(),
      description: desc,
      body: desc,
      meta: draft.meta.trim() || "Mosque Notice",
      active: draft.active,
    };

    onChangeConfig((prev) => ({
      ...prev,
      announcements: [newItem, ...(prev.announcements || [])],
    }));

    setDraft({
      category: "Mosque Notice",
      accent: "amber",
      title: "",
      description: "",
      meta: "",
      active: true,
    });
    showToast(
      "success",
      'Notice added. Click "Save & Publish" to push live to homepage & /tv.'
    );
  };

  const updateItem = (id, patch) => {
    onChangeConfig((prev) => ({
      ...prev,
      announcements: prev.announcements.map((item) => {
        if (item.id !== id) return item;
        const next = { ...item, ...patch };
        if (patch.description !== undefined) next.body = patch.description;
        return next;
      }),
    }));
  };

  const deleteItem = (id) => {
    onChangeConfig((prev) => ({
      ...prev,
      announcements: prev.announcements.filter((item) => item.id !== id),
    }));
  };

  const moveItem = (idx, dir) => {
    onChangeConfig((prev) => {
      const list = [...prev.announcements];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, announcements: list };
    });
  };

  const updateHadith = (field, value) => {
    onChangeConfig((prev) => ({
      ...prev,
      notices: {
        ...prev.notices,
        hadith: {
          ...prev.notices.hadith,
          [field]: value,
        },
      },
    }));
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      {/* LEFT 7 COLS: Announcements CRUD */}
      <div className="space-y-6 xl:col-span-7">
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                <BellRing className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-white">
                  Community Notices &amp; TV Announcements
                </h2>
                <p className="text-xs text-slate-400">
                  Shared live across Homepage Notice Board &amp; /tv Slide 2 (
                  {announcements.filter((a) => a.active !== false).length}{" "}
                  active)
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/35 px-3 py-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Cycle (sec):
              </label>
              <input
                type="number"
                min={3}
                max={60}
                value={notices.autoSlideSeconds}
                onChange={(e) =>
                  onChangeConfig((prev) => ({
                    ...prev,
                    notices: {
                      ...prev.notices,
                      autoSlideSeconds: Number(e.target.value) || 9,
                    },
                  }))
                }
                className="w-16 rounded-lg border border-white/15 bg-[#040a08] px-2 py-1 text-center font-mono text-xs font-bold text-amber-300 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>

          {/* Add New Notice Form */}
          <form
            onSubmit={handleAdd}
            className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-black/35 p-4"
          >
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
              Add New Notice
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input
                type="text"
                value={draft.category}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, category: e.target.value }))
                }
                placeholder="Category (e.g. Jumu'ah)"
                className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
              <select
                value={draft.accent}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, accent: e.target.value }))
                }
                className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
              >
                {ACCENT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={draft.meta}
                onChange={(e) =>
                  setDraft((p) => ({ ...p, meta: e.target.value }))
                }
                placeholder="Meta (e.g. This Friday • Main Hall)"
                className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <input
              type="text"
              value={draft.title}
              onChange={(e) =>
                setDraft((p) => ({ ...p, title: e.target.value }))
              }
              placeholder="Notice headline..."
              className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />

            <textarea
              rows={2}
              value={draft.description}
              onChange={(e) =>
                setDraft((p) => ({ ...p, description: e.target.value }))
              }
              placeholder="Notice details..."
              className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
            >
              <Plus className="h-4 w-4" />
              <span>Add Notice</span>
            </button>
          </form>

          {/* Editable Notices List */}
          <div className="mt-5 space-y-3">
            {announcements.map((item, idx) => (
              <div
                key={item.id}
                className={`space-y-3 rounded-2xl border p-4 transition ${
                  item.active !== false
                    ? "border-white/12 bg-white/[0.03]"
                    : "border-white/10 bg-black/40 opacity-65"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-slate-400">
                      #{idx + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        updateItem(item.id, { active: item.active === false })
                      }
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                        item.active !== false
                          ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-300"
                          : "border-slate-500/40 bg-slate-500/15 text-slate-300"
                      }`}
                    >
                      {item.active !== false ? (
                        <>
                          <Eye className="h-3 w-3" /> Active
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3 w-3" /> Hidden
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-amber-400/50 disabled:opacity-30"
                      title="Move up"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === announcements.length - 1}
                      className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-amber-400/50 disabled:opacity-30"
                      title="Move down"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteItem(item.id)}
                      className="rounded-lg border border-white/10 p-1.5 text-rose-300 hover:border-rose-400/50"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <input
                    type="text"
                    value={item.category}
                    onChange={(e) =>
                      updateItem(item.id, { category: e.target.value })
                    }
                    className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs font-bold text-amber-300 focus:border-amber-400 focus:outline-none"
                  />
                  <select
                    value={item.accent || "amber"}
                    onChange={(e) =>
                      updateItem(item.id, { accent: e.target.value })
                    }
                    className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                  >
                    {ACCENT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={item.meta || ""}
                    onChange={(e) =>
                      updateItem(item.id, { meta: e.target.value })
                    }
                    placeholder="Date / Hall meta"
                    className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                  />
                </div>

                <input
                  type="text"
                  value={item.title}
                  onChange={(e) =>
                    updateItem(item.id, { title: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-sm font-bold text-white focus:border-amber-400 focus:outline-none"
                />

                <textarea
                  rows={2}
                  value={item.description || item.body || ""}
                  onChange={(e) =>
                    updateItem(item.id, { description: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs leading-relaxed text-slate-200 focus:border-amber-400 focus:outline-none"
                />
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* RIGHT 5 COLS: Daily Hadith Editor */}
      <div className="space-y-6 xl:col-span-5">
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
              <BookOpen className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Hadith of the Day
              </h2>
              <p className="text-xs text-slate-400">
                Displayed in Homepage Hadith Sanctuary &amp; /tv Notice Slide
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Arabic Text (RTL)
              </label>
              <textarea
                dir="rtl"
                lang="ar"
                rows={3}
                value={notices.hadith?.arabic || ""}
                onChange={(e) => updateHadith("arabic", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-right font-serif text-lg leading-loose text-amber-200 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                English Translation
              </label>
              <textarea
                rows={3}
                value={notices.hadith?.english || ""}
                onChange={(e) => updateHadith("english", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm leading-relaxed text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Source Reference
              </label>
              <input
                type="text"
                value={notices.hadith?.reference || ""}
                onChange={(e) => updateHadith("reference", e.target.value)}
                placeholder="Sahih al-Bukhari 450 • Sahih Muslim 533"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-amber-300 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
