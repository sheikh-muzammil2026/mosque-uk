"use client";

import React, { useState, useEffect } from "react";
import {
    Bell,
    BookOpen,
    Calendar,
    Pause,
    Play,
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
    {
        id: 4,
        category: "Community Welfare",
        accent: "amber",
        title: "Weekly Food Bank & Senior Citizens Tea Morning",
        description:
            "Join us every Wednesday morning in the community hall for warm refreshments, friendly company, and local support services.",
        meta: "Wednesdays • 10:30 AM – 12:30 PM",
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
        pill: "border-amber-400/45 bg-amber-400/15 text-amber-300",
        line: "from-amber-300 via-amber-400 to-amber-500",
        frame: "from-amber-300/75 via-amber-500/35 to-emerald-400/45",
        dot: "bg-amber-400",
    },
    emerald: {
        pill: "border-emerald-400/45 bg-emerald-400/15 text-emerald-300",
        line: "from-emerald-300 via-emerald-400 to-teal-500",
        frame: "from-emerald-300/75 via-teal-500/35 to-amber-400/45",
        dot: "bg-emerald-400",
    },
    rose: {
        pill: "border-rose-400/45 bg-rose-400/15 text-rose-300",
        line: "from-rose-300 via-rose-400 to-pink-500",
        frame: "from-rose-400/75 via-pink-500/35 to-amber-400/45",
        dot: "bg-rose-400",
    },
};

// 4-Directional Sequence: 0 = From Top, 1 = From Right, 2 = From Left, 3 = From Bottom
const DIRECTION_CLASSES = [
    "notice-enter-top",
    "notice-enter-right",
    "notice-enter-left",
    "notice-enter-bottom",
];

