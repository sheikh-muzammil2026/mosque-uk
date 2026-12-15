"use client";

import React, { useState, useEffect } from "react";
import {
    BellRing,
    BookOpenCheck,
    CalendarClock,
    Pause,
    Play,
    ChevronLeft,
    ChevronRight,
    Mic2,
    HeartHandshake,
    Info,
} from "lucide-react";

const DEFAULT_ANNOUNCEMENTS = [
    {
        id: 1,
        category: "Jumu'ah Reminder",
        badgeColor: "amber",
        title: "This Friday's Khutbah: Building Strong Muslim Families in the UK",
        description:
            "English speech begins at 12:45 PM followed by Arabic Khutbah & Salah at 1:15 PM. Please use the rear car park and respect our neighbours when parking.",
        dateLabel: "Every Friday • Main Prayer Hall",
    },
    {
        id: 2,
        category: "Community & Education",
        badgeColor: "emerald",
        title: "Evening Maktab & Weekend Tajweed Admissions Now Open",
        description:
            "Enrol your children (ages 5–16) for structured Qur'an recitation, Islamic studies, and Seerah classes. Limited places available for the upcoming term.",
        dateLabel: "Mon–Fri: 5:00 PM – 7:00 PM",
    },
    {
        id: 3,
        category: "Important Notice",
        badgeColor: "rose",
        title: "Please Switch Mobile Phones to Silent Before Entering the Hall",
        description:
            "Help preserve the tranquillity of the House of Allah and the concentration of worshippers during Salah and Qur'an recitation.",
        dateLabel: "Mosque Management Committee",
    },
];

const DAILY_HADITH = {
    arabic:
        "مَنْ بَنَى مَسْجِدًا لِلَّهِ بَنَى اللَّهُ لَهُ فِي الْجَنَّةِ مِثْلَهُ",
    english:
        "“Whoever builds a mosque for the sake of Allah, Allah will build for him a house like it in Paradise.”",
    reference: "Sahih al-Bukhari 450 • Sahih Muslim 533",
};

