"use client";

import React, { useState } from "react";
import {
  Layers,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
} from "lucide-react";
import { SERVICE_ICON_OPTIONS, resolveIcon } from "@/lib/iconMap";

export default function ServicesEditor({ config, onChangeConfig, showToast }) {
  const servicesConfig = config.servicesConfig || {
    autoSlideSeconds: 5,
    items: [],
  };
  const items = servicesConfig.items || [];

  const [draft, setDraft] = useState({
    iconKey: "BookOpen",
    shortName: "",
    tag: "Mosque Service",
    title: "",
    description: "",
    schedule: "",
    actionText: "Enquire Now",
    href: "#visit-us",
    active: true,
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (!draft.title.trim()) {
      showToast("error", "Please enter a service title before adding.");
      return;
    }
    const newItem = {
      id: `srv-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      iconKey: draft.iconKey,
      shortName: draft.shortName.trim() || draft.title.trim().slice(0, 18),
      tag: draft.tag.trim() || "Mosque Service",
      title: draft.title.trim(),
      description: draft.description.trim(),
      schedule: draft.schedule.trim(),
      actionText: draft.actionText.trim() || "Learn More",
      href: draft.href.trim() || "#visit-us",
      active: draft.active,
    };

    onChangeConfig((prev) => ({
      ...prev,
      servicesConfig: {
        ...prev.servicesConfig,
        items: [...(prev.servicesConfig.items || []), newItem],
      },
    }));

    setDraft({
      iconKey: "BookOpen",
      shortName: "",
      tag: "Mosque Service",
      title: "",
      description: "",
      schedule: "",
      actionText: "Enquire Now",
      href: "#visit-us",
      active: true,
    });
    showToast("success", 'Service added. Click "Save & Publish" to publish.');
  };

  const updateItem = (id, patch) => {
    onChangeConfig((prev) => ({
      ...prev,
      servicesConfig: {
        ...prev.servicesConfig,
        items: prev.servicesConfig.items.map((item) =>
          item.id === id ? { ...item, ...patch } : item
        ),
      },
    }));
  };

  const deleteItem = (id) => {
    onChangeConfig((prev) => ({
      ...prev,
      servicesConfig: {
        ...prev.servicesConfig,
        items: prev.servicesConfig.items.filter((item) => item.id !== id),
      },
    }));
  };

  const moveItem = (idx, dir) => {
    onChangeConfig((prev) => {
      const list = [...prev.servicesConfig.items];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return {
        ...prev,
        servicesConfig: { ...prev.servicesConfig, items: list },
      };
    });
  };

  return (
    <div className="space-y-6">
      <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <Layers className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Mosque Services &amp; Pastoral Care
              </h2>
              <p className="text-xs text-slate-400">
                Manage orbiting services (Madrasah, Nikah, Janazah, Food Bank,
                Hall Booking, etc.)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/35 px-3 py-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Auto-Slide (sec):
            </label>
            <input
              type="number"
              min={3}
              max={60}
              value={servicesConfig.autoSlideSeconds}
              onChange={(e) =>
                onChangeConfig((prev) => ({
                  ...prev,
                  servicesConfig: {
                    ...prev.servicesConfig,
                    autoSlideSeconds: Number(e.target.value) || 5,
                  },
                }))
              }
              className="w-16 rounded-lg border border-white/15 bg-[#040a08] px-2 py-1 text-center font-mono text-xs font-bold text-amber-300 focus:border-amber-400 focus:outline-none"
            />
          </div>
        </div>

        {/* Add Service Form */}
        <form
          onSubmit={handleAdd}
          className="mt-4 space-y-3 rounded-2xl border border-white/10 bg-black/35 p-4"
        >
          <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
            Add New Mosque Service
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <select
              value={draft.iconKey}
              onChange={(e) =>
                setDraft((p) => ({ ...p, iconKey: e.target.value }))
              }
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            >
              {SERVICE_ICON_OPTIONS.map((opt) => (
                <option key={opt.key} value={opt.key}>
                  {opt.label}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={draft.shortName}
              onChange={(e) =>
                setDraft((p) => ({ ...p, shortName: e.target.value }))
              }
              placeholder="Orbit Label (e.g. Food Bank)"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            />
            <input
              type="text"
              value={draft.tag}
              onChange={(e) => setDraft((p) => ({ ...p, tag: e.target.value }))}
              placeholder="Badge (e.g. Weekly Welfare)"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            />
            <input
              type="text"
              value={draft.schedule}
              onChange={(e) =>
                setDraft((p) => ({ ...p, schedule: e.target.value }))
              }
              placeholder="Schedule (e.g. Wed 10am–1pm)"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <input
              type="text"
              value={draft.title}
              onChange={(e) =>
                setDraft((p) => ({ ...p, title: e.target.value }))
              }
              placeholder="Full Service Title"
              className="sm:col-span-1 rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            <input
              type="text"
              value={draft.actionText}
              onChange={(e) =>
                setDraft((p) => ({ ...p, actionText: e.target.value }))
              }
              placeholder="CTA Button Label"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            <input
              type="text"
              value={draft.href}
              onChange={(e) =>
                setDraft((p) => ({ ...p, href: e.target.value }))
              }
              placeholder="Link (#visit-us, tel:..., https://...)"
              className="rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
          </div>

          <textarea
            rows={2}
            value={draft.description}
            onChange={(e) =>
              setDraft((p) => ({ ...p, description: e.target.value }))
            }
            placeholder="Service description..."
            className="w-full rounded-xl border border-white/15 bg-[#040a08] px-3 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
          />

          <button
            type="submit"
            className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
          >
            <Plus className="h-4 w-4" />
            <span>Add Service</span>
          </button>
        </form>

        {/* Editable Services Grid */}
        <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {items.map((item, idx) => {
            const IconComp = resolveIcon(item.iconKey);
            return (
              <div
                key={item.id}
                className={`space-y-3 rounded-2xl border p-4 ${
                  item.active !== false
                    ? "border-white/12 bg-white/[0.03]"
                    : "border-white/10 bg-black/40 opacity-60"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-amber-400/35 bg-amber-400/15 text-amber-300">
                      <IconComp className="h-4 w-4" />
                    </span>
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

                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveItem(idx, -1)}
                      disabled={idx === 0}
                      className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-amber-400/50 disabled:opacity-30"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveItem(idx, 1)}
                      disabled={idx === items.length - 1}
                      className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-amber-400/50 disabled:opacity-30"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteItem(item.id)}
                      className="rounded-lg border border-white/10 p-1.5 text-rose-300 hover:border-rose-400/50"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <select
                    value={item.iconKey || "BookOpen"}
                    onChange={(e) =>
                      updateItem(item.id, { iconKey: e.target.value })
                    }
                    className="rounded-xl border border-white/10 bg-[#040a08] px-2.5 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                  >
                    {SERVICE_ICON_OPTIONS.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    value={item.shortName}
                    onChange={(e) =>
                      updateItem(item.id, { shortName: e.target.value })
                    }
                    placeholder="Orbit short name"
                    className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs font-bold text-amber-300 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={item.tag}
                    onChange={(e) =>
                      updateItem(item.id, { tag: e.target.value })
                    }
                    placeholder="Badge tag"
                    className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs text-emerald-300 focus:border-amber-400 focus:outline-none"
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
                  value={item.description}
                  onChange={(e) =>
                    updateItem(item.id, { description: e.target.value })
                  }
                  className="w-full rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                />

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  <input
                    type="text"
                    value={item.schedule}
                    onChange={(e) =>
                      updateItem(item.id, { schedule: e.target.value })
                    }
                    placeholder="Schedule"
                    className="sm:col-span-1 rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={item.actionText}
                    onChange={(e) =>
                      updateItem(item.id, { actionText: e.target.value })
                    }
                    placeholder="Button text"
                    className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={item.href}
                    onChange={(e) =>
                      updateItem(item.id, { href: e.target.value })
                    }
                    placeholder="Action link"
                    className="rounded-xl border border-white/10 bg-[#040a08] px-3 py-2 text-xs font-mono text-slate-300 focus:border-amber-400 focus:outline-none"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
