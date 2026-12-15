"use client";

import React, { useState } from "react";
import {
    Heart,
    QrCode,
    CheckCircle2,
    Copy,
    Check,
    ShieldCheck,
    Sparkles,
    Landmark,
    ArrowRight,
} from "lucide-react";

const PRESET_AMOUNTS = [10, 25, 50, 100];

const DONATION_FUNDS = [
    { id: "general", label: "General Mosque Fund (Sadaqah)" },
    { id: "zakat", label: "Zakat Al-Mal (100% Distribution)" },
    { id: "madrasah", label: "Madrasah & Youth Education" },
    { id: "expansion", label: "Mosque Maintenance & Expansion" },
];

export default function MosqueDonationSection({
    charityNumber = "1184920",
    accountName = "AL-NOOR GRAND MOSQUE TRUST",
    sortCode = "20-45-67",
    accountNumber = "83920145",
    donationUrl = "https://yourmosque.co.uk/donate",
    qrImageUrl = "https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=https://yourmosque.co.uk/donate",
    onDonateSubmit,
}) {
    const [frequency, setFrequency] = useState("one-off");
    const [selectedFund, setSelectedFund] = useState("general");
    const [amount, setAmount] = useState(25);
    const [customAmount, setCustomAmount] = useState("");
    const [giftAid, setGiftAid] = useState(true);
    const [copiedField, setCopiedField] = useState("");

    const activeAmount = customAmount ? Number(customAmount) || 0 : amount;
    const giftAidTotal = giftAid ? (activeAmount * 1.25).toFixed(2) : activeAmount.toFixed(2);

    const handleCopy = (label, value) => {
        navigator.clipboard.writeText(value);
        setCopiedField(label);
        setTimeout(() => setCopiedField(""), 2000);
    };

    const handleProceed = (e) => {
        e.preventDefault();
        if (onDonateSubmit) {
            onDonateSubmit({
                frequency,
                fund: selectedFund,
                amount: activeAmount,
                giftAid,
            });
        } else {
            window.location.href = `${donationUrl}?amount=${activeAmount}&fund=${selectedFund}&freq=${frequency}&giftaid=${giftAid ? 1 : 0}`;
        }
    };

    return (
        <section
            id="donate"
            className="relative w-full bg-[#050b09] py-14 sm:py-20 2xl:py-24 text-white border-t border-white/10"
        >
            {/* Ambient Gold & Emerald Lighting */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 75% 35%, rgba(217, 167, 74, 0.12) 0%, transparent 55%), radial-gradient(circle at 20% 70%, rgba(16, 185, 129, 0.08) 0%, transparent 50%)",
                }}
            />

            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4">
                {/* Section Header */}
                <div className="mb-10 2xl:mb-14 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                    <div className="max-w-3xl 2xl:max-w-4xl">
                        <p className="text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-[0.22em] text-amber-400">
                            Sadaqah Jariyah &amp; Zakat
                        </p>
                        <h2 className="mt-1.5 text-2xl sm:text-4xl 2xl:text-5xl font-extrabold tracking-tight text-white">
                            Support Your Local House of Allah
                        </h2>
                        <p className="mt-3 text-sm sm:text-base 2xl:text-xl leading-relaxed text-slate-300">
                            Your generosity keeps our daily prayers, children&apos;s Madrasah,
                            food bank, and funeral services running for the community.
                        </p>
                    </div>

                    <div className="inline-flex items-center gap-2 self-start lg:self-auto rounded-full border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 2xl:px-5 2xl:py-2.5 text-xs sm:text-sm 2xl:text-base font-semibold text-emerald-200">
                        <ShieldCheck className="h-4 w-4 2xl:h-5 2xl:w-5 text-emerald-400" />
                        <span>UK Registered Charity No. {charityNumber}</span>
                    </div>
                </div>

                {/* Main 12-Column Grid: 7 Cols Interactive Donation + 5 Cols Large-Screen QR & UK Bank */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 2xl:gap-8">
                    {/* Left Card: Interactive GBP Donation Form (For Web & Mobile Visitors) */}
                    <form
                        onSubmit={handleProceed}
                        className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-[#081511]/95 p-6 sm:p-8 2xl:p-12 shadow-2xl backdrop-blur-xl"
                    >
                        <div>
                            {/* Frequency Toggle: One-Off vs Monthly */}
                            <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-black/40 p-1.5">
                                <button
                                    type="button"
                                    onClick={() => setFrequency("one-off")}
                                    className={`rounded-xl py-2.5 2xl:py-3.5 text-xs sm:text-sm 2xl:text-lg font-bold transition ${frequency === "one-off"
                                            ? "bg-amber-400 text-slate-950 shadow-md"
                                            : "text-slate-300 hover:text-white"
                                        }`}
                                >
                                    Single Donation
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFrequency("monthly")}
                                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 2xl:py-3.5 text-xs sm:text-sm 2xl:text-lg font-bold transition ${frequency === "monthly"
                                            ? "bg-amber-400 text-slate-950 shadow-md"
                                            : "text-slate-300 hover:text-white"
                                        }`}
                                >
                                    <Sparkles className="h-4 w-4" />
                                    <span>Monthly Sadaqah</span>
                                </button>
                            </div>

                            {/* Select Fund Category */}
                            <div className="mt-6">
                                <label className="block text-xs sm:text-sm 2xl:text-base font-semibold uppercase tracking-wider text-slate-300">
                                    Choose Cause / Fund
                                </label>
                                <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                    {DONATION_FUNDS.map((fund) => (
                                        <button
                                            key={fund.id}
                                            type="button"
                                            onClick={() => setSelectedFund(fund.id)}
                                            className={`flex items-center justify-between rounded-xl border px-4 py-3 2xl:px-5 2xl:py-4 text-left text-xs sm:text-sm 2xl:text-base font-semibold transition ${selectedFund === fund.id
                                                    ? "border-amber-400/70 bg-amber-400/15 text-amber-200"
                                                    : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25"
                                                }`}
                                        >
                                            <span>{fund.label}</span>
                                            {selectedFund === fund.id && (
                                                <CheckCircle2 className="h-4 w-4 2xl:h-5 2xl:w-5 shrink-0 text-amber-400" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Amount Selection (£ GBP) */}
                            <div className="mt-6">
                                <label className="block text-xs sm:text-sm 2xl:text-base font-semibold uppercase tracking-wider text-slate-300">
                                    Select Amount (GBP £)
                                </label>

                                <div className="mt-2.5 grid grid-cols-4 gap-2.5 sm:gap-3">
                                    {PRESET_AMOUNTS.map((preset) => {
                                        const isSelected = !customAmount && amount === preset;
                                        return (
                                            <button
                                                key={preset}
                                                type="button"
                                                onClick={() => {
                                                    setAmount(preset);
                                                    setCustomAmount("");
                                                }}
                                                className={`rounded-2xl border py-3 sm:py-3.5 2xl:py-5 font-mono text-lg sm:text-xl 2xl:text-3xl font-extrabold transition ${isSelected
                                                        ? "border-amber-400 bg-amber-400/20 text-amber-300 shadow-[0_0_25px_rgba(251,191,36,0.18)]"
                                                        : "border-white/12 bg-white/[0.04] text-white hover:border-white/30"
                                                    }`}
                                            >
                                                £{preset}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Custom Amount Input */}
                                <div className="relative mt-3">
                                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-lg 2xl:text-2xl font-bold text-amber-400">
                                        £
                                    </span>
                                    <input
                                        type="number"
                                        min="1"
                                        step="any"
                                        value={customAmount}
                                        onChange={(e) => setCustomAmount(e.target.value)}
                                        placeholder="Enter custom amount in GBP"
                                        className="w-full rounded-2xl border border-white/15 bg-black/40 py-3 pl-10 pr-4 2xl:py-4 2xl:pl-12 text-sm sm:text-base 2xl:text-xl font-semibold text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                                    />
                                </div>
                            </div>

                            {/* UK HMRC Gift Aid Boost Box */}
                            <label className="mt-5 flex cursor-pointer items-start gap-3.5 rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-4 2xl:p-5 transition hover:bg-emerald-500/15">
                                <input
                                    type="checkbox"
                                    checked={giftAid}
                                    onChange={(e) => setGiftAid(e.target.checked)}
                                    className="mt-1 h-4 w-4 2xl:h-5 2xl:w-5 rounded border-emerald-400 text-emerald-500 focus:ring-emerald-400"
                                />
                                <div className="text-xs sm:text-sm 2xl:text-base">
                                    <p className="font-bold text-emerald-200">
                                        Boost your donation by 25% with UK Gift Aid (+£
                                        {(activeAmount * 0.25).toFixed(2)})
                                    </p>
                                    <p className="mt-0.5 text-slate-300">
                                        I am a UK taxpayer and would like the mosque to reclaim 25p
                                        of tax on every £1 I donate at no extra cost to me.
                                    </p>
                                </div>
                            </label>
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={activeAmount <= 0}
                            className="mt-6 flex w-full items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-amber-500 px-6 py-4 2xl:py-5 text-base sm:text-lg 2xl:text-2xl font-extrabold text-slate-950 shadow-lg transition hover:from-amber-300 hover:to-amber-400 disabled:opacity-50"
                        >
                            <Heart className="h-5 w-5 2xl:h-6 2xl:w-6 fill-slate-950" />
                            <span>
                                Donate £{activeAmount.toFixed(2)}{" "}
                                {giftAid && activeAmount > 0 ? `(£${giftAidTotal} with Gift Aid)` : ""}
                            </span>
                            <ArrowRight className="h-5 w-5 2xl:h-6 2xl:w-6" />
                        </button>
                    </form>

                    {/* Right Card: Large-Screen Scan-to-Donate QR + UK Bank Transfer Details */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                        {/* Scan to Donate Card (Specially Designed for 36"+ Mosque TV Screens) */}
                        <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6 rounded-3xl border border-amber-400/30 bg-gradient-to-b from-amber-400/[0.14] via-[#091813] to-[#060e0b] p-6 sm:p-7 2xl:p-9 shadow-2xl">
                            <div className="shrink-0 rounded-2xl bg-white p-3.5 2xl:p-4 shadow-xl">
                                <img
                                    src={qrImageUrl}
                                    alt="Scan QR Code to Donate to the Mosque"
                                    className="h-36 w-36 sm:h-40 sm:w-40 2xl:h-48 2xl:w-48 object-contain"
                                />
                            </div>

                            <div className="text-center sm:text-left lg:text-center xl:text-left">
                                <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/30 bg-amber-400/15 px-3 py-1 text-xs 2xl:text-sm font-bold uppercase tracking-wider text-amber-300">
                                    <QrCode className="h-3.5 w-3.5 2xl:h-4 2xl:w-4" />
                                    <span>Scan on Your Phone</span>
                                </div>

                                <h3 className="mt-3 text-xl sm:text-2xl 2xl:text-3xl font-extrabold text-white">
                                    Instant Tap &amp; Give
                                </h3>

                                <p className="mt-2 text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-300">
                                    Point your smartphone camera at the QR code on the mosque
                                    screen to donate securely via Apple Pay, Google Pay, or UK
                                    Debit Card.
                                </p>
                            </div>
                        </div>

                        {/* UK Direct Bank Transfer Details Card */}
                        <div className="rounded-3xl border border-white/15 bg-[#081511]/90 p-6 sm:p-7 2xl:p-9 shadow-xl">
                            <div className="flex items-center gap-2.5">
                                <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                                    <Landmark className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                </span>
                                <div>
                                    <h3 className="text-base sm:text-lg 2xl:text-2xl font-extrabold text-white">
                                        Direct UK Bank Transfer
                                    </h3>
                                    <p className="text-xs 2xl:text-sm text-slate-400">
                                        Zero transaction fees • Standing Order Ready
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 space-y-3 text-xs sm:text-sm 2xl:text-base">
                                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-4 py-2.5 2xl:py-3">
                                    <span className="text-slate-400">Account Name</span>
                                    <span className="font-bold text-white">{accountName}</span>
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-4 py-2.5 2xl:py-3">
                                    <span className="text-slate-400">Sort Code</span>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy("sort", sortCode)}
                                        className="inline-flex items-center gap-2 font-mono text-base 2xl:text-xl font-extrabold text-amber-300 hover:text-amber-200"
                                    >
                                        <span>{sortCode}</span>
                                        {copiedField === "sort" ? (
                                            <Check className="h-4 w-4 text-emerald-400" />
                                        ) : (
                                            <Copy className="h-4 w-4 text-slate-400" />
                                        )}
                                    </button>
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/35 px-4 py-2.5 2xl:py-3">
                                    <span className="text-slate-400">Account Number</span>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy("acc", accountNumber)}
                                        className="inline-flex items-center gap-2 font-mono text-base 2xl:text-xl font-extrabold text-amber-300 hover:text-amber-200"
                                    >
                                        <span>{accountNumber}</span>
                                        {copiedField === "acc" ? (
                                            <Check className="h-4 w-4 text-emerald-400" />
                                        ) : (
                                            <Copy className="h-4 w-4 text-slate-400" />
                                        )}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}