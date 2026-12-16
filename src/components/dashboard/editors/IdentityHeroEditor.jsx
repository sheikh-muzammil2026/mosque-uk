"use client";

import React, { useState } from "react";
import {
  Compass,
  Image as ImageIcon,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Phone,
  MapPin,
} from "lucide-react";

export default function IdentityHeroEditor({ config, onChangeConfig }) {
  const identity = config.identity;
  const [newTagline, setNewTagline] = useState("");

  const updateField = (field, value) => {
    onChangeConfig((prev) => ({
      ...prev,
      identity: {
        ...prev.identity,
        [field]: value,
      },
    }));
  };

  const updateTagline = (idx, value) => {
    onChangeConfig((prev) => ({
      ...prev,
      identity: {
        ...prev.identity,
        taglines: prev.identity.taglines.map((t, i) => (i === idx ? value : t)),
      },
    }));
  };

  const addTagline = (e) => {
    e.preventDefault();
    const trimmed = newTagline.trim();
    if (!trimmed) return;
    onChangeConfig((prev) => ({
      ...prev,
      identity: {
        ...prev.identity,
        taglines: [...(prev.identity.taglines || []), trimmed],
      },
    }));
    setNewTagline("");
  };

  const removeTagline = (idx) => {
    onChangeConfig((prev) => ({
      ...prev,
      identity: {
        ...prev.identity,
        taglines: prev.identity.taglines.filter((_, i) => i !== idx),
      },
    }));
  };

  const moveTagline = (idx, dir) => {
    onChangeConfig((prev) => {
      const list = [...prev.identity.taglines];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return {
        ...prev,
        identity: { ...prev.identity, taglines: list },
      };
    });
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      {/* LEFT 7 COLS: Core Mosque Identity & Contact Info */}
      <div className="space-y-6 xl:col-span-7">
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <Compass className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Mosque Identity &amp; UK Registration
              </h2>
              <p className="text-xs text-slate-400">
                Synced across Hero top bar, /tv screen, SEO metadata, and Footer
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Full Mosque Name
              </label>
              <input
                type="text"
                value={identity.mosqueName}
                onChange={(e) => updateField("mosqueName", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Short Name
              </label>
              <input
                type="text"
                value={identity.shortName}
                onChange={(e) => updateField("shortName", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                UK Charity Commission No.
              </label>
              <input
                type="text"
                value={identity.charityNumber}
                onChange={(e) => updateField("charityNumber", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 font-mono text-sm text-amber-300 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Hero Location Subtitle
              </label>
              <input
                type="text"
                value={identity.locationText}
                onChange={(e) => updateField("locationText", e.target.value)}
                placeholder="Whitechapel, London • United Kingdom"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
              <MapPin className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                UK Address &amp; Contact Helplines
              </h2>
              <p className="text-xs text-slate-400">
                Displayed in Services emergency pill, FAQ call CTA, /tv, and
                Footer
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Street Address
              </label>
              <input
                type="text"
                value={identity.streetAddress}
                onChange={(e) => updateField("streetAddress", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                City
              </label>
              <input
                type="text"
                value={identity.city}
                onChange={(e) => updateField("city", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                UK Postcode
              </label>
              <input
                type="text"
                value={identity.postcode}
                onChange={(e) => updateField("postcode", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 font-mono text-sm text-amber-300 focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                <Phone className="h-3.5 w-3.5 text-emerald-400" />
                <span>Office Phone</span>
              </label>
              <input
                type="text"
                value={identity.phone}
                onChange={(e) => updateField("phone", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 font-mono text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-300">
                <Phone className="h-3.5 w-3.5 text-rose-400" />
                <span>24/7 Janazah Helpline</span>
              </label>
              <input
                type="text"
                value={identity.janazahPhone}
                onChange={(e) => updateField("janazahPhone", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 font-mono text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Official Email
              </label>
              <input
                type="email"
                value={identity.email}
                onChange={(e) => updateField("email", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                IANA Timezone
              </label>
              <input
                type="text"
                value={identity.timezone}
                onChange={(e) => updateField("timezone", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 font-mono text-sm text-slate-200 focus:border-amber-400 focus:outline-none"
              />
            </div>
          </div>
        </section>
      </div>

      {/* RIGHT 5 COLS: Hero Background Image + Typewriter Taglines */}
      <div className="space-y-6 xl:col-span-5">
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <ImageIcon className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Hero &amp; TV Background Image
              </h2>
              <p className="text-xs text-slate-400">
                High-resolution mosque exterior/interior HTTPS URL
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3">
            <input
              type="url"
              value={identity.heroImageUrl}
              onChange={(e) => updateField("heroImageUrl", e.target.value)}
              placeholder="https://images.unsplash.com/..."
              className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            {identity.heroImageUrl && (
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/50">
                <img
                  src={identity.heroImageUrl}
                  alt="Hero background preview"
                  className="h-44 w-full object-cover"
                />
              </div>
            )}
          </div>
        </section>

        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="border-b border-white/10 pb-4">
            <h2 className="text-lg font-extrabold text-white">
              Hero Typewriter Taglines
            </h2>
            <p className="text-xs text-slate-400">
              Cycles automatically under the mosque name on both Hero and /tv
            </p>
          </div>

          <form onSubmit={addTagline} className="mt-4 flex gap-2">
            <input
              type="text"
              value={newTagline}
              onChange={(e) => setNewTagline(e.target.value)}
              placeholder="Add new tagline..."
              className="flex-1 rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
            >
              <Plus className="h-4 w-4" />
              <span>Add</span>
            </button>
          </form>

          <div className="mt-4 space-y-2.5">
            {(identity.taglines || []).map((tagline, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 p-2"
              >
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => updateTagline(idx, e.target.value)}
                  className="flex-1 rounded-lg bg-transparent px-2 py-1 text-sm text-white focus:bg-black/40 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => moveTagline(idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-amber-400/50 disabled:opacity-30"
                  title="Move up"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveTagline(idx, 1)}
                  disabled={idx === identity.taglines.length - 1}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-300 hover:border-amber-400/50 disabled:opacity-30"
                  title="Move down"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeTagline(idx)}
                  disabled={identity.taglines.length <= 1}
                  className="rounded-lg border border-white/10 p-1.5 text-rose-300 hover:border-rose-400/50 disabled:opacity-30"
                  title="Delete"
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
