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
    Coins,
    Compass,
} from "lucide-react";
import useSectionInView from "@/hooks/useSectionInView";

const PRESET_AMOUNTS = [10, 25, 50, 100];

const DONATION_FUNDS = [
    {
        id: "general",
        label: "General Mosque Fund",
        sub: "Sadaqah & Daily Operations",
    },
    {
        id: "zakat",
        label: "Zakat Al-Mal",
        sub: "100% Eligible Distribution",
    },
    {
        id: "madrasah",
        label: "Madrasah & Youth",
        sub: "Qur'an & Islamic Education",
    },
    {
        id: "expansion",
        label: "Mosque Expansion",
        sub: "Sadaqah Jariyah Project",
    },
];

const DEFAULT_TICKER_MESSAGES = [
    "“Charity does not decrease wealth.” — Sahih Muslim 2588",
    "100% Zakat Distribution Policy",
    "UK HMRC Gift Aid Eligible (+25% at £0 Extra Cost)",
    "Zero Platform Fees on Direct Bank Transfer",
];

export default function MosqueDonationSection({
    charityNumber = "1184920",
    accountName = "AL-NOOR GRAND MOSQUE TRUST",
    sortCode = "20-45-67",
    accountNumber = "83920145",
    donationUrl = "https://yourmosque.co.uk/donate",
    qrImageUrl = "https://api.qrserver.com/v1/create-qr-code/?size=320x320&data=https://yourmosque.co.uk/donate",
    presetAmounts = PRESET_AMOUNTS,
    donationFunds = DONATION_FUNDS,
    tickerMessages = DEFAULT_TICKER_MESSAGES,
    onDonateSubmit,
}) {
    const activePresets =
        Array.isArray(presetAmounts) && presetAmounts.length > 0
            ? presetAmounts
            : PRESET_AMOUNTS;
    const activeFunds =
        Array.isArray(donationFunds) && donationFunds.length > 0
            ? donationFunds
            : DONATION_FUNDS;
    const activeTicker =
        Array.isArray(tickerMessages) && tickerMessages.length > 0
            ? tickerMessages
            : DEFAULT_TICKER_MESSAGES;

    const { ref: sectionRef, isInView } = useSectionInView();
    const [frequency, setFrequency] = useState("one-off");
    const [selectedFund, setSelectedFund] = useState(
        activeFunds[0]?.id || "general"
    );
    const [amount, setAmount] = useState(activePresets[1] ?? activePresets[0] ?? 25);
    const [customAmount, setCustomAmount] = useState("");
    const [giftAid, setGiftAid] = useState(true);
    const [copiedField, setCopiedField] = useState("");
    const [burstKey, setBurstKey] = useState(0);
    const [burstPreset, setBurstPreset] = useState(null);
    const [bankTilt, setBankTilt] = useState({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });

    const activeAmount = customAmount ? Number(customAmount) || 0 : amount;
    const giftAidBonus = giftAid ? activeAmount * 0.25 : 0;
    const totalImpact = activeAmount + giftAidBonus;
    const giftAidTotal = totalImpact.toFixed(2);

    // Liquid wave fill percentage (22% min to 92% max based on amount)
    const fillLevelPct = Math.min(92, Math.max(22, (totalImpact / 125) * 85 + 15));

    const triggerSparkleBurst = (presetVal) => {
        setBurstPreset(presetVal);
        setBurstKey((prev) => prev + 1);
    };

    const handleCopy = (label, value) => {
        navigator.clipboard.writeText(value);
        setCopiedField(label);
        setTimeout(() => setCopiedField(""), 2000);
    };

    const handleBankMouseMove = (e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width;
        const y = (e.clientY - rect.top) / rect.height;
        setBankTilt({
            rotateX: (0.5 - y) * 10,
            rotateY: (x - 0.5) * 12,
            glareX: x * 100,
            glareY: y * 100,
        });
    };

    const handleBankMouseLeave = () => {
        setBankTilt({ rotateX: 0, rotateY: 0, glareX: 50, glareY: 50 });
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
            ref={sectionRef}
            id="donate"
            className={`relative w-full overflow-hidden bg-[#040908] pt-16 sm:pt-24 2xl:pt-28 pb-24 sm:pb-32 2xl:pb-36 text-white border-t border-white/10${!isInView ? " section-paused" : ""}`}
        >
            {/* Ambient Radial Lighting */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 right-1/4 h-[520px] w-[520px] rounded-full bg-amber-400/[0.11] blur-[75px] md:blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 left-1/5 h-[480px] w-[480px] rounded-full bg-emerald-500/[0.09] blur-[75px] md:blur-[140px]"
            />

            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4">
                {/* 6. Live Sadaqah Trust & Impact Ticker Ribbon */}
                <div className="mb-8 overflow-hidden rounded-full border border-amber-400/25 bg-black/50 py-2 px-4 backdrop-blur-md">
                    <div className="flex whitespace-nowrap anim-sadaqah-marquee gap-10 text-xs sm:text-sm font-bold tracking-wider text-amber-200/90">
                        {[...activeTicker, ...activeTicker].map((msg, idx) => (
                            <span
                                key={idx}
                                className={idx % 2 === 1 ? "text-emerald-300" : undefined}
                            >
                                ✦ {msg}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Top Editorial Header */}
                <div className="mb-12 2xl:mb-16 flex flex-col justify-between gap-6 border-b border-white/10 pb-7 lg:flex-row lg:items-end">
                    <div className="max-w-3xl 2xl:max-w-4xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/[0.08] px-4 py-1 text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-[0.24em] text-amber-300">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Sadaqah Jariyah &amp; Zakat</span>
                        </div>
                        <h2 className="mt-2.5 text-3xl sm:text-5xl 2xl:text-6xl font-black tracking-tight text-white">
                            Invest in Your{" "}
                            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300 bg-clip-text text-transparent">
                                House of Allah
                            </span>
                        </h2>
                        <p className="mt-3 text-sm sm:text-base 2xl:text-xl leading-relaxed text-slate-300">
                            Every contribution sustains daily congregational prayers, children&apos;s
                            Qur&apos;an classes, and 24/7 community bereavement care.
                        </p>
                    </div>

                    <div className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-full border border-emerald-400/35 bg-emerald-500/10 px-5 py-2.5 2xl:px-6 2xl:py-3 text-xs sm:text-sm 2xl:text-base font-bold text-emerald-200 backdrop-blur-md">
                        <ShieldCheck className="h-4 w-4 2xl:h-5 2xl:w-5 text-emerald-400" />
                        <span>UK Registered Charity No. #{charityNumber}</span>
                    </div>
                </div>

                {/* ASYMMETRIC GEOMETRIC STAGE: Left Sweeping Leaf Console (7 Cols) | Right 3D Metallic Cards (5 Cols) */}
                <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 2xl:gap-12">
                    {/* LEFT 7 COLS: Sweeping Asymmetric Leaf Donation Console */}
                    <form
                        onSubmit={handleProceed}
                        className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden rounded-tl-[4rem] rounded-br-[4rem] rounded-tr-2xl rounded-bl-2xl border border-amber-400/30 border-l-4 border-l-amber-400 bg-gradient-to-br from-[#0c211a]/95 via-[#071410]/95 to-[#040a08]/98 p-6 sm:p-9 lg:p-10 2xl:p-14 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85)] backdrop-blur-md md:backdrop-blur-2xl"
                    >
                        {/* Subtle Inner Geometric Hairline */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-2.5 rounded-tl-[3.4rem] rounded-br-[3.4rem] rounded-tr-xl rounded-bl-xl border border-white/[0.06]"
                        />

                        <div className="relative z-10 space-y-6">
                            {/* Top Row: Frequency Pill Switcher + 1. LIQUID GOLD WAVE + 2. ODOMETER COUNTER */}
                            <div className="flex flex-wrap items-center justify-between gap-4">
                                <div className="inline-flex rounded-full border border-white/15 bg-black/50 p-1">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFrequency("one-off");
                                            triggerSparkleBurst("freq");
                                        }}
                                        className={`rounded-full px-5 py-2 2xl:px-7 2xl:py-2.5 text-xs sm:text-sm 2xl:text-base font-extrabold tracking-wide transition-all ${frequency === "one-off"
                                                ? "bg-amber-400 text-slate-950 shadow-md"
                                                : "text-slate-300 hover:text-white"
                                            }`}
                                    >
                                        Single Gift
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFrequency("monthly");
                                            triggerSparkleBurst("freq");
                                        }}
                                        className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2 2xl:px-7 2xl:py-2.5 text-xs sm:text-sm 2xl:text-base font-extrabold tracking-wide transition-all ${frequency === "monthly"
                                                ? "bg-amber-400 text-slate-950 shadow-md"
                                                : "text-slate-300 hover:text-white"
                                            }`}
                                    >
                                        <Sparkles className="h-3.5 w-3.5" />
                                        <span>Monthly</span>
                                    </button>
                                </div>

                                {/* 1. Liquid Gold Fill Gauge + 2. Rolling Odometer Number Counter */}
                                <div className="relative overflow-hidden inline-flex items-center gap-2.5 rounded-full border border-amber-400/45 bg-black/60 px-5 py-2 text-xs sm:text-sm 2xl:text-base font-bold text-amber-100 shadow-[0_0_25px_rgba(251,191,36,0.2)]">
                                    {/* Animated Liquid Gold & Emerald Rising Wave */}
                                    <div
                                        aria-hidden="true"
                                        style={{ height: `${fillLevelPct}%` }}
                                        className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-amber-400/35 via-emerald-400/20 to-amber-300/10 transition-all duration-700 ease-out"
                                    >
                                        <div className="anim-liquid-wave absolute -top-2 inset-x-[-50%] h-3 bg-gradient-to-r from-transparent via-amber-300/45 to-transparent rounded-full" />
                                    </div>

                                    <Coins className="relative z-10 h-4 w-4 text-amber-400" />
                                    <span className="relative z-10">Mosque Receives:</span>
                                    <span
                                        key={giftAidTotal}
                                        className="relative z-10 inline-block font-mono text-sm sm:text-base 2xl:text-xl font-black text-amber-300 anim-odometer"
                                    >
                                        £{giftAidTotal}
                                    </span>
                                </div>
                            </div>

                            {/* Fund Selector Pills */}
                            <div>
                                <label className="block text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-wider text-slate-400">
                                    1. Select Cause / Fund
                                </label>
                                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {activeFunds.map((fund) => {
                                        const active = selectedFund === fund.id;
                                        return (
                                            <button
                                                key={fund.id}
                                                type="button"
                                                onClick={() => setSelectedFund(fund.id)}
                                                className={`group flex items-center justify-between rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md border px-4 py-3.5 2xl:px-5 2xl:py-4 text-left transition-all duration-300 ${active
                                                        ? "border-amber-400 bg-gradient-to-r from-amber-400/20 to-emerald-500/10 text-white shadow-[0_0_25px_rgba(251,191,36,0.15)]"
                                                        : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:bg-white/[0.06]"
                                                    }`}
                                            >
                                                <div>
                                                    <p
                                                        className={`text-xs sm:text-sm 2xl:text-lg font-extrabold ${active ? "text-amber-300" : "text-white"
                                                            }`}
                                                    >
                                                        {fund.label}
                                                    </p>
                                                    <p className="text-[11px] 2xl:text-sm text-slate-400">
                                                        {fund.sub}
                                                    </p>
                                                </div>
                                                {active && (
                                                    <CheckCircle2 className="h-5 w-5 shrink-0 text-amber-400" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 5. Amount Selection (£ GBP) with Micro-Sparkle Particle Burst */}
                            <div>
                                <label className="block text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-wider text-slate-400">
                                    2. Choose Amount (GBP £)
                                </label>

                                <div className="mt-3 grid grid-cols-4 gap-3">
                                    {activePresets.map((preset) => {
                                        const isSelected = !customAmount && amount === preset;
                                        const showBurst = burstPreset === preset;
                                        return (
                                            <button
                                                key={preset}
                                                type="button"
                                                onClick={() => {
                                                    setAmount(preset);
                                                    setCustomAmount("");
                                                    triggerSparkleBurst(preset);
                                                }}
                                                className={`relative rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md border py-3.5 2xl:py-5 font-mono text-lg sm:text-2xl 2xl:text-3xl font-black transition-all duration-300 ${isSelected
                                                        ? "border-amber-400 bg-amber-400 text-slate-950 shadow-[0_0_30px_rgba(251,191,36,0.35)] -translate-y-0.5"
                                                        : "border-white/15 bg-black/45 text-white hover:border-amber-400/50 hover:text-amber-200"
                                                    }`}
                                            >
                                                {/* Golden Micro-Sparkle Burst Particles on Click */}
                                                {showBurst && (
                                                    <span
                                                        key={burstKey}
                                                        aria-hidden="true"
                                                        className="pointer-events-none absolute inset-0 flex items-center justify-center"
                                                    >
                                                        <span className="anim-sparkle-1 absolute h-1.5 w-1.5 rounded-full bg-amber-200" />
                                                        <span className="anim-sparkle-2 absolute h-1.5 w-1.5 rounded-full bg-emerald-300" />
                                                        <span className="anim-sparkle-3 absolute h-1.5 w-1.5 rounded-full bg-white" />
                                                        <span className="anim-sparkle-4 absolute h-1.5 w-1.5 rounded-full bg-amber-300" />
                                                    </span>
                                                )}
                                                £{preset}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Custom GBP Input */}
                                <div className="relative mt-3.5">
                                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 font-mono text-lg 2xl:text-2xl font-black text-amber-400">
                                        £
                                    </span>
                                    <input
                                        type="number"
                                        min="1"
                                        step="any"
                                        value={customAmount}
                                        onChange={(e) => setCustomAmount(e.target.value)}
                                        placeholder="Or enter custom amount in GBP..."
                                        className="w-full rounded-full border border-white/15 bg-black/50 py-3 pl-10 pr-5 2xl:py-4 2xl:pl-12 text-sm sm:text-base 2xl:text-xl font-bold text-white placeholder:text-slate-500 focus:border-amber-400 focus:outline-none"
                                    />
                                </div>
                            </div>

                            {/* UK HMRC Gift Aid Boost Toggle */}
                            <label className="flex cursor-pointer items-start gap-3.5 rounded-2xl border border-emerald-400/30 bg-emerald-500/[0.09] p-4 2xl:p-5 transition hover:bg-emerald-500/[0.14]">
                                <input
                                    type="checkbox"
                                    checked={giftAid}
                                    onChange={(e) => {
                                        setGiftAid(e.target.checked);
                                        triggerSparkleBurst("giftaid");
                                    }}
                                    className="mt-1 h-4 w-4 2xl:h-5 2xl:w-5 rounded border-emerald-400 text-emerald-500 focus:ring-emerald-400"
                                />
                                <div className="text-xs sm:text-sm 2xl:text-base">
                                    <p className="font-extrabold text-emerald-200">
                                        Add 25% UK Gift Aid at £0 extra cost (+£
                                        {giftAidBonus.toFixed(2)})
                                    </p>
                                    <p className="mt-0.5 text-slate-300">
                                        I am a UK taxpayer and want the mosque to reclaim 25p of tax
                                        on every £1 I donate.
                                    </p>
                                </div>
                            </label>
                        </div>

                        {/* 4. Heartbeat Pulse & Sonar Ripple Donate CTA Button */}
                        <div className="relative mt-7">
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 rounded-full border-2 border-amber-400/60 anim-sonar-ring"
                            />
                            <button
                                type="submit"
                                disabled={activeAmount <= 0}
                                className="group relative overflow-hidden flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 px-6 py-4 2xl:py-5 text-base sm:text-lg 2xl:text-2xl font-black text-slate-950 shadow-[0_14px_40px_rgba(251,191,36,0.35)] transition-all duration-300 hover:scale-[1.01] hover:brightness-110 disabled:opacity-50"
                            >
                                <Heart className="h-5 w-5 2xl:h-6 2xl:w-6 fill-slate-950 anim-heartbeat" />
                                <span>
                                    Complete Donation • £{activeAmount.toFixed(2)}
                                </span>
                                <ArrowRight className="h-5 w-5 2xl:h-6 2xl:w-6 transition-transform group-hover:translate-x-1" />
                            </button>
                        </div>
                    </form>

                    {/* RIGHT 5 COLS: Octagonal QR Portal + 3. 3D Tilt Metallic Bank Card */}
                    <div className="lg:col-span-5 flex flex-col justify-between gap-7 perspective-bank">
                        {/* 1. Octagonal Shield QR Portal */}
                        <div className="p-[1.5px] donate-octagon-outer bg-gradient-to-br from-amber-300/70 via-amber-500/30 to-emerald-400/50 shadow-[0_25px_70px_rgba(0,0,0,0.8)]">
                            <div className="donate-octagon-inner relative flex flex-col sm:flex-row lg:flex-col xl:flex-row items-center gap-6 bg-gradient-to-b from-[#132c23]/95 via-[#081611]/95 to-[#040a08]/98 p-6 sm:p-8 2xl:p-10 backdrop-blur-md md:backdrop-blur-2xl">
                                <div className="relative shrink-0 overflow-hidden rounded-2xl border-2 border-amber-300/60 bg-white p-3 2xl:p-4 shadow-[0_0_35px_rgba(251,191,36,0.25)]">
                                    <div
                                        aria-hidden="true"
                                        className="pointer-events-none absolute inset-0 anim-qr-scan"
                                    >
                                        <div className="h-6 w-full bg-gradient-to-b from-transparent via-amber-400/40 to-transparent" />
                                    </div>
                                    <img
                                        src={qrImageUrl}
                                        alt="Scan QR Code to Donate to the Mosque"
                                        className="h-36 w-36 sm:h-40 sm:w-40 2xl:h-48 2xl:w-48 object-contain"
                                    />
                                </div>

                                <div className="text-center sm:text-left lg:text-center xl:text-left">
                                    <div className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/15 px-3.5 py-1 text-xs 2xl:text-sm font-extrabold uppercase tracking-wider text-amber-300">
                                        <QrCode className="h-3.5 w-3.5 2xl:h-4 2xl:w-4" />
                                        <span>Instant Mobile Scan</span>
                                    </div>

                                    <h3 className="mt-3 text-xl sm:text-2xl 2xl:text-3xl font-black text-white">
                                        Tap &amp; Give in Seconds
                                    </h3>

                                    <p className="mt-2 text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-300">
                                        Scan with your phone camera on the mosque screen to donate
                                        via Apple Pay, Google Pay, or UK Debit Card.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* 3. 3D Interactive Tilt & Metallic Foil UK Bank Card */}
                        <div
                            onMouseMove={handleBankMouseMove}
                            onMouseLeave={handleBankMouseLeave}
                            style={{
                                transform: `rotateX(${bankTilt.rotateX}deg) rotateY(${bankTilt.rotateY}deg)`,
                                transition: "transform 0.18s ease-out",
                            }}
                            className="p-[1.5px] donate-octagon-outer bg-gradient-to-br from-emerald-400/65 via-amber-300/45 to-amber-500/60 shadow-[0_25px_70px_rgba(0,0,0,0.85)]"
                        >
                            <div className="relative donate-octagon-inner overflow-hidden bg-gradient-to-br from-[#0e261d]/95 via-[#071510]/95 to-[#040a08]/98 p-6 sm:p-8 2xl:p-10 backdrop-blur-md md:backdrop-blur-2xl">
                                {/* Metallic Pointer Foil Spotlight */}
                                <div
                                    aria-hidden="true"
                                    className="pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300"
                                    style={{
                                        background: `radial-gradient(circle at ${bankTilt.glareX}% ${bankTilt.glareY}%, rgba(251, 191, 36, 0.22), transparent 60%)`,
                                    }}
                                />

                                <div className="relative z-10 flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-3">
                                        <span className="flex h-11 w-11 2xl:h-13 2xl:w-13 items-center justify-center rounded-full border border-emerald-400/40 bg-emerald-500/15 text-emerald-300">
                                            <Landmark className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                        </span>
                                        <div>
                                            <h3 className="text-base sm:text-lg 2xl:text-2xl font-extrabold text-white">
                                                UK Direct Bank Transfer
                                            </h3>
                                            <p className="text-xs 2xl:text-sm text-slate-400">
                                                0% Platform Fee • Standing Order Ready
                                            </p>
                                        </div>
                                    </div>

                                    {/* Gold EMV-style Smart Chip Icon */}
                                    <div
                                        aria-hidden="true"
                                        className="h-7 w-10 rounded-md border border-amber-300/60 bg-gradient-to-br from-amber-200/40 via-amber-400/25 to-amber-600/35"
                                    />
                                </div>

                                <div className="relative z-10 mt-5 space-y-3 text-xs sm:text-sm 2xl:text-base">
                                    <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/45 px-5 py-2.5 2xl:py-3">
                                        <span className="text-slate-400">Account Name</span>
                                        <span className="font-extrabold text-white text-right">
                                            {accountName}
                                        </span>
                                    </div>

                                    <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/45 px-5 py-2.5 2xl:py-3">
                                        <span className="text-slate-400">Sort Code</span>
                                        <button
                                            type="button"
                                            onClick={() => handleCopy("sort", sortCode)}
                                            className="inline-flex items-center gap-2 font-mono text-base 2xl:text-xl font-black text-amber-300 hover:text-amber-200 transition"
                                        >
                                            <span>{sortCode}</span>
                                            {copiedField === "sort" ? (
                                                <Check className="h-4 w-4 text-emerald-400" />
                                            ) : (
                                                <Copy className="h-4 w-4 text-slate-400" />
                                            )}
                                        </button>
                                    </div>

                                    <div className="flex items-center justify-between rounded-full border border-white/10 bg-black/45 px-5 py-2.5 2xl:py-3">
                                        <span className="text-slate-400">Account Number</span>
                                        <button
                                            type="button"
                                            onClick={() => handleCopy("acc", accountNumber)}
                                            className="inline-flex items-center gap-2 font-mono text-base 2xl:text-xl font-black text-amber-300 hover:text-amber-200 transition"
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
            </div>

            {/* UNCLIPPED BRIDGE MEDALLION AT BOTTOM EDGE (Replaces clipped top pulse on Footer) */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 z-30 flex h-12 w-12 items-center justify-center"
            >
                <div className="anim-medallion-spin absolute inset-1 rounded-xl border border-amber-400/70 bg-[#040908] shadow-[0_0_24px_rgba(251,191,36,0.3)]" />
                <div
                    className="anim-medallion-spin absolute inset-1 rounded-xl border border-emerald-400/60"
                    style={{ animationDirection: "reverse", transform: "rotate(45deg)" }}
                />
                <Compass className="relative z-10 h-5 w-5 text-amber-300 animate-pulse" />
            </div>

            {/* Custom Octagon Clip-Path & 6 Unique Donation Animations */}
            <style jsx>{`
        .perspective-bank {
          perspective: 1200px;
        }
        .donate-octagon-outer {
          clip-path: polygon(
            22px 0%,
            calc(100% - 22px) 0%,
            100% 22px,
            100% calc(100% - 22px),
            calc(100% - 22px) 100%,
            22px 100%,
            0% calc(100% - 22px),
            0% 22px
          );
        }
        .donate-octagon-inner {
          clip-path: polygon(
            21px 0%,
            calc(100% - 21px) 0%,
            100% 21px,
            100% calc(100% - 21px),
            calc(100% - 21px) 100%,
            21px 100%,
            0% calc(100% - 21px),
            0% 21px
          );
        }
        @keyframes sadaqahMarquee {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        @keyframes liquidWave {
          0%, 100% {
            transform: translateX(-15%) scaleY(1);
          }
          50% {
            transform: translateX(15%) scaleY(1.3);
          }
        }
        @keyframes odometerRoll {
          0% {
            opacity: 0;
            transform: translateY(14px) scale(0.92);
          }
          100% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }
        @keyframes heartbeatLubDub {
          0%, 100% {
            transform: scale(1);
          }
          14% {
            transform: scale(1.26);
          }
          28% {
            transform: scale(1);
          }
          42% {
            transform: scale(1.18);
          }
          70% {
            transform: scale(1);
          }
        }
        @keyframes sonarRingExpand {
          0% {
            transform: scale(0.98);
            opacity: 0.75;
          }
          100% {
            transform: scale(1.06, 1.35);
            opacity: 0;
          }
        }
        @keyframes sparkleBurst1 {
          0% { opacity: 1; transform: translate(0, 0) scale(1); }
          100% { opacity: 0; transform: translate(-26px, -28px) scale(0.2); }
        }
        @keyframes sparkleBurst2 {
          0% { opacity: 1; transform: translate(0, 0) scale(1); }
          100% { opacity: 0; transform: translate(28px, -24px) scale(0.2); }
        }
        @keyframes sparkleBurst3 {
          0% { opacity: 1; transform: translate(0, 0) scale(1); }
          100% { opacity: 0; transform: translate(-24px, 24px) scale(0.2); }
        }
        @keyframes sparkleBurst4 {
          0% { opacity: 1; transform: translate(0, 0) scale(1); }
          100% { opacity: 0; transform: translate(26px, 26px) scale(0.2); }
        }
        @keyframes qrScan {
          0% {
            transform: translateY(-10%);
          }
          50% {
            transform: translateY(95%);
          }
          100% {
            transform: translateY(-10%);
          }
        }
        @keyframes medallionSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        .anim-sadaqah-marquee {
          animation: sadaqahMarquee 26s linear infinite;
          will-change: transform;
        }
        .anim-liquid-wave {
          animation: liquidWave 3.2s ease-in-out infinite;
          will-change: transform;
        }
        .anim-odometer {
          animation: odometerRoll 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .anim-heartbeat {
          animation: heartbeatLubDub 1.8s ease-in-out infinite;
        }
        .anim-sonar-ring {
          animation: sonarRingExpand 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite;
          will-change: transform, opacity;
        }
        .anim-sparkle-1 { animation: sparkleBurst1 0.65s ease-out forwards; }
        .anim-sparkle-2 { animation: sparkleBurst2 0.65s ease-out forwards; }
        .anim-sparkle-3 { animation: sparkleBurst3 0.65s ease-out forwards; }
        .anim-sparkle-4 { animation: sparkleBurst4 0.65s ease-out forwards; }
        .anim-qr-scan {
          animation: qrScan 3.2s ease-in-out infinite;
          will-change: transform;
        }
        .anim-medallion-spin {
          animation: medallionSpin 24s linear infinite;
          will-change: transform;
        }
      `}</style>
        </section>
    );
}