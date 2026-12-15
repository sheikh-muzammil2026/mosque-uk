"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
    Clock,
    MapPin,
    Sunrise,
    Sparkles,
    Calendar as CalendarIcon,
    Compass,
    Maximize2,
} from "lucide-react";
import { siteConfig, DEFAULT_DISPLAY_CONFIG } from "@/config/siteConfig";
import { fetchMosqueDisplay } from "@/lib/mosqueDisplayApi";

const DEFAULT_PRAYER_TIMES = DEFAULT_DISPLAY_CONFIG.prayerTimes;
const POLL_INTERVAL_MS = 15000;

function parseTimeToSeconds(timeStr) {
    const [hours, minutes] = timeStr.split(":").map(Number);
    return hours * 3600 + minutes * 60;
}

function formatCountdown(totalSeconds) {
    const hrs = Math.floor(totalSeconds / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function MosqueHeroSection({
    mosqueName = siteConfig.mosqueName,
    locationText = siteConfig.locationText,
    heroImageUrl = siteConfig.heroImageUrl,
    prayerTimes: initialPrayerTimes = DEFAULT_PRAYER_TIMES,
    sunriseTime: initialSunriseTime = DEFAULT_DISPLAY_CONFIG.sunrise,
    jumuahTime: initialJumuahTime = DEFAULT_DISPLAY_CONFIG.jumuah1,
    jumuah2Time: initialJumuah2Time = DEFAULT_DISPLAY_CONFIG.jumuah2,
}) {
    const [now, setNow] = useState(null);
    const [is24Hour, setIs24Hour] = useState(true);
    const [liveConfig, setLiveConfig] = useState({
        prayerTimes: initialPrayerTimes,
        sunrise: initialSunriseTime,
        jumuah1: initialJumuahTime,
        jumuah2: initialJumuah2Time,
    });

    const prayerTimes = liveConfig.prayerTimes;
    const sunriseTime = liveConfig.sunrise;
    const jumuahTime = liveConfig.jumuah1;
    const jumuah2Time = liveConfig.jumuah2;

    useEffect(() => {
        const immediate = setTimeout(() => setNow(new Date()), 0);
        const interval = setInterval(() => {
            setNow(new Date());
        }, 1000);
        return () => {
            clearTimeout(immediate);
            clearInterval(interval);
        };
    }, []);

    // Live sync Salah times, Sunrise & Jumu'ah from Express API every 15s
    useEffect(() => {
        let active = true;

        const syncDisplay = async () => {
            try {
                const data = await fetchMosqueDisplay();
                if (!active) return;
                setLiveConfig({
                    prayerTimes: data.prayerTimes,
                    sunrise: data.sunrise,
                    jumuah1: data.jumuah1,
                    jumuah2: data.jumuah2,
                });
            } catch {
                // Keep initial/fallback times if API is temporarily unavailable
            }
        };

        syncDisplay();
        const poll = setInterval(syncDisplay, POLL_INTERVAL_MS);
        return () => {
            active = false;
            clearInterval(poll);
        };
    }, []);

    // Fullscreen toggle helper (মসজিদের টিভিতে F11 বা বাটনে ক্লিক করে ফুলস্ক্রিন করার জন্য)
    const toggleFullscreen = () => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(() => { });
        } else if (document.exitFullscreen) {
            document.exitFullscreen().catch(() => { });
        }
    };

    const ukData = useMemo(() => {
        if (!now) {
            return {
                hours: "--",
                minutes: "--",
                seconds: "--",
                ampm: "",
                tzLabel: "UK TIME",
                gregorianDate: "Loading UK Date...",
                hijriDate: "",
                currentSecondsOfDay: 0,
            };
        }

        const partsFormatter = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Europe/London",
            hour12: !is24Hour,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            timeZoneName: "short",
        });

        const parts = partsFormatter.formatToParts(now);
        const getPart = (type) => parts.find((p) => p.type === type)?.value || "";

        const parts24 = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Europe/London",
            hour12: false,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
        }).formatToParts(now);

        const h24 = Number(parts24.find((p) => p.type === "hour")?.value || 0) % 24;
        const m24 = Number(parts24.find((p) => p.type === "minute")?.value || 0);
        const s24 = Number(parts24.find((p) => p.type === "second")?.value || 0);
        const currentSecondsOfDay = h24 * 3600 + m24 * 60 + s24;

        const gregorianDate = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Europe/London",
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
        }).format(now);

        let hijriDate = "";
        try {
            hijriDate = new Intl.DateTimeFormat("en-GB-u-ca-islamic-umalqura", {
                timeZone: "Europe/London",
                day: "numeric",
                month: "long",
                year: "numeric",
            }).format(now);
        } catch {
            hijriDate = "";
        }

        return {
            hours: getPart("hour"),
            minutes: getPart("minute"),
            seconds: getPart("second"),
            ampm: getPart("dayPeriod")?.toUpperCase() || "",
            tzLabel: getPart("timeZoneName") || "UK",
            gregorianDate,
            hijriDate,
            currentSecondsOfDay,
        };
    }, [now, is24Hour]);

    const salahStatus = (() => {
        if (!now) {
            return {
                nextPrayer: prayerTimes[0],
                countdownText: "--:--:--",
                targetLabel: "Iqamah",
            };
        }

        const currentSec = ukData.currentSecondsOfDay;

        for (let i = 0; i < prayerTimes.length; i++) {
            const prayer = prayerTimes[i];
            const iqamahSec = parseTimeToSeconds(prayer.iqamah);
            const adhanSec = parseTimeToSeconds(prayer.adhan);

            if (currentSec < adhanSec) {
                return {
                    nextPrayer: prayer,
                    countdownText: formatCountdown(adhanSec - currentSec),
                    targetLabel: "Adhan",
                };
            }

            if (currentSec < iqamahSec) {
                return {
                    nextPrayer: prayer,
                    countdownText: formatCountdown(iqamahSec - currentSec),
                    targetLabel: "Iqamah",
                };
            }
        }

        const firstPrayer = prayerTimes[0];
        const fajrAdhanSec = parseTimeToSeconds(firstPrayer.adhan);
        const remainingToday = 86400 - currentSec;
        return {
            nextPrayer: firstPrayer,
            countdownText: formatCountdown(remainingToday + fajrAdhanSec),
            targetLabel: "Adhan",
        };
    })();

    return (
        <section className="relative min-h-screen xl:h-screen w-full overflow-hidden bg-[#050b09] text-white flex flex-col justify-between selection:bg-amber-400/30">
            {/* Full-Bleed Large Mosque Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImageUrl}
                    alt={mosqueName}
                    className="h-full w-full object-cover object-center"
                />
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "linear-gradient(180deg, rgba(5, 11, 9, 0.72) 0%, rgba(6, 18, 14, 0.52) 45%, rgba(4, 9, 8, 0.94) 100%)",
                    }}
                />
                <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                        background:
                            "radial-gradient(circle at 50% 40%, rgba(217, 167, 74, 0.18) 0%, transparent 55%)",
                    }}
                />
            </div>

            {/* Top Bar (Scales cleanly up to 36"+ TV Screens) */}
            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4 pt-4 sm:pt-6">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/35 px-4 py-3 sm:px-6 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/30 text-amber-300">
                            <Compass className="h-5 w-5 2xl:h-6 2xl:w-6" />
                        </span>
                        <div>
                            <p className="text-base sm:text-lg 2xl:text-2xl font-bold tracking-wide text-white">
                                {mosqueName}
                            </p>
                            <p className="flex items-center gap-1.5 text-xs sm:text-sm 2xl:text-base text-slate-300">
                                <MapPin className="h-3.5 w-3.5 2xl:h-4 2xl:w-4 text-amber-400" />
                                {locationText}
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs sm:text-sm 2xl:text-base">
                        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 2xl:px-5 2xl:py-2 text-slate-200">
                            <Sunrise className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-400" />
                            <span className="text-slate-300">Sunrise:</span>
                            <span className="font-bold tabular-nums text-white">{sunriseTime}</span>
                        </div>

                        <div className="flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/15 px-3.5 py-1.5 2xl:px-5 2xl:py-2 text-amber-200">
                            <Sparkles className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-300" />
                            <span>Jumu&apos;ah:</span>
                            <span className="font-extrabold tabular-nums text-amber-300">{jumuahTime}</span>
                            {jumuah2Time && (
                                <>
                                    <span className="text-amber-300/50">/</span>
                                    <span className="font-extrabold tabular-nums text-amber-300">{jumuah2Time}</span>
                                </>
                            )}
                        </div>

                        <button
                            type="button"
                            onClick={toggleFullscreen}
                            title="Toggle Fullscreen for Mosque Display"
                            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 2xl:px-4 2xl:py-2 text-slate-300 transition hover:border-amber-400/40 hover:text-amber-200"
                        >
                            <Maximize2 className="h-4 w-4" />
                            <span className="text-xs 2xl:text-sm font-medium">Display Mode</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Center Section: Extra-Large UK Live Clock & Countdown */}
            <div className="relative z-10 mx-auto flex w-full max-w-[94vw] 2xl:max-w-[1400px] flex-col items-center justify-center px-4 py-4 text-center">
                <p className="mb-1.5 text-xs sm:text-sm 2xl:text-lg font-medium tracking-[0.25em] text-amber-300/95">
                    بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                </p>

                {/* Glass Clock Box Scaled for Distance Viewing */}
                <div className="w-full max-w-2xl 2xl:max-w-4xl rounded-3xl border border-amber-300/25 bg-gradient-to-b from-white/[0.10] to-black/55 px-5 py-5 sm:px-8 sm:py-6 2xl:px-12 2xl:py-8 shadow-[0_24px_80px_rgba(0,0,0,0.7)] backdrop-blur-xl">
                    <div className="mb-2 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 2xl:px-4 2xl:py-1.5 text-xs sm:text-sm 2xl:text-base font-semibold text-emerald-200">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                            </span>
                            <span>UK Local Time ({ukData.tzLabel})</span>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIs24Hour((prev) => !prev)}
                            className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1 2xl:px-4 2xl:py-1.5 text-xs 2xl:text-sm font-semibold tracking-wider text-slate-200 transition hover:border-amber-400/40 hover:text-amber-200"
                        >
                            {is24Hour ? "24H" : "12H"}
                        </button>
                    </div>

                    {/* Fluid Giant Digital Clock (Readable from across the Mosque Hall) */}
                    <div
                        className="my-1 flex items-baseline justify-center gap-1 sm:gap-2 font-mono tabular-nums leading-none"
                        style={{ fontSize: "clamp(3.25rem, 6.8vw, 7.5rem)" }}
                    >
                        <span className="font-extrabold tracking-tight text-white">
                            {ukData.hours}
                        </span>
                        <span className="animate-pulse font-bold text-amber-400">:</span>
                        <span className="font-extrabold tracking-tight text-white">
                            {ukData.minutes}
                        </span>
                        <div className="ml-1.5 flex flex-col items-start justify-center">
                            <span
                                className="font-bold text-amber-300 leading-none"
                                style={{ fontSize: "clamp(1.35rem, 2.6vw, 3rem)" }}
                            >
                                :{ukData.seconds}
                            </span>
                            {!is24Hour && ukData.ampm && (
                                <span className="mt-1 rounded bg-amber-400/20 px-2 py-0.5 text-xs 2xl:text-base font-bold tracking-widest text-amber-200">
                                    {ukData.ampm}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Gregorian & Hijri Date */}
                    <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-base 2xl:text-xl text-slate-100">
                        <span className="inline-flex items-center gap-2 font-medium">
                            <CalendarIcon className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-400" />
                            {ukData.gregorianDate}
                        </span>
                        {ukData.hijriDate && (
                            <>
                                <span className="text-white/30">•</span>
                                <span className="font-semibold text-amber-300">
                                    {ukData.hijriDate}
                                </span>
                            </>
                        )}
                    </div>

                    {/* High-Visibility Next Salah Countdown Bar */}
                    <div className="mt-4 flex items-center justify-between rounded-2xl border border-amber-400/30 bg-amber-400/15 px-4 py-2.5 sm:px-6 sm:py-3">
                        <div className="flex items-center gap-2.5 text-sm sm:text-base 2xl:text-xl text-amber-100">
                            <Clock className="h-5 w-5 2xl:h-6 2xl:w-6 text-amber-300 shrink-0" />
                            <span>
                                Next:{" "}
                                <strong className="font-extrabold text-white">
                                    {salahStatus.nextPrayer.name} {salahStatus.targetLabel}
                                </strong>
                            </span>
                        </div>
                        <span className="font-mono text-base sm:text-xl 2xl:text-3xl font-extrabold tabular-nums text-amber-300">
                            -{salahStatus.countdownText}
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom Section: Large-Format 5-Waqt Salah Timetable */}
            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4 pb-5 sm:pb-6">
                <div className="rounded-3xl border border-white/15 bg-[#07120f]/85 p-4 sm:p-5 2xl:p-7 shadow-2xl backdrop-blur-xl">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 2xl:gap-5">
                        {prayerTimes.map((prayer) => {
                            const isNext = salahStatus.nextPrayer.id === prayer.id;

                            return (
                                <div
                                    key={prayer.id}
                                    className={`relative overflow-hidden rounded-2xl border p-4 2xl:p-6 transition-all duration-300 ${isNext
                                        ? "border-amber-400/80 bg-gradient-to-b from-amber-400/25 via-emerald-950/65 to-black/70 shadow-[0_0_35px_rgba(251,191,36,0.22)]"
                                        : "border-white/12 bg-white/[0.04]"
                                        }`}
                                >
                                    {isNext && (
                                        <span className="absolute right-3 top-3 2xl:right-4 2xl:top-4 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] 2xl:text-xs font-extrabold uppercase tracking-wider text-slate-950">
                                            Next
                                        </span>
                                    )}

                                    {/* Prayer Name & Arabic */}
                                    <div className="pr-12">
                                        <h3
                                            className={`text-lg sm:text-xl 2xl:text-3xl font-extrabold ${isNext ? "text-amber-300" : "text-white"
                                                }`}
                                        >
                                            {prayer.name}
                                        </h3>
                                        <p className="text-xs sm:text-sm 2xl:text-lg font-medium text-slate-300">
                                            {prayer.arabic}
                                        </p>
                                    </div>

                                    {/* Adhan & Iqamah Times (Large & Bold for TV Screens) */}
                                    <div className="mt-3 2xl:mt-5 grid grid-cols-2 gap-2 border-t border-white/15 pt-3 2xl:pt-4">
                                        <div>
                                            <p className="text-[10px] sm:text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-slate-400">
                                                Start / Adhan
                                            </p>
                                            <p className="mt-0.5 font-mono text-lg sm:text-xl 2xl:text-3xl font-bold tabular-nums text-slate-100">
                                                {prayer.adhan}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] sm:text-xs 2xl:text-sm font-semibold uppercase tracking-wider text-amber-300">
                                                Iqamah
                                            </p>
                                            <p
                                                className={`mt-0.5 font-mono text-xl sm:text-2xl 2xl:text-4xl font-black tabular-nums ${isNext ? "text-amber-300" : "text-white"
                                                    }`}
                                            >
                                                {prayer.iqamah}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}