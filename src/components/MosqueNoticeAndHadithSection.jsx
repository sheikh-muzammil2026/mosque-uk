"use client";

import React, { useState, useEffect } from "react";
import {
    Bell,
    BookOpen,
    Calendar,
    Pause,
    Play,
    ArrowUpRight,
    Clock,
    Users,
    ShieldCheck,
    Sparkles,
    Radio,
} from "lucide-react";

const DEFAULT_ANNOUNCEMENTS = [
    {
        id: 1,
        category: "Jumu'ah Khutbah",
        accent: "amber",
        title: "Building Strong Muslim Families in Modern Britain",
        description:
            "English reminder starts at 12:45 PM followed by Arabic Khutbah & Salah at 01:15 PM. Please use the rear car park and keep neighbours' driveways clear.",
        meta: "This Friday • Main Prayer Hall",
    },
    {
        id: 2,
        category: "Madrasah Admissions",
        accent: "emerald",
        title: "Evening Maktab & Weekend Tajweed Enrolment Open",
        description:
            "Structured Qa'idah, Qur'an recitation with Tajweed, and Islamic studies for boys and girls aged 5–16. Limited seats available for the new term.",
        meta: "Mon–Fri • 5:00 PM – 7:00 PM",
    },
    {
        id: 3,
        category: "Mosque Etiquette",
        accent: "rose",
        title: "Please Switch Mobile Phones to Silent Before Salah",
        description:
            "Help maintain the serenity of the House of Allah and the concentration of fellow worshippers during congregational prayers.",
        meta: "Mosque Management Committee",
    },
];

const DAILY_HADITH = {
    arabic:
        "مَنْ بَنَى مَسْجِدًا لِلَّهِ بَنَى اللَّهُ لَهُ فِي الْجَنَّةِ مِثْلَهُ",
    english:
        "Whoever builds a mosque for the sake of Allah, Allah will build for him a house like it in Paradise.",
    reference: "Sahih al-Bukhari 450 • Sahih Muslim 533",
};

const ACCENT_THEMES = {
    amber: {
        pill: "border-amber-400/40 bg-amber-400/15 text-amber-300",
        line: "from-amber-300 via-amber-400 to-amber-500",
        dot: "bg-amber-400 shadow-[0_0_16px_#fbbf24]",
        activeRow:
            "border-l-amber-400 bg-gradient-to-r from-amber-400/[0.12] via-white/[0.03] to-transparent",
        textAccent: "text-amber-300",
    },
    emerald: {
        pill: "border-emerald-400/40 bg-emerald-400/15 text-emerald-300",
        line: "from-emerald-300 via-emerald-400 to-teal-500",
        dot: "bg-emerald-400 shadow-[0_0_16px_#34d399]",
        activeRow:
            "border-l-emerald-400 bg-gradient-to-r from-emerald-400/[0.12] via-white/[0.03] to-transparent",
        textAccent: "text-emerald-300",
    },
    rose: {
        pill: "border-rose-400/40 bg-rose-400/15 text-rose-300",
        line: "from-rose-300 via-rose-400 to-pink-500",
        dot: "bg-rose-400 shadow-[0_0_16px_#fb7185]",
        activeRow:
            "border-l-rose-400 bg-gradient-to-r from-rose-400/[0.12] via-white/[0.03] to-transparent",
        textAccent: "text-rose-300",
    },
};

