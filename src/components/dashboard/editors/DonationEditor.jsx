"use client";

import React, { useState } from "react";
import {
  Heart,
  Landmark,
  QrCode,
  Plus,
  Trash2,
  ArrowUp,
  ArrowDown,
  Wand2,
} from "lucide-react";

export default function DonationEditor({ config, onChangeConfig, showToast }) {
  const donation = config.donation;
  const [newPreset, setNewPreset] = useState("");
  const [newTicker, setNewTicker] = useState("");
  const [fundDraft, setFundDraft] = useState({ label: "", sub: "" });

  const updateDonation = (patch) => {
    onChangeConfig((prev) => ({
      ...prev,
      donation: {
        ...prev.donation,
        ...patch,
      },
    }));
  };

  const updateBank = (field, value) => {
    onChangeConfig((prev) => ({
      ...prev,
      donation: {
        ...prev.donation,
        bank: {
          ...prev.donation.bank,
          [field]: value,
        },
      },
    }));
  };

  const addPreset = (e) => {
    e.preventDefault();
    const num = Number(newPreset);
    if (!Number.isFinite(num) || num < 1) {
      showToast("error", "Enter a valid GBP amount (e.g. 50).");
      return;
    }
    const next = [...new Set([...(donation.presetAmounts || []), num])].sort(
      (a, b) => a - b
    );
    updateDonation({ presetAmounts: next });
    setNewPreset("");
  };

  const removePreset = (val) => {
    if ((donation.presetAmounts || []).length <= 1) return;
    updateDonation({
      presetAmounts: donation.presetAmounts.filter((n) => n !== val),
    });
  };

  const addFund = (e) => {
    e.preventDefault();
    if (!fundDraft.label.trim()) {
      showToast("error", "Enter a fund name before adding.");
      return;
    }
    const item = {
      id: `fund-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      label: fundDraft.label.trim(),
      sub: fundDraft.sub.trim() || "Mosque Appeal",
    };
    updateDonation({
      donationFunds: [...(donation.donationFunds || []), item],
    });
    setFundDraft({ label: "", sub: "" });
  };

  const updateFund = (id, patch) => {
    updateDonation({
      donationFunds: donation.donationFunds.map((f) =>
        f.id === id ? { ...f, ...patch } : f
      ),
    });
  };

  const deleteFund = (id) => {
    if ((donation.donationFunds || []).length <= 1) return;
    updateDonation({
      donationFunds: donation.donationFunds.filter((f) => f.id !== id),
    });
  };

  const addTicker = (e) => {
    e.preventDefault();
    const msg = newTicker.trim();
    if (!msg) return;
    updateDonation({
      tickerMessages: [...(donation.tickerMessages || []), msg],
    });
    setNewTicker("");
  };

  const updateTicker = (idx, value) => {
    updateDonation({
      tickerMessages: donation.tickerMessages.map((m, i) =>
        i === idx ? value : m
      ),
    });
  };

  const moveTicker = (idx, dir) => {
    const list = [...(donation.tickerMessages || [])];
    const target = idx + dir;
    if (target < 0 || target >= list.length) return;
    [list[idx], list[target]] = [list[target], list[idx]];
    updateDonation({ tickerMessages: list });
  };

  const removeTicker = (idx) => {
    if ((donation.tickerMessages || []).length <= 1) return;
    updateDonation({
      tickerMessages: donation.tickerMessages.filter((_, i) => i !== idx),
    });
  };

  const generateQrFromDonationUrl = () => {
    const url = (donation.donationUrl || "").trim();
    if (!url) {
      showToast("error", "Enter a Donation URL first.");
      return;
    }
    updateDonation({
      qrImageUrl: `https://api.qrserver.com/v1/create-qr-code/?size=360x360&data=${encodeURIComponent(
        url
      )}`,
    });
    showToast("success", "Updated QR Code URL from Donation URL.");
  };

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
      {/* LEFT 7 COLS: Preset Amounts, Funds & Ticker */}
      <div className="space-y-6 xl:col-span-7">
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <Heart className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Preset GBP Amounts &amp; Donation Funds
              </h2>
              <p className="text-xs text-slate-400">
                Customize quick-select GBP buttons and causes (General, Zakat,
                Madrasah, Expansion)
              </p>
            </div>
          </div>

          {/* Preset Amounts */}
          <div className="mt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Preset GBP Amounts (£)
            </p>
            <div className="mt-2.5 flex flex-wrap items-center gap-2">
              {(donation.presetAmounts || []).map((amt) => (
                <span
                  key={amt}
                  className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-3.5 py-1.5 font-mono text-sm font-black text-amber-300"
                >
                  £{amt}
                  <button
                    type="button"
                    onClick={() => removePreset(amt)}
                    disabled={donation.presetAmounts.length <= 1}
                    className="text-amber-200/70 hover:text-rose-300 disabled:opacity-30"
                    title="Remove preset"
                  >
                    ✕
                  </button>
                </span>
              ))}
            </div>

            <form onSubmit={addPreset} className="mt-3 flex max-w-xs gap-2">
              <input
                type="number"
                min={1}
                step="any"
                value={newPreset}
                onChange={(e) => setNewPreset(e.target.value)}
                placeholder="Add £ amount (e.g. 250)"
                className="flex-1 rounded-xl border border-white/15 bg-black/40 px-3 py-2 font-mono text-sm text-white focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
              >
                <Plus className="h-4 w-4" /> Add
              </button>
            </form>
          </div>

          {/* Donation Funds */}
          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Donation Causes / Funds
            </p>

            <form
              onSubmit={addFund}
              className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-5"
            >
              <input
                type="text"
                value={fundDraft.label}
                onChange={(e) =>
                  setFundDraft((p) => ({ ...p, label: e.target.value }))
                }
                placeholder="Fund Label (e.g. Ramadan Iftar)"
                className="sm:col-span-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
              />
              <input
                type="text"
                value={fundDraft.sub}
                onChange={(e) =>
                  setFundDraft((p) => ({ ...p, sub: e.target.value }))
                }
                placeholder="Subtitle (e.g. Feed Fasting Families)"
                className="sm:col-span-2 rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-xs text-white focus:border-amber-400 focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-1 rounded-xl bg-emerald-400 px-3 py-2 text-xs font-extrabold text-slate-950 hover:bg-emerald-300"
              >
                <Plus className="h-4 w-4" /> Add Fund
              </button>
            </form>

            <div className="mt-3 space-y-2.5">
              {(donation.donationFunds || []).map((fund) => (
                <div
                  key={fund.id}
                  className="grid grid-cols-1 items-center gap-2 rounded-xl border border-white/10 bg-black/30 p-3 sm:grid-cols-12"
                >
                  <input
                    type="text"
                    value={fund.label}
                    onChange={(e) =>
                      updateFund(fund.id, { label: e.target.value })
                    }
                    className="sm:col-span-5 rounded-lg border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs font-bold text-amber-300 focus:border-amber-400 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={fund.sub}
                    onChange={(e) =>
                      updateFund(fund.id, { sub: e.target.value })
                    }
                    className="sm:col-span-6 rounded-lg border border-white/10 bg-[#040a08] px-3 py-1.5 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
                  />
                  <div className="sm:col-span-1 flex justify-end">
                    <button
                      type="button"
                      onClick={() => deleteFund(fund.id)}
                      disabled={donation.donationFunds.length <= 1}
                      className="rounded-lg border border-white/10 p-1.5 text-rose-300 hover:border-rose-400/50 disabled:opacity-30"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Sadaqah Ticker Ribbon */}
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <h2 className="text-lg font-extrabold text-white">
            Sadaqah Trust &amp; Impact Ticker Ribbon
          </h2>
          <p className="text-xs text-slate-400">
            Scrolling messages shown above the Donation console
          </p>

          <form onSubmit={addTicker} className="mt-4 flex gap-2">
            <input
              type="text"
              value={newTicker}
              onChange={(e) => setNewTicker(e.target.value)}
              placeholder="Add ticker message..."
              className="flex-1 rounded-xl border border-white/15 bg-black/40 px-3.5 py-2 text-sm text-white focus:border-amber-400 focus:outline-none"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-extrabold text-slate-950 hover:bg-amber-300"
            >
              <Plus className="h-4 w-4" /> Add
            </button>
          </form>

          <div className="mt-3 space-y-2">
            {(donation.tickerMessages || []).map((msg, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2 rounded-xl border border-white/10 bg-black/30 p-2"
              >
                <input
                  type="text"
                  value={msg}
                  onChange={(e) => updateTicker(idx, e.target.value)}
                  className="flex-1 rounded-lg bg-transparent px-2 py-1 text-xs text-white focus:bg-black/40 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => moveTicker(idx, -1)}
                  disabled={idx === 0}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-300 disabled:opacity-30"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => moveTicker(idx, 1)}
                  disabled={idx === donation.tickerMessages.length - 1}
                  className="rounded-lg border border-white/10 p-1.5 text-slate-300 disabled:opacity-30"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => removeTicker(idx)}
                  disabled={donation.tickerMessages.length <= 1}
                  className="rounded-lg border border-white/10 p-1.5 text-rose-300 disabled:opacity-30"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* RIGHT 5 COLS: UK Bank Details + QR Portal */}
      <div className="space-y-6 xl:col-span-5">
        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
              <Landmark className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                UK Direct Bank Transfer Details
              </h2>
              <p className="text-xs text-slate-400">
                Displayed on Homepage Bank Card &amp; /tv QR Donation Slide
              </p>
            </div>
          </div>

          <div className="mt-5 space-y-3.5">
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Account Name
              </label>
              <input
                type="text"
                value={donation.bank?.accountName || ""}
                onChange={(e) => updateBank("accountName", e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm font-bold text-white focus:border-emerald-400 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Sort Code
                </label>
                <input
                  type="text"
                  value={donation.bank?.sortCode || ""}
                  onChange={(e) => updateBank("sortCode", e.target.value)}
                  placeholder="20-45-67"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 font-mono text-sm font-bold text-amber-300 focus:border-emerald-400 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  Account Number
                </label>
                <input
                  type="text"
                  value={donation.bank?.accountNumber || ""}
                  onChange={(e) => updateBank("accountNumber", e.target.value)}
                  placeholder="83920145"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 font-mono text-sm font-bold text-amber-300 focus:border-emerald-400 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="rounded-3xl border border-white/15 bg-[#081511]/90 p-5 sm:p-6 shadow-xl">
          <div className="flex items-center gap-3 border-b border-white/10 pb-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
              <QrCode className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-lg font-extrabold text-white">
                Online Checkout &amp; Large-Screen QR
              </h2>
              <p className="text-xs text-slate-400">
                Used by Donate CTA button &amp; TV QR scanner portal
              </p>
            </div>
          </div>

          <div className="mt-4 space-y-3.5">
            <div>
              <label className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-slate-300">
                Donation Checkout URL
              </label>
              <input
                type="url"
                value={donation.donationUrl || ""}
                onChange={(e) =>
                  updateDonation({ donationUrl: e.target.value })
                }
                placeholder="https://yourmosque.co.uk/donate"
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-sm text-white focus:border-amber-400 focus:outline-none"
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between gap-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                  QR Code Image URL
                </label>
                <button
                  type="button"
                  onClick={generateQrFromDonationUrl}
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-300 hover:text-amber-200"
                >
                  <Wand2 className="h-3.5 w-3.5" />
                  <span>Auto-generate from URL</span>
                </button>
              </div>
              <input
                type="url"
                value={donation.qrImageUrl || ""}
                onChange={(e) => updateDonation({ qrImageUrl: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs text-slate-200 focus:border-amber-400 focus:outline-none"
              />
            </div>

            {donation.qrImageUrl && (
              <div className="flex items-center justify-center rounded-2xl border border-white/10 bg-black/35 p-4">
                <div className="rounded-2xl bg-white p-3">
                  <img
                    src={donation.qrImageUrl}
                    alt="Donation QR preview"
                    className="h-32 w-32 object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