export default function MosqueNoticeAndHadithSection({
    announcements = DEFAULT_ANNOUNCEMENTS,
    hadith = DAILY_HADITH,
    autoSlideSeconds = 8,
}) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);

    // Auto-rotate announcements for 24/7 Mosque TV Screens
    useEffect(() => {
        if (isPaused || announcements.length <= 1) return;

        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % announcements.length);
        }, autoSlideSeconds * 1000);

        return () => clearInterval(timer);
    }, [isPaused, announcements.length, autoSlideSeconds]);

    const handlePrev = () => {
        setActiveIndex((prev) =>
            prev === 0 ? announcements.length - 1 : prev - 1
        );
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev + 1) % announcements.length);
    };

    const currentNotice = announcements[activeIndex] || announcements[0];

    const getBadgeStyle = (color) => {
        if (color === "rose") {
            return "border-rose-400/35 bg-rose-500/15 text-rose-200";
        }
        if (color === "emerald") {
            return "border-emerald-400/35 bg-emerald-500/15 text-emerald-200";
        }
        return "border-amber-400/35 bg-amber-400/15 text-amber-200";
    };

    return (
        <section
            id="announcements"
            className="relative w-full bg-[#050b09] py-12 sm:py-16 2xl:py-20 text-white border-t border-white/10"
        >
            {/* Subtle Ambient Gold/Emerald Glow */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 20% 30%, rgba(16, 185, 129, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 70%, rgba(217, 167, 74, 0.10) 0%, transparent 50%)",
                }}
            />

            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4">
                {/* Section Header */}
                <div className="mb-8 2xl:mb-10 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-[0.22em] text-amber-400">
                            Live Mosque Board
                        </p>
                        <h2 className="mt-1 text-2xl sm:text-3xl 2xl:text-5xl font-extrabold tracking-tight text-white">
                            Announcements &amp; Daily Reflection
                        </h2>
                    </div>

                    {/* Slide Controls (Useful for Web Visitors & Display Testing) */}
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setIsPaused((prev) => !prev)}
                            aria-label={isPaused ? "Resume auto slide" : "Pause auto slide"}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-2 2xl:px-5 2xl:py-2.5 text-xs 2xl:text-sm font-semibold text-slate-200 transition hover:border-amber-400/40 hover:text-amber-300"
                        >
                            {isPaused ? (
                                <>
                                    <Play className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-emerald-400" />
                                    <span>Resume</span>
                                </>
                            ) : (
                                <>
                                    <Pause className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-amber-400" />
                                    <span>Auto-Sliding</span>
                                </>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={handlePrev}
                            aria-label="Previous announcement"
                            className="flex h-9 w-9 2xl:h-11 2xl:w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-amber-400/40 hover:text-amber-300"
                        >
                            <ChevronLeft className="h-4 w-4 2xl:h-5 2xl:w-5" />
                        </button>

                        <button
                            type="button"
                            onClick={handleNext}
                            aria-label="Next announcement"
                            className="flex h-9 w-9 2xl:h-11 2xl:w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 transition hover:border-amber-400/40 hover:text-amber-300"
                        >
                            <ChevronRight className="h-4 w-4 2xl:h-5 2xl:w-5" />
                        </button>
                    </div>
                </div>

                {/* Main 12-Column Grid: 7 Cols Live Announcements | 5 Cols Daily Hadith */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 2xl:gap-8">
                    {/* Left Card: Auto-Rotating Mosque Notice Board */}
                    <div className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-[#081511]/90 p-6 sm:p-8 2xl:p-12 shadow-2xl backdrop-blur-xl">
                        <div>
                            {/* Top Meta Row */}
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <span
                                    className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1 2xl:px-4 2xl:py-1.5 text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-wider ${getBadgeStyle(
                                        currentNotice.badgeColor
                                    )}`}
                                >
                                    <BellRing className="h-4 w-4 2xl:h-5 2xl:w-5" />
                                    {currentNotice.category}
                                </span>

                                <span className="text-xs sm:text-sm 2xl:text-base font-medium text-slate-400">
                                    Notice {activeIndex + 1} of {announcements.length}
                                </span>
                            </div>

                            {/* Notice Headline (Scaled for 36"+ TV Screen Distance Reading) */}
                            <h3 className="mt-6 text-xl sm:text-2xl lg:text-3xl 2xl:text-4xl font-extrabold leading-snug text-white">
                                {currentNotice.title}
                            </h3>

                            {/* Notice Body */}
                            <p className="mt-4 text-sm sm:text-base lg:text-lg 2xl:text-2xl leading-relaxed text-slate-200">
                                {currentNotice.description}
                            </p>
                        </div>

                        {/* Footer Metadata + Dot Indicators */}
                        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                            <div className="inline-flex items-center gap-2 text-xs sm:text-sm 2xl:text-lg font-semibold text-amber-300">
                                <CalendarClock className="h-4 w-4 2xl:h-5 2xl:w-5" />
                                <span>{currentNotice.dateLabel}</span>
                            </div>

                            {/* Slide Progress Dots */}
                            <div className="flex items-center gap-2">
                                {announcements.map((item, idx) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        onClick={() => setActiveIndex(idx)}
                                        aria-label={`Go to slide ${idx + 1}`}
                                        className={`h-2.5 2xl:h-3 rounded-full transition-all duration-300 ${idx === activeIndex
                                                ? "w-8 2xl:w-10 bg-amber-400"
                                                : "w-2.5 2xl:w-3 bg-white/25 hover:bg-white/50"
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Card: Daily Hadith / Verse of the Day */}
                    <div className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-amber-400/25 bg-gradient-to-b from-amber-400/[0.12] via-[#091813] to-[#060e0b] p-6 sm:p-8 2xl:p-12 shadow-2xl">
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/15 px-3.5 py-1 2xl:px-4 2xl:py-1.5 text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-wider text-amber-300">
                                <BookOpenCheck className="h-4 w-4 2xl:h-5 2xl:w-5" />
                                <span>Hadith of the Day</span>
                            </div>

                            {/* Arabic Text */}
                            <p
                                dir="rtl"
                                lang="ar"
                                className="mt-6 text-right font-serif text-2xl sm:text-3xl 2xl:text-4xl leading-loose text-amber-200"
                            >
                                {hadith.arabic}
                            </p>

                            {/* English Translation */}
                            <blockquote className="mt-5 border-l-2 border-amber-400/60 pl-4 text-base sm:text-lg 2xl:text-2xl font-medium italic leading-relaxed text-white">
                                {hadith.english}
                            </blockquote>
                        </div>

                        {/* Hadith Source Reference */}
                        <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-xs sm:text-sm 2xl:text-base text-slate-300">
                            <span className="font-semibold text-amber-300/90">
                                {hadith.reference}
                            </span>
                            <span className="rounded-md bg-white/5 px-2.5 py-1 text-[11px] 2xl:text-xs uppercase tracking-wider text-slate-400">
                                Authentic
                            </span>
                        </div>
                    </div>
                </div>

                {/* Bottom Quick Info Strip (Ideal for Mosque Hall Displays) */}
                <div className="mt-6 2xl:mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3 2xl:gap-6">
                    <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 2xl:px-6 2xl:py-5">
                        <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                            <Mic2 className="h-5 w-5 2xl:h-6 2xl:w-6" />
                        </span>
                        <div>
                            <p className="text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-slate-400">
                                1st Jumu&apos;ah Jama&apos;ah
                            </p>
                            <p className="text-base sm:text-lg 2xl:text-2xl font-bold text-white">
                                01:15 PM (Main Hall)
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 2xl:px-6 2xl:py-5">
                        <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 shrink-0 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                            <HeartHandshake className="h-5 w-5 2xl:h-6 2xl:w-6" />
                        </span>
                        <div>
                            <p className="text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-slate-400">
                                Sisters&apos; Prayer Area
                            </p>
                            <p className="text-base sm:text-lg 2xl:text-2xl font-bold text-white">
                                1st Floor • Separate Entrance
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 2xl:px-6 2xl:py-5">
                        <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 shrink-0 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
                            <Info className="h-5 w-5 2xl:h-6 2xl:w-6" />
                        </span>
                        <div>
                            <p className="text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-slate-400">
                                UK Charity Reg. No.
                            </p>
                            <p className="text-base sm:text-lg 2xl:text-2xl font-bold text-white">
                                1184920 (Gift Aid Eligible)
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}