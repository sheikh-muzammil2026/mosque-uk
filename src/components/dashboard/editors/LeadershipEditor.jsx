"use client";

import React, { useState } from "react";
import {
  BookOpen,
  Scale,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

export default function LeadershipEditor({
  config,
  onChangeConfig,
  showToast,
}) {
  const leadership = config.leadership || { imams: [], trustees: [] };
  const imams = leadership.imams || [];
  const trustees = leadership.trustees || [];

  const [imamDraft, setImamDraft] = useState({
    name: "",
    role: "",
    image: "",
    qualifications: "",
    bio: "",
    surgeryTime: "",
    languagesText: "English, Arabic",
    email: "",
  });

  const [trusteeDraft, setTrusteeDraft] = useState({
    name: "",
    position: "",
    image: "",
    responsibility: "",
    verified: "DBS & Charity Commission Verified",
  });

  const addImam = (e) => {
    e.preventDefault();
    if (!imamDraft.name.trim()) {
      showToast("error", "Please enter the Imam's name.");
      return;
    }
    const item = {
      id: `imam-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: imamDraft.name.trim(),
      role: imamDraft.role.trim() || "Resident Imam",
      image: imamDraft.image.trim(),
      qualifications: imamDraft.qualifications.trim(),
      bio: imamDraft.bio.trim(),
      surgeryTime: imamDraft.surgeryTime.trim(),
      languages: imamDraft.languagesText
        .split(",")
        .map((l) => l.trim())
        .filter(Boolean),
      email: imamDraft.email.trim(),
    };
    onChangeConfig((prev) => ({
      ...prev,
      leadership: {
        ...prev.leadership,
        imams: [...(prev.leadership.imams || []), item],
      },
    }));
    setImamDraft({
      name: "",
      role: "",
      image: "",
      qualifications: "",
      bio: "",
      surgeryTime: "",
      languagesText: "English, Arabic",
      email: "",
    });
    showToast("success", 'Imam added. Click "Save & Publish" to publish.');
  };

  const updateImam = (id, patch) => {
    onChangeConfig((prev) => ({
      ...prev,
      leadership: {
        ...prev.leadership,
        imams: prev.leadership.imams.map((m) =>
          m.id === id ? { ...m, ...patch } : m
        ),
      },
    }));
  };

  const deleteImam = (id) => {
    onChangeConfig((prev) => ({
      ...prev,
      leadership: {
        ...prev.leadership,
        imams: prev.leadership.imams.filter((m) => m.id !== id),
      },
    }));
  };

  const moveImam = (idx, dir) => {
    onChangeConfig((prev) => {
      const list = [...prev.leadership.imams];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, leadership: { ...prev.leadership, imams: list } };
    });
  };

  const addTrustee = (e) => {
    e.preventDefault();
    if (!trusteeDraft.name.trim()) {
      showToast("error", "Please enter the Trustee's name.");
      return;
    }
    const item = {
      id: `tr-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: trusteeDraft.name.trim(),
      position: trusteeDraft.position.trim() || "Trustee",
      image: trusteeDraft.image.trim(),
      responsibility: trusteeDraft.responsibility.trim(),
      verified:
        trusteeDraft.verified.trim() || "DBS & Charity Commission Verified",
    };
    onChangeConfig((prev) => ({
      ...prev,
      leadership: {
        ...prev.leadership,
        trustees: [...(prev.leadership.trustees || []), item],
      },
    }));
    setTrusteeDraft({
      name: "",
      position: "",
      image: "",
      responsibility: "",
      verified: "DBS & Charity Commission Verified",
    });
    showToast("success", 'Trustee added. Click "Save & Publish" to publish.');
  };

  const updateTrustee = (id, patch) => {
    onChangeConfig((prev) => ({
      ...prev,
      leadership: {
        ...prev.leadership,
        trustees: prev.leadership.trustees.map((t) =>
          t.id === id ? { ...t, ...patch } : t
        ),
      },
    }));
  };

  const deleteTrustee = (id) => {
    onChangeConfig((prev) => ({
      ...prev,
      leadership: {
        ...prev.leadership,
        trustees: prev.leadership.trustees.filter((t) => t.id !== id),
      },
    }));
  };

  const moveTrustee = (idx, dir) => {
    onChangeConfig((prev) => {
      const list = [...prev.leadership.trustees];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, leadership: { ...prev.leadership, trustees: list } };
    });
  };

  return (
    <div className="space-y-8">
      {/* SECTION 1: RESIDENT IMAMS */}
      <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
            <BookOpen className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-white">
              Resident Imams &amp; Scholars ({imams.length})
            </h2>
            <p className="text-xs text-slate-400">
              Displayed in the top carousel of Imams &amp; Governance
            </p>
          </div>
        </div>

        <form
          onSubmit={addImam}
          className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-black/35 p-4"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
            Add Imam / Scholar
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={imamDraft.name}
              onChange={(e) =>
                setImamDraft((p) => ({ ...p, name: e.target.value }))
              }
              placeholder="Full Name (e.g. Shaykh ...)"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            <input
              type="text"
              value={imamDraft.role}
              onChange={(e) =>
                setImamDraft((p) => ({ ...p, role: e.target.value }))
              }
              placeholder="Role (e.g. Head Imam & Khatib)"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            <input
              type="url"
              value={imamDraft.image}
              onChange={(e) =>
                setImamDraft((p) => ({ ...p, image: e.target.value }))
              }
              placeholder="Portrait HTTPS Image URL"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={imamDraft.qualifications}
              onChange={(e) =>
                setImamDraft((p) => ({ ...p, qualifications: e.target.value }))
              }
              placeholder="Qualifications"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            />
            <input
              type="text"
              value={imamDraft.surgeryTime}
              onChange={(e) =>
                setImamDraft((p) => ({ ...p, surgeryTime: e.target.value }))
              }
              placeholder="Surgery Time (e.g. Tue & Thu • 6–8 PM)"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            />
            <input
              type="email"
              value={imamDraft.email}
              onChange={(e) =>
                setImamDraft((p) => ({ ...p, email: e.target.value }))
              }
              placeholder="Email address"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={imamDraft.languagesText}
              onChange={(e) =>
                setImamDraft((p) => ({ ...p, languagesText: e.target.value }))
              }
              placeholder="Languages (comma separated)"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            />
            <input
              type="text"
              value={imamDraft.bio}
              onChange={(e) =>
                setImamDraft((p) => ({ ...p, bio: e.target.value }))
              }
              placeholder="Short biography..."
              className="sm:col-span-2 rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
          >
            <Plus className="h-4 w-4" />
            <span>Add Imam</span>
          </button>
        </form>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {imams.map((imam, idx) => (
            <div
              key={imam.id}
              className="space-y-2.5 rounded-2xl border border-white/12 bg-white/[0.03] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {imam.image ? (
                    <img
                      src={imam.image}
                      alt={imam.name}
                      className="h-11 w-11 shrink-0 rounded-full border border-amber-400/40 object-cover"
                    />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber-400/40 bg-black/50 text-amber-300">
                      <BookOpen className="h-5 w-5" />
                    </span>
                  )}
                  <span className="truncate text-sm font-extrabold text-white">
                    {imam.name}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveImam(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-amber-400/50 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveImam(idx, 1)}
                    disabled={idx === imams.length - 1}
                    className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-amber-400/50 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteImam(imam.id)}
                    className="rounded-lg border border-white/10 p-1.5 text-rose-300 hover:border-rose-400/50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={imam.name}
                  onChange={(e) =>
                    updateImam(imam.id, { name: e.target.value })
                  }
                  placeholder="Name"
                  className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs font-bold text-white focus:border-amber-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={imam.role}
                  onChange={(e) =>
                    updateImam(imam.id, { role: e.target.value })
                  }
                  placeholder="Role"
                  className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-emerald-300 focus:border-amber-400 focus:outline-none"
                />
                <input
                  type="url"
                  value={imam.image || ""}
                  onChange={(e) =>
                    updateImam(imam.id, { image: e.target.value })
                  }
                  placeholder="Portrait URL"
                  className="sm:col-span-2 rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-300 focus:border-amber-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={imam.qualifications || ""}
                  onChange={(e) =>
                    updateImam(imam.id, { qualifications: e.target.value })
                  }
                  placeholder="Qualifications"
                  className="sm:col-span-2 rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-amber-200 focus:border-amber-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={imam.surgeryTime || ""}
                  onChange={(e) =>
                    updateImam(imam.id, { surgeryTime: e.target.value })
                  }
                  placeholder="Surgery Time"
                  className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                />
                <input
                  type="email"
                  value={imam.email || ""}
                  onChange={(e) =>
                    updateImam(imam.id, { email: e.target.value })
                  }
                  placeholder="Email"
                  className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={
                    Array.isArray(imam.languages)
                      ? imam.languages.join(", ")
                      : ""
                  }
                  onChange={(e) =>
                    updateImam(imam.id, {
                      languages: e.target.value
                        .split(",")
                        .map((l) => l.trim())
                        .filter(Boolean),
                    })
                  }
                  placeholder="Languages (comma separated)"
                  className="sm:col-span-2 rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                />
                <textarea
                  rows={2}
                  value={imam.bio || ""}
                  onChange={(e) => updateImam(imam.id, { bio: e.target.value })}
                  placeholder="Biography"
                  className="sm:col-span-2 rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: BOARD OF TRUSTEES */}
      <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
        <div className="flex items-center gap-3 border-b border-white/10 pb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
            <Scale className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-lg font-extrabold text-white">
              Board of Trustees &amp; UK Governance ({trustees.length})
            </h2>
            <p className="text-xs text-slate-400">
              Displayed in the bottom carousel of Imams &amp; Governance
            </p>
          </div>
        </div>

        <form
          onSubmit={addTrustee}
          className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-black/35 p-4"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
            Add Charity Trustee
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={trusteeDraft.name}
              onChange={(e) =>
                setTrusteeDraft((p) => ({ ...p, name: e.target.value }))
              }
              placeholder="Full Name"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
            <input
              type="text"
              value={trusteeDraft.position}
              onChange={(e) =>
                setTrusteeDraft((p) => ({ ...p, position: e.target.value }))
              }
              placeholder="Position (e.g. Hon. Treasurer)"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
            <input
              type="url"
              value={trusteeDraft.image}
              onChange={(e) =>
                setTrusteeDraft((p) => ({ ...p, image: e.target.value }))
              }
              placeholder="Portrait HTTPS Image URL"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <input
              type="text"
              value={trusteeDraft.responsibility}
              onChange={(e) =>
                setTrusteeDraft((p) => ({
                  ...p,
                  responsibility: e.target.value,
                }))
              }
              placeholder="Key Responsibility"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-emerald-400 focus:outline-none"
            />
            <input
              type="text"
              value={trusteeDraft.verified}
              onChange={(e) =>
                setTrusteeDraft((p) => ({ ...p, verified: e.target.value }))
              }
              placeholder="Verification Badge Text"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-emerald-400 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-300"
          >
            <Plus className="h-4 w-4" />
            <span>Add Trustee</span>
          </button>
        </form>

        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {trustees.map((trustee, idx) => (
            <div
              key={trustee.id}
              className="space-y-2.5 rounded-2xl border border-white/12 bg-white/[0.03] p-4"
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {trustee.image ? (
                    <img
                      src={trustee.image}
                      alt={trustee.name}
                      className="h-11 w-11 shrink-0 rounded-full border border-emerald-400/40 object-cover"
                    />
                  ) : (
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-emerald-400/40 bg-black/50 text-emerald-300">
                      <Scale className="h-5 w-5" />
                    </span>
                  )}
                  <span className="truncate text-sm font-extrabold text-white">
                    {trustee.name}
                  </span>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveTrustee(idx, -1)}
                    disabled={idx === 0}
                    className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-emerald-400/50 disabled:opacity-30"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveTrustee(idx, 1)}
                    disabled={idx === trustees.length - 1}
                    className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-emerald-400/50 disabled:opacity-30"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteTrustee(trustee.id)}
                    className="rounded-lg border border-white/10 p-1.5 text-rose-300 hover:border-rose-400/50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <input
                  type="text"
                  value={trustee.name}
                  onChange={(e) =>
                    updateTrustee(trustee.id, { name: e.target.value })
                  }
                  placeholder="Name"
                  className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs font-bold text-white focus:border-emerald-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={trustee.position}
                  onChange={(e) =>
                    updateTrustee(trustee.id, { position: e.target.value })
                  }
                  placeholder="Position"
                  className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-amber-300 focus:border-emerald-400 focus:outline-none"
                />
                <input
                  type="url"
                  value={trustee.image || ""}
                  onChange={(e) =>
                    updateTrustee(trustee.id, { image: e.target.value })
                  }
                  placeholder="Portrait URL"
                  className="sm:col-span-2 rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-300 focus:border-emerald-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={trustee.responsibility || ""}
                  onChange={(e) =>
                    updateTrustee(trustee.id, {
                      responsibility: e.target.value,
                    })
                  }
                  placeholder="Responsibility"
                  className="sm:col-span-2 rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-200 focus:border-emerald-400 focus:outline-none"
                />
                <input
                  type="text"
                  value={trustee.verified || ""}
                  onChange={(e) =>
                    updateTrustee(trustee.id, { verified: e.target.value })
                  }
                  placeholder="Verification badge"
                  className="sm:col-span-2 rounded-xl border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-emerald-300 focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