export default function MosqueNoticeAndHadithSection({
    announcements = DEFAULT_ANNOUNCEMENTS,
    hadith = DAILY_HADITH,
    autoSlideSeconds = 9,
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
    const directionClass =
        DIRECTION_CLASSES[activeIndex % DIRECTION_CLASSES.length];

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

                {/* MAIN SPLIT LAYOUT: Left 4-Directional Slow Animated Notice Stage (7 Cols) | Right Hadith Sanctuary (5 Cols) */}
                <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 2xl:gap-16">
                    {/* LEFT 7 COLS: Slow 4-Directional Kinetic Card Stage */}
                    <div className="lg:col-span-7 relative flex flex-col items-center justify-center min-h-[380px] sm:min-h-[430px] 2xl:min-h-[500px] overflow-hidden py-4 px-2">
                        <div
                            key={`${current.id}-${activeIndex}`}
                            onMouseEnter={() => setIsPaused(true)}
                            onMouseLeave={() => setIsPaused(false)}
                            style={{
                                animationDuration: isPaused ? "1.1s" : `${autoSlideSeconds}s`,
                                animationFillMode: "forwards",
                            }}
                            className={`w-full max-w-3xl p-[1.5px] octagon-notice-outer bg-gradient-to-br ${theme.frame
                                } shadow-[0_25px_75px_rgba(0,0,0,0.85)] ${isPaused ? "notice-paused-static" : directionClass
                                }`}
                        >
                            <div className="relative h-full w-full octagon-notice-inner overflow-hidden bg-gradient-to-br from-[#0c211a]/95 via-[#071410]/95 to-[#040a08]/98 p-7 sm:p-10 2xl:p-12 backdrop-blur-2xl">
                                {/* Top Auto-Cycle Progress Line */}
                                <div className="absolute inset-x-0 top-0 h-1 bg-white/10">
                                    <div
                                        key={`bar-${activeIndex}-${isPaused}`}
                                        className={`h-full bg-gradient-to-r ${theme.line}`}
                                        style={{
                                            width: isPaused ? "100%" : "0%",
                                            animation: isPaused
                                                ? "none"
                                                : `noticeProgress ${autoSlideSeconds}s linear forwards`,
                                        }}
                                    />
                                </div>

                                {/* Top Badge + Counter */}
                                <div className="flex flex-wrap items-center justify-between gap-3">
                                    <span
                                        className={`inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs sm:text-sm 2xl:text-base font-extrabold uppercase tracking-wider ${theme.pill}`}
                                    >
                                        <Bell className="h-3.5 w-3.5 animate-pulse" />
                                        {current.category}
                                    </span>

                                    <span className="font-mono text-xs sm:text-sm 2xl:text-base font-bold text-slate-400">
                                        0{activeIndex + 1} / 0{announcements.length}
                                    </span>
                                </div>

                                {/* Notice Headline */}
                                <h3 className="mt-5 text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl font-black leading-tight tracking-tight text-white">
                                    {current.title}
                                </h3>

                                {/* Notice Description */}
                                <p className="mt-4 text-sm sm:text-base lg:text-lg 2xl:text-2xl leading-relaxed text-slate-200">
                                    {current.description}
                                </p>

                                {/* Bottom Meta + Manual Dot Selector */}
                                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4">
                                    <span className="inline-flex items-center gap-2 text-xs sm:text-sm 2xl:text-base font-semibold text-amber-300">
                                        <Calendar className="h-4 w-4 text-amber-400" />
                                        {current.meta}
                                    </span>

                                    <div className="flex items-center gap-2">
                                        {announcements.map((item, idx) => (
                                            <button
                                                key={item.id}
                                                type="button"
                                                onClick={() => setActiveIndex(idx)}
                                                aria-label={`Show notice ${idx + 1}`}
                                                className={`h-2 rounded-full transition-all duration-300 ${idx === activeIndex
                                                        ? `w-8 ${theme.dot}`
                                                        : "w-2 bg-white/25 hover:bg-white/50"
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT 5 COLS: Frameless Floating Hadith Sanctuary with Corner Brackets */}
                    <div className="lg:col-span-5 relative py-6 px-4 sm:px-8 2xl:px-10">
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

                        <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 text-xs sm:text-sm 2xl:text-base font-extrabold uppercase tracking-[0.22em] text-amber-300">
                                <BookOpen className="h-4 w-4 text-amber-400" />
                                <span>Hadith of the Day</span>
                            </span>
                            <Sparkles className="h-4 w-4 text-amber-400/70" />
                        </div>

                        <p
                            dir="rtl"
                            lang="ar"
                            className="mt-7 text-right font-serif text-2xl sm:text-3xl lg:text-4xl 2xl:text-5xl leading-[1.95] text-amber-200 drop-shadow-[0_4px_20px_rgba(251,191,36,0.25)]"
                        >
                            {hadith.arabic}
                        </p>

                        <div className="my-6 h-[1px] w-full bg-gradient-to-r from-amber-400/50 via-emerald-400/30 to-transparent" />

                        <blockquote className="text-lg sm:text-xl 2xl:text-3xl font-medium leading-relaxed text-slate-100">
                            &ldquo;{hadith.english}&rdquo;
                        </blockquote>

                        <p className="mt-4 text-xs sm:text-sm 2xl:text-base font-bold tracking-wider text-amber-300/90">
                            — {hadith.reference}
                        </p>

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

            {/* Slow & Smooth 4-Directional Glide -> Hold -> Fade Out Keyframes */}
            <style jsx>{`
        .octagon-notice-outer {
          clip-path: polygon(
            20px 0%,
            calc(100% - 20px) 0%,
            100% 20px,
            100% calc(100% - 20px),
            calc(100% - 20px) 100%,
            20px 100%,
            0% calc(100% - 20px),
            0% 20px
          );
        }
        .octagon-notice-inner {
          clip-path: polygon(
            19px 0%,
            calc(100% - 19px) 0%,
            100% 19px,
            100% calc(100% - 19px),
            calc(100% - 19px) 100%,
            19px 100%,
            0% calc(100% - 19px),
            0% 19px
          );
        }
        @keyframes noticeProgress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
        @keyframes enterFromTopAndVanish {
          0% {
            opacity: 0;
            transform: translateY(-90px) scale(0.96);
          }
          26% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
          78% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0.95);
          }
        }
        @keyframes enterFromRightAndVanish {
          0% {
            opacity: 0;
            transform: translateX(105px) scale(0.96);
          }
          26% {
            opacity: 1;
            transform: translateX(0px) scale(1);
          }
          78% {
            opacity: 1;
            transform: translateX(0px) scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0.95);
          }
        }
        @keyframes enterFromLeftAndVanish {
          0% {
            opacity: 0;
            transform: translateX(-105px) scale(0.96);
          }
          26% {
            opacity: 1;
            transform: translateX(0px) scale(1);
          }
          78% {
            opacity: 1;
            transform: translateX(0px) scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0.95);
          }
        }
        @keyframes enterFromBottomAndVanish {
          0% {
            opacity: 0;
            transform: translateY(90px) scale(0.96);
          }
          26% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
          78% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
          100% {
            opacity: 0;
            transform: scale(0.95);
          }
        }
        @keyframes pausedFade {
          from {
            opacity: 0;
            transform: scale(0.97);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .notice-enter-top {
          animation-name: enterFromTopAndVanish;
          animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        }
        .notice-enter-right {
          animation-name: enterFromRightAndVanish;
          animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        }
        .notice-enter-left {
          animation-name: enterFromLeftAndVanish;
          animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        }
        .notice-enter-bottom {
          animation-name: enterFromBottomAndVanish;
          animation-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
        }
        .notice-paused-static {
          animation-name: pausedFade;
          animation-timing-function: ease-out;
        }
      `}</style>
        </section>
    );
}