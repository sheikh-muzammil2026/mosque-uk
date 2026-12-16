"use client";

import React, { useState } from "react";
import {
  MapPin,
  Link as LinkIcon,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
} from "lucide-react";

export default function LocationFooterEditor({ config, onChangeConfig }) {
  const footer = config.locationFooter;
  const [quickDraft, setQuickDraft] = useState({ label: "", href: "" });
  const [policyDraft, setPolicyDraft] = useState({ label: "", href: "" });

  const updateFooter = (patch) => {
    onChangeConfig((prev) => ({
      ...prev,
      locationFooter: {
        ...prev.locationFooter,
        ...patch,
      },
    }));
  };

  const addLink = (listKey, draft, setDraft) => (e) => {
    e.preventDefault();
    if (!draft.label.trim()) return;
    updateFooter({
      [listKey]: [
        ...(footer[listKey] || []),
        { label: draft.label.trim(), href: draft.href.trim() || "#" },
      ],
    });
    setDraft({ label: "", href: "" });
  };

  const updateLink = (listKey, idx, patch) => {
    updateFooter({
      [listKey]: footer[listKey].map((l, i) =>
        i === idx ? { ...l, ...patch } : l
      ),
    });
  };

  const moveLink = (listKey, idx, dir) => {
    const list = [...footer[listKey]];
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    [list[idx], list[target]] = [list[target], list[idx]];
    updateFooter({ [listKey]: list });
  };

  const removeLink = (listKey, idx) => {
    updateFooter({
      [listKey]: footer[listKey].filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      {/* LEFT 7 COLS: Parking, Transit, Accessibility, Hours & Maps */}
      <div className="space-y-6 xl:col-span-7">
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Parking Guidance, Accessibility &amp; Opening Hours
              </h2>
              <p className="text-xs text-slate-400">
                Displayed in the Visit &amp; Directions footer section
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-amber-300">
                Parking Etiquette Title
              </label>
              <input
                type="text"
                value={footer.parkingNoticeTitle || ""}
                onChange={(e) =>
                  updateFooter({ parkingNoticeTitle: e.target.value })
                }
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm font-bold text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Parking Etiquette Message
              </label>
              <textarea
                rows={2}
                value={footer.parkingNoticeBody || ""}
                onChange={(e) =>
                  updateFooter({ parkingNoticeBody: e.target.value })
                }
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-xs leading-relaxed text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="space-y-2 rounded-2xl border border-white/10 bg-black/30 p-3.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-amber-300">
                  Car Park Heading &amp; Details
                </label>
                <input
                  type="text"
                  value={footer.carParkTitle || ""}
                  onChange={(e) =>
                    updateFooter({ carParkTitle: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs font-bold text-white"
                />
                <textarea
                  rows={2}
                  value={footer.carParkDetails || ""}
                  onChange={(e) =>
                    updateFooter({ carParkDetails: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-300"
                />
              </div>

              <div className="space-y-2 rounded-2xl border border-white/10 bg-black/30 p-3.5">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  Public Transport Heading &amp; Details
                </label>
                <input
                  type="text"
                  value={footer.transitTitle || ""}
                  onChange={(e) =>
                    updateFooter({ transitTitle: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs font-bold text-white"
                />
                <textarea
                  rows={2}
                  value={footer.transitDetails || ""}
                  onChange={(e) =>
                    updateFooter({ transitDetails: e.target.value })
                  }
                  className="w-full rounded-lg border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-300"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Full Accessibility Details
                </label>
                <textarea
                  rows={3}
                  value={footer.accessibilityDetails || ""}
                  onChange={(e) =>
                    updateFooter({ accessibilityDetails: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs leading-relaxed text-white focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Mosque Opening Hours
                </label>
                <textarea
                  rows={3}
                  value={footer.openingHours || ""}
                  onChange={(e) =>
                    updateFooter({ openingHours: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs leading-relaxed text-white focus:border-amber-400 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-3 border-t border-white/10 pt-4">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Google Maps Embed iframe URL
                </label>
                <input
                  type="url"
                  value={footer.googleMapsEmbedUrl || ""}
                  onChange={(e) =>
                    updateFooter({ googleMapsEmbedUrl: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-xs font-mono text-slate-200 focus:border-amber-400 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Google Maps Directions URL
                  </label>
                  <input
                    type="url"
                    value={footer.directionsUrl || ""}
                    onChange={(e) =>
                      updateFooter({ directionsUrl: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-xs font-mono text-slate-200 focus:border-amber-400 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    WhatsApp Broadcast URL
                  </label>
                  <input
                    type="url"
                    value={footer.whatsappUrl || ""}
                    onChange={(e) =>
                      updateFooter({ whatsappUrl: e.target.value })
                    }
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-xs font-mono text-emerald-300 focus:border-emerald-400 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* RIGHT 5 COLS: Quick Links & Policy Links */}
      <div className="space-y-6 xl:col-span-5">
        {/* Quick Links */}
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <LinkIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Footer Quick Links
              </h2>
              <p className="text-xs text-slate-400">
                Primary navigation shortcuts in the footer
              </p>
            </div>
          </div>

          <form
            onSubmit={addLink("quickLinks", quickDraft, setQuickDraft)}
            className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-5"
          >
            <input
              type="text"
              value={quickDraft.label}
              onChange={(e) =>
                setQuickDraft((p) => ({ ...p, label: e.target.value }))
              }
              placeholder="Link label"
              className="sm:col-span-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={quickDraft.href}
              onChange={(e) =>
                setQuickDraft((p) => ({ ...p, href: e.target.value }))
              }
              placeholder="#section or /path"
              className="sm:col-span-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs font-mono text-slate-200"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-amber-400 px-3 py-2 text-xs font-extrabold text-slate-950"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </form>

          <div className="mt-3 space-y-2">
            {(footer.quickLinks || []).map((link, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/30 p-2"
              >
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) =>
                    updateLink("quickLinks", idx, { label: e.target.value })
                  }
                  className="w-1/2 rounded-lg bg-[#040a08] px-2.5 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  value={link.href}
                  onChange={(e) =>
                    updateLink("quickLinks", idx, { href: e.target.value })
                  }
                  className="w-1/2 rounded-lg bg-[#040a08] px-2.5 py-1.5 font-mono text-xs text-amber-300"
                />
                <button
                  type="button"
                  onClick={() => moveLink("quickLinks", idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-white/10 p-1 text-slate-300 disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveLink("quickLinks", idx, 1)}
                  disabled={idx === footer.quickLinks.length - 1}
                  className="rounded-lg border border-white/10 p-1 text-slate-300 disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeLink("quickLinks", idx)}
                  className="rounded-lg border border-white/10 p-1 text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Policy Links */}
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="border-b border-white/10 pb-3">
            <h2 className="text-lg font-extrabold text-white">
              Bottom Policy &amp; PDF Links
            </h2>
            <p className="text-xs text-slate-400">
              Safeguarding, GDPR, and Monthly Salah PDF links
            </p>
          </div>

          <form
            onSubmit={addLink("policyLinks", policyDraft, setPolicyDraft)}
            className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-5"
          >
            <input
              type="text"
              value={policyDraft.label}
              onChange={(e) =>
                setPolicyDraft((p) => ({ ...p, label: e.target.value }))
              }
              placeholder="Policy label"
              className="sm:col-span-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white"
            />
            <input
              type="text"
              value={policyDraft.href}
              onChange={(e) =>
                setPolicyDraft((p) => ({ ...p, href: e.target.value }))
              }
              placeholder="#policy or URL"
              className="sm:col-span-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs font-mono text-slate-200"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-400 px-3 py-2 text-xs font-extrabold text-slate-950"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </form>

          <div className="mt-3 space-y-2">
            {(footer.policyLinks || []).map((link, idx) => (
              <div
                key={idx}
                className="flex items-center gap-1.5 rounded-xl border border-white/10 bg-black/30 p-2"
              >
                <input
                  type="text"
                  value={link.label}
                  onChange={(e) =>
                    updateLink("policyLinks", idx, { label: e.target.value })
                  }
                  className="w-1/2 rounded-lg bg-[#040a08] px-2.5 py-1.5 text-xs text-white"
                />
                <input
                  type="text"
                  value={link.href}
                  onChange={(e) =>
                    updateLink("policyLinks", idx, { href: e.target.value })
                  }
                  className="w-1/2 rounded-lg bg-[#040a08] px-2.5 py-1.5 font-mono text-xs text-emerald-300"
                />
                <button
                  type="button"
                  onClick={() => moveLink("policyLinks", idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-white/10 p-1 text-slate-300 disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveLink("policyLinks", idx, 1)}
                  disabled={idx === footer.policyLinks.length - 1}
                  className="rounded-lg border border-white/10 p-1 text-slate-300 disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeLink("policyLinks", idx)}
                  className="rounded-lg border border-white/10 p-1 text-rose-300"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