export default function MosqueNoticeAndHadithSection({
    announcements = DEFAULT_ANNOUNCEMENTS,
    hadith = DAILY_HADITH,
    autoSlideSeconds = 8,
    jumuahTime = "01:15 PM",
    charityNumber = "1184920",
}) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    useEffect(() => {
        if (isPaused || announcements.length <= 1) return;

        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % announcements.length);
        }, autoSlideSeconds * 1000);

        return () => clearInterval(timer);
    }, [isPaused, announcements.length, autoSlideSeconds]);

    const current = announcements[activeIndex] || announcements[0];
    const theme = ACCENT_THEMES[current.accent] || ACCENT_THEMES.amber;

    return (
        <section
            id="announcements"
            className="relative w-full overflow-hidden bg-[#040908] py-16 sm:py-24 2xl:py-28 text-white border-t border-white/10"
        >
            {/* Subtle Ambient Horizon Lighting */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 left-1/4 h-[460px] w-[460px] rounded-full bg-emerald-500/[0.08] blur-[150px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-28 right-1/5 h-[460px] w-[460px] rounded-full bg-amber-400/[0.09] blur-[150px]"
            />

            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4">
                {/* Top Section Header Bar */}
                <div className="mb-12 2xl:mb-16 flex flex-col justify-between gap-5 border-b border-white/10 pb-6 md:flex-row md:items-end">
                    <div>
                        <div className="inline-flex items-center gap-2 text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-[0.25em] text-amber-400">
                            <Radio className="h-4 w-4 animate-pulse" />
                            <span>Mosque Live Feed</span>
                        </div>
                        <h2 className="mt-2 text-3xl sm:text-5xl 2xl:text-6xl font-black tracking-tight text-white">
                            Community Notices &amp;{" "}
                            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300 bg-clip-text text-transparent">
                                Prophetic Wisdom
                            </span>
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={() => setIsPaused((prev) => !prev)}
                        className="inline-flex items-center gap-2 self-start md:self-auto rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 2xl:px-6 2xl:py-2.5 text-xs sm:text-sm font-semibold text-slate-200 backdrop-blur-md transition hover:border-amber-400/50 hover:text-amber-300"
                    >
                        {isPaused ? (
                            <>
                                <Play className="h-3.5 w-3.5 text-emerald-400" />
                                <span>Paused (Click to Resume)</span>
                            </>
                        ) : (
                            <>
                                <Pause className="h-3.5 w-3.5 text-amber-400" />
                                <span>Live Auto-Cycle</span>
                            </>
                        )}
                    </button>
                </div>

                {/* MODERN FRAMELESS SPLIT LAYOUT: Left Interactive Notice Stream (7 Cols) | Right Illuminated Hadith Sanctuary (5 Cols) */}
                <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 2xl:gap-16">
                    {/* LEFT 7 COLS: Interactive Vertical Light-Rail Notice Stream (No heavy boxy card) */}
                    <div className="lg:col-span-7 space-y-2">
                        {announcements.map((item, idx) => {
                            const isActive = idx === activeIndex;
                            const itemTheme = ACCENT_THEMES[item.accent] || ACCENT_THEMES.amber;

                            return (
                                <div
                                    key={item.id}
                                    onClick={() => setActiveIndex(idx)}
                                    className={`group relative cursor-pointer border-l-[3px] pl-6 sm:pl-8 py-5 sm:py-6 2xl:py-8 pr-4 transition-all duration-500 ${isActive
                                            ? itemTheme.activeRow
                                            : "border-l-white/15 hover:border-l-white/40 hover:bg-white/[0.02]"
                                        }`}
                                >
                                    {/* Glowing Node Dot on the Vertical Rail */}
                                    <span
                                        className={`absolute -left-[7px] top-7 sm:top-8 h-3 w-3 rounded-full transition-all duration-300 ${isActive
                                                ? `${itemTheme.dot} scale-125`
                                                : "bg-slate-700 group-hover:bg-slate-400"
                                            }`}
                                    />

                                    {/* Top Row: Number + Category Pill + Date */}
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div className="flex items-center gap-3">
                                            <span className="font-mono text-xs sm:text-sm 2xl:text-base font-black text-slate-500">
                                                0{idx + 1}
                                            </span>
                                            <span
                                                className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-0.5 text-[11px] sm:text-xs 2xl:text-sm font-extrabold uppercase tracking-wider ${isActive
                                                        ? itemTheme.pill
                                                        : "border-white/10 bg-white/[0.03] text-slate-400"
                                                    }`}
                                            >
                                                <Bell className="h-3 w-3" />
                                                {item.category}
                                            </span>
                                        </div>

                                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm 2xl:text-base font-medium text-slate-400">
                                            <Calendar className="h-3.5 w-3.5 text-amber-400/80" />
                                            {item.meta}
                                        </span>
                                    </div>

                                    {/* Headline */}
                                    <h3
                                        className={`mt-3 text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-extrabold tracking-tight transition-colors duration-300 ${isActive
                                                ? "text-white"
                                                : "text-slate-300 group-hover:text-white"
                                            }`}
                                    >
                                        {item.title}
                                    </h3>

                                    {/* Expandable Description & Live Progress Bar for Active Notice */}
                                    {isActive && (
                                        <div className="animate-fadeReveal mt-3.5 space-y-4">
                                            <p className="text-sm sm:text-base lg:text-lg 2xl:text-2xl leading-relaxed text-slate-300 max-w-3xl">
                                                {item.description}
                                            </p>

                                            {/* Sleek Slim Progress Line */}
                                            <div className="h-[2px] w-full max-w-md overflow-hidden rounded-full bg-white/10">
                                                <div
                                                    key={`${activeIndex}-${isPaused}`}
                                                    className={`h-full bg-gradient-to-r ${itemTheme.line}`}
                                                    style={{
                                                        width: isPaused ? "100%" : "0%",
                                                        animation: isPaused
                                                            ? "none"
                                                            : `noticeBeam ${autoSlideSeconds}s linear forwards`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>

                    {/* RIGHT 5 COLS: Frameless Floating Hadith Sanctuary with Corner Brackets (Matches Hero Style) */}
                    <div className="lg:col-span-5 relative py-6 px-4 sm:px-8 2xl:px-10">
                        {/* Minimalist Golden Corner Brackets (Not a boxy card, not an arch) */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 left-0 h-10 w-10 border-t-2 border-l-2 border-amber-400/60"
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute top-0 right-0 h-10 w-10 border-t-2 border-r-2 border-amber-400/60"
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 left-0 h-10 w-10 border-b-2 border-l-2 border-emerald-400/60"
                        />
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute bottom-0 right-0 h-10 w-10 border-b-2 border-r-2 border-emerald-400/60"
                        />

                        {/* Top Label */}
                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 text-xs sm:text-sm 2xl:text-base font-extrabold uppercase tracking-[0.22em] text-amber-300">
                                <BookOpen className="h-4 w-4 text-amber-400" />
                                <span>Hadith of the Day</span>
                            </span>
                            <Sparkles className="h-4 w-4 text-amber-400/70" />
                        </div>

                        {/* Luminous Arabic Calligraphy */}
                        <p
                            dir="rtl"
                            lang="ar"
                            className="mt-7 text-right font-serif text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl leading-[1.95] text-amber-200 drop-shadow-[0_4px_20px_rgba(251,191,36,0.25)]"
                        >
                            {hadith.arabic}
                        </p>

                        {/* Horizon Divider */}
                        <div className="my-6 h-[1px] w-full bg-gradient-to-r from-amber-400/50 via-emerald-400/30 to-transparent" />

                        {/* Clean English Translation */}
                        <blockquote className="text-lg sm:text-xl 2xl:text-3xl font-medium leading-relaxed text-slate-100">
                            &ldquo;{hadith.english}&rdquo;
                        </blockquote>

                        <p className="mt-4 text-xs sm:text-sm 2xl:text-base font-bold tracking-wider text-amber-300/90">
                            — {hadith.reference}
                        </p>

                        {/* Minimalist Key Mosque Facts Row */}
                        <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                            <div>
                                <div className="flex items-center gap-1.5 text-[10px] 2xl:text-xs font-bold uppercase tracking-wider text-slate-400">
                                    <Clock className="h-3.5 w-3.5 text-amber-400" />
                                    <span>Jumu&apos;ah</span>
                                </div>
                                <p className="mt-1 font-mono text-sm sm:text-base 2xl:text-xl font-extrabold text-white">
                                    {jumuahTime}
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center gap-1.5 text-[10px] 2xl:text-xs font-bold uppercase tracking-wider text-slate-400">
                                    <Users className="h-3.5 w-3.5 text-emerald-400" />
                                    <span>Sisters</span>
                                </div>
                                <p className="mt-1 text-sm sm:text-base 2xl:text-xl font-extrabold text-white">
                                    1st Floor
                                </p>
                            </div>

                            <div>
                                <div className="flex items-center gap-1.5 text-[10px] 2xl:text-xs font-bold uppercase tracking-wider text-slate-400">
                                    <ShieldCheck className="h-3.5 w-3.5 text-sky-400" />
                                    <span>Charity</span>
                                </div>
                                <p className="mt-1 font-mono text-sm sm:text-base 2xl:text-xl font-extrabold text-white">
                                    #{charityNumber}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes noticeBeam {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
        @keyframes fadeReveal {
          0% {
            opacity: 0;
            transform: translateY(8px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeReveal {
          animation: fadeReveal 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
        </section>
    );
}