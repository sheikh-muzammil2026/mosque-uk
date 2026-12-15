"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import {
  Clock,
  MapPin,
  Sunrise,
  Sparkles,
  Calendar as CalendarIcon,
  Compass,
  BellRing,
  BookOpenCheck,
  QrCode,
  VolumeX,
  Maximize2,
  Pause,
  Play,
  AlertTriangle,
  Wifi,
  WifiOff,
} from "lucide-react";
import { siteConfig, DEFAULT_DISPLAY_CONFIG } from "@/config/siteConfig";
import { fetchMosqueDisplay } from "@/lib/mosqueDisplayApi";

const POLL_INTERVAL_MS = 15000;

function parseTimeToSeconds(timeStr) {
  if (!timeStr || typeof timeStr !== "string") return 0;
  const [hours, minutes] = timeStr.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) return 0;
  return hours * 3600 + minutes * 60;
}

function formatCountdown(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function MosqueTVDisplayPage() {
  const [now, setNow] = useState(null);
  const [displayConfig, setDisplayConfig] = useState(DEFAULT_DISPLAY_CONFIG);
  const [isOnlineSync, setIsOnlineSync] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0); // 0 = Salah Screen, 1 = Notice & QR Screen
  const [noticeIndex, setNoticeIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const lastReloadTimestampRef = useRef(null);
  const midnightReloadTriggeredRef = useRef(false);

  // 1. Live Clock Tick (Every Second)
  useEffect(() => {
    const immediate = setTimeout(() => setNow(new Date()), 0);
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => {
      clearTimeout(immediate);
      clearInterval(timer);
    };
  }, []);

  // 2. Fetch Initial Config & Poll Express API Every 15 Seconds
  useEffect(() => {
    let mounted = true;

    const syncFromServer = async () => {
      try {
        const fresh = await fetchMosqueDisplay();
        if (!mounted) return;

        const incomingReloadTs = Number(fresh?.tvControl?.reloadTimestamp || 0);
        if (lastReloadTimestampRef.current === null) {
          lastReloadTimestampRef.current = incomingReloadTs;
        } else if (incomingReloadTs > lastReloadTimestampRef.current) {
          lastReloadTimestampRef.current = incomingReloadTs;
          window.location.reload();
          return;
        }

        setDisplayConfig(fresh);
        setIsOnlineSync(true);
      } catch {
        if (mounted) {
          setIsOnlineSync(false);
        }
      }
    };

    syncFromServer();
    const pollTimer = setInterval(syncFromServer, POLL_INTERVAL_MS);

    return () => {
      mounted = false;
      clearInterval(pollTimer);
    };
  }, []);

  const prayerTimes = displayConfig.prayerTimes || DEFAULT_DISPLAY_CONFIG.prayerTimes;
  const announcements =
    displayConfig.announcements && displayConfig.announcements.length > 0
      ? displayConfig.announcements
      : DEFAULT_DISPLAY_CONFIG.announcements;
  const tvControl = displayConfig.tvControl || DEFAULT_DISPLAY_CONFIG.tvControl;
  const displayMode = tvControl.displayMode || "auto";
  const janazahAlert = tvControl.janazahAlert || { active: false };

  const safeNoticeIndex =
    announcements.length > 0 ? noticeIndex % announcements.length : 0;

  // 3. Smart Kiosk Slide Rotation (Honors Admin displayMode)
  useEffect(() => {
    if (displayMode === "salah-only") {
      return;
    }

    if (displayMode === "notice-only") {
      if (isPaused || announcements.length <= 1) return;
      const noticeTimer = setInterval(() => {
        setNoticeIndex((n) => (n + 1) % announcements.length);
      }, 12000);
      return () => clearInterval(noticeTimer);
    }

    // Auto Loop: 25s on Salah Timetable, 12s on Notices & QR
    if (isPaused) return;

    const duration = activeSlide === 0 ? 25000 : 12000;
    const slideTimer = setTimeout(() => {
      setActiveSlide((prev) => {
        const next = prev === 0 ? 1 : 0;
        if (next === 1) {
          setNoticeIndex((n) => (n + 1) % announcements.length);
        }
        return next;
      });
    }, duration);

    return () => clearTimeout(slideTimer);
  }, [activeSlide, isPaused, displayMode, announcements.length]);

  // 4. Daily Rollover Auto-Reload at 00:05:00 UK Local Time (Europe/London)
  useEffect(() => {
    if (!now || midnightReloadTriggeredRef.current) return;
    const ukTimeStr = new Intl.DateTimeFormat("en-GB", {
      timeZone: siteConfig.timezone,
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(now);

    if (ukTimeStr === "00:05:00") {
      midnightReloadTriggeredRef.current = true;
      window.location.reload();
    }
  }, [now]);

  const enterFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => {});
    }
  };

  // UK Local Time (Europe/London)
  const ukData = useMemo(() => {
    if (!now) {
      return {
        hours: "--",
        minutes: "--",
        seconds: "--",
        tzLabel: "UK",
        gregorianDate: "Loading...",
        hijriDate: "",
        currentSecondsOfDay: 0,
      };
    }

    const parts24 = new Intl.DateTimeFormat("en-GB", {
      timeZone: siteConfig.timezone,
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short",
    }).formatToParts(now);

    const getPart = (type) => parts24.find((p) => p.type === type)?.value || "";
    const h24 = Number(getPart("hour")) % 24;
    const m24 = Number(getPart("minute"));
    const s24 = Number(getPart("second"));

    const gregorianDate = new Intl.DateTimeFormat("en-GB", {
      timeZone: siteConfig.timezone,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);

    let hijriDate = "";
    try {
      hijriDate = new Intl.DateTimeFormat("en-GB-u-ca-islamic-umalqura", {
        timeZone: siteConfig.timezone,
        day: "numeric",
        month: "long",
        year: "numeric",
      }).format(now);
    } catch {
      hijriDate = "";
    }

    return {
      hours: String(h24).padStart(2, "0"),
      minutes: String(m24).padStart(2, "0"),
      seconds: String(s24).padStart(2, "0"),
      tzLabel: getPart("timeZoneName") || "UK",
      gregorianDate,
      hijriDate,
      currentSecondsOfDay: h24 * 3600 + m24 * 60 + s24,
    };
  }, [now]);

  // Next Salah & 3-Minute Pre-Iqamah Alert Calculation
  const salahStatus = (() => {
    if (!now || prayerTimes.length === 0) {
      return {
        nextPrayer: prayerTimes[0] || DEFAULT_DISPLAY_CONFIG.prayerTimes[0],
        countdownText: "--:--:--",
        targetLabel: "Iqamah",
        isIqamahSoon: false,
      };
    }

    const currentSec = ukData.currentSecondsOfDay;

    for (let i = 0; i < prayerTimes.length; i++) {
      const prayer = prayerTimes[i];
      const adhanSec = parseTimeToSeconds(prayer.adhan);
      const iqamahSec = parseTimeToSeconds(prayer.iqamah);

      if (currentSec < adhanSec) {
        return {
          nextPrayer: prayer,
          countdownText: formatCountdown(adhanSec - currentSec),
          targetLabel: "Adhan",
          isIqamahSoon: false,
        };
      }

      if (currentSec < iqamahSec) {
        const diff = iqamahSec - currentSec;
        return {
          nextPrayer: prayer,
          countdownText: formatCountdown(diff),
          targetLabel: "Iqamah",
          isIqamahSoon: diff <= 180,
        };
      }
    }

    const firstPrayer = prayerTimes[0];
    const fajrAdhanSec = parseTimeToSeconds(firstPrayer.adhan);
    return {
      nextPrayer: firstPrayer,
      countdownText: formatCountdown(86400 - currentSec + fajrAdhanSec),
      targetLabel: "Adhan",
      isIqamahSoon: false,
    };
  })();

  const showJanazahBanner = Boolean(janazahAlert?.active);
  const showSilentBanner =
    Boolean(tvControl.forceSilentAlert) || salahStatus.isIqamahSoon;
  const silentBannerMessage = salahStatus.isIqamahSoon
    ? `${salahStatus.nextPrayer.name} Iqamah Starting Soon — ${
        tvControl.silentAlertText ||
        "Please Straighten the Rows & Switch Mobile Phones to Silent"
      }`
    : tvControl.silentAlertText ||
      "Please Straighten the Rows & Switch Mobile Phones to Silent";

  const showSalahSlide =
    displayMode === "salah-only"
      ? true
      : displayMode === "notice-only"
      ? false
      : activeSlide === 0 || salahStatus.isIqamahSoon;

  const currentNotice = announcements[safeNoticeIndex] || announcements[0];
  const hasTopAlert = showJanazahBanner || showSilentBanner;

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-[#040a08] text-white flex flex-col justify-between p-4 lg:p-6 2xl:p-8 select-none">
      {/* Subtle Mosque Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.heroImageUrl}
          alt="Mosque Display Backdrop"
          className="h-full w-full object-cover opacity-25"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 45%, rgba(16, 185, 129, 0.12) 0%, rgba(4, 10, 8, 0.96) 75%)",
          }}
        />
      </div>

      {/* Centered Fluid Container Scaled for 36"+ Hall TVs */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[96vw] 2xl:max-w-[1760px] flex-col justify-between gap-2.5 2xl:gap-4">
        {/* TOP PRIORITY 1: Urgent Janazah TV Alert Override */}
        {showJanazahBanner && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-rose-400 bg-gradient-to-r from-rose-900/95 via-rose-800/95 to-red-950/95 px-5 py-3 2xl:px-8 2xl:py-4 shadow-[0_0_40px_rgba(244,63,94,0.4)]">
            <div className="flex items-center gap-3 2xl:gap-4">
              <span className="flex h-10 w-10 2xl:h-14 2xl:w-14 shrink-0 items-center justify-center rounded-xl bg-rose-400/25 text-amber-300">
                <AlertTriangle className="h-6 w-6 2xl:h-8 2xl:w-8" />
              </span>
              <div>
                <p className="text-xs lg:text-sm 2xl:text-lg font-black uppercase tracking-[0.18em] text-amber-300">
                  Inna Lillahi Wa Inna Ilayhi Raji&apos;un • Urgent Janazah Notice
                </p>
                <p className="text-base lg:text-xl 2xl:text-3xl font-extrabold text-white leading-tight">
                  {janazahAlert.deceasedName || "Community Member (Rahimahullah)"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 2xl:gap-6 text-sm lg:text-base 2xl:text-2xl">
              {janazahAlert.prayerTime && (
                <div className="rounded-xl border border-white/20 bg-black/35 px-3.5 py-1.5 2xl:px-5 2xl:py-2">
                  <span className="text-rose-200 font-semibold">Janazah: </span>
                  <strong className="font-extrabold text-amber-300">
                    {janazahAlert.prayerTime}
                  </strong>
                </div>
              )}
              {janazahAlert.burialLocation && (
                <div className="rounded-xl border border-white/20 bg-black/35 px-3.5 py-1.5 2xl:px-5 2xl:py-2">
                  <span className="text-rose-200 font-semibold">Burial: </span>
                  <strong className="font-bold text-white">
                    {janazahAlert.burialLocation}
                  </strong>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Top Persistent Header Bar (Always Visible on TV) */}
        <header className="flex items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/45 px-5 py-3 2xl:px-8 2xl:py-4 backdrop-blur-xl">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="flex h-11 w-11 2xl:h-14 2xl:w-14 shrink-0 items-center justify-center rounded-2xl border border-amber-400/35 bg-amber-400/15 text-amber-300">
              <Compass className="h-6 w-6 2xl:h-8 2xl:w-8" />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-lg lg:text-2xl 2xl:text-4xl font-extrabold tracking-wide text-white">
                {siteConfig.mosqueName}
              </h1>
              <p className="flex items-center gap-1.5 text-xs lg:text-sm 2xl:text-lg text-slate-300">
                <MapPin className="h-4 w-4 text-amber-400 shrink-0" />
                <span className="truncate">
                  {siteConfig.city} ({siteConfig.postcode}) • UK Registered Charity
                  No. {siteConfig.charityNumber}
                </span>
              </p>
            </div>
          </div>

          {/* Right Side: Sunrise, 1st & 2nd Jumu'ah, Live Sync & Controls */}
          <div className="flex items-center gap-2.5 2xl:gap-4 shrink-0">
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 2xl:px-5 2xl:py-2 text-xs lg:text-sm 2xl:text-xl">
              <Sunrise className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-400" />
              <span className="text-slate-300">Sunrise:</span>
              <strong className="font-mono font-bold text-white">
                {displayConfig.sunrise}
              </strong>
            </div>

            <div className="flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-3.5 py-1.5 2xl:px-5 2xl:py-2 text-xs lg:text-sm 2xl:text-xl text-amber-200">
              <Sparkles className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-300" />
              <span>Jumu&apos;ah:</span>
              <strong className="font-mono font-extrabold text-amber-300">
                {displayConfig.jumuah1}
              </strong>
              {displayConfig.jumuah2 && (
                <>
                  <span className="text-amber-300/50">/</span>
                  <strong className="font-mono font-extrabold text-amber-300">
                    {displayConfig.jumuah2}
                  </strong>
                </>
              )}
            </div>

            <span
              title={
                isOnlineSync
                  ? "Synced with Mosque Server (15s)"
                  : "Offline Fallback Mode"
              }
              className={`hidden xl:inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] 2xl:text-sm font-bold ${
                isOnlineSync
                  ? "border-emerald-400/30 bg-emerald-500/15 text-emerald-300"
                  : "border-amber-400/30 bg-amber-500/15 text-amber-200"
              }`}
            >
              {isOnlineSync ? (
                <Wifi className="h-3.5 w-3.5" />
              ) : (
                <WifiOff className="h-3.5 w-3.5" />
              )}
              <span>{isOnlineSync ? "LIVE" : "CACHE"}</span>
            </span>

            {/* Slide Switcher + Fullscreen Controls */}
            <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/50 p-1">
              {displayMode === "auto" && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveSlide(0)}
                    className={`rounded-full px-2.5 py-1 text-xs 2xl:text-sm font-bold transition ${
                      showSalahSlide
                        ? "bg-amber-400 text-slate-950"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Salah
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide(1)}
                    className={`rounded-full px-2.5 py-1 text-xs 2xl:text-sm font-bold transition ${
                      !showSalahSlide
                        ? "bg-amber-400 text-slate-950"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    Notices
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setIsPaused((p) => !p)}
                title={isPaused ? "Resume Auto Loop" : "Pause Auto Loop"}
                className="p-1.5 text-slate-300 hover:text-amber-300"
              >
                {isPaused ? (
                  <Play className="h-4 w-4" />
                ) : (
                  <Pause className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={enterFullscreen}
                title="Toggle Fullscreen (F11)"
                className="p-1.5 text-slate-300 hover:text-amber-300"
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        </header>

        {/* TOP PRIORITY 2: Silent Phone Alert Banner (Manual Override OR 3-Min Pre-Iqamah) */}
        {showSilentBanner && (
          <div className="flex w-full items-center justify-center gap-3 rounded-2xl border border-rose-400/70 bg-rose-600/30 px-6 py-2.5 2xl:py-3.5 text-center shadow-lg animate-pulse">
            <VolumeX className="h-6 w-6 2xl:h-8 2xl:w-8 text-rose-200 shrink-0" />
            <p className="text-sm lg:text-xl 2xl:text-3xl font-extrabold text-white">
              {silentBannerMessage}
            </p>
          </div>
        )}

        {/* MAIN BODY: Switches smoothly between Slide 0 (Salah & Clock) and Slide 1 (Notices & QR) */}
        {showSalahSlide ? (
          <main className="flex min-h-0 flex-1 flex-col justify-between gap-3 2xl:gap-5">
            {/* Center Giant UK Clock & Countdown */}
            <div
              className={`my-auto mx-auto flex w-full max-w-5xl 2xl:max-w-6xl flex-col items-center justify-center rounded-3xl border border-amber-300/25 bg-gradient-to-b from-white/[0.08] to-black/55 px-8 ${
                hasTopAlert ? "py-3.5 2xl:py-6" : "py-6 2xl:py-9"
              } 2xl:px-14 shadow-2xl backdrop-blur-xl`}
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-4 py-1 text-xs lg:text-sm 2xl:text-lg font-bold uppercase tracking-widest text-emerald-200">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-ping" />
                  UK Local Time ({ukData.tzLabel})
                </span>
              </div>

              {/* Extra-Large Distance-Readable Clock */}
              <div
                className="my-1.5 flex items-baseline justify-center gap-2 font-mono tabular-nums leading-none"
                style={{
                  fontSize: hasTopAlert
                    ? "clamp(3.6rem, 7vw, 7.5rem)"
                    : "clamp(4.5rem, 8.2vw, 9rem)",
                }}
              >
                <span className="font-black text-white">{ukData.hours}</span>
                <span className="animate-pulse font-bold text-amber-400">:</span>
                <span className="font-black text-white">{ukData.minutes}</span>
                <span
                  className="ml-2 font-bold text-amber-300"
                  style={{ fontSize: "clamp(1.75rem, 3.2vw, 3.75rem)" }}
                >
                  :{ukData.seconds}
                </span>
              </div>

              {/* Gregorian & Hijri Date */}
              <div className="flex flex-wrap items-center justify-center gap-4 text-sm lg:text-lg 2xl:text-2xl text-slate-100">
                <span className="inline-flex items-center gap-2 font-semibold">
                  <CalendarIcon className="h-5 w-5 text-amber-400" />
                  {ukData.gregorianDate}
                </span>
                {ukData.hijriDate && (
                  <>
                    <span className="text-white/30">•</span>
                    <span className="font-bold text-amber-300">
                      {ukData.hijriDate}
                    </span>
                  </>
                )}
              </div>

              {/* Next Salah Countdown Strip */}
              <div className="mt-3.5 2xl:mt-5 flex w-full max-w-2xl 2xl:max-w-3xl items-center justify-between rounded-2xl border border-amber-400/35 bg-amber-400/15 px-6 py-2.5 2xl:px-8 2xl:py-4">
                <div className="flex items-center gap-3 text-base lg:text-xl 2xl:text-2xl text-amber-100">
                  <Clock className="h-6 w-6 2xl:h-7 2xl:w-7 text-amber-300" />
                  <span>
                    Next:{" "}
                    <strong className="font-black text-white">
                      {salahStatus.nextPrayer.name} {salahStatus.targetLabel}
                    </strong>
                  </span>
                </div>
                <span className="font-mono text-xl lg:text-2xl 2xl:text-4xl font-black tabular-nums text-amber-300">
                  -{salahStatus.countdownText}
                </span>
              </div>
            </div>

            {/* Bottom 5-Waqt Salah Cards */}
            <div className="grid grid-cols-5 gap-3.5 2xl:gap-6">
              {prayerTimes.map((prayer) => {
                const isNext = salahStatus.nextPrayer.id === prayer.id;
                return (
                  <div
                    key={prayer.id}
                    className={`relative rounded-3xl border p-4 2xl:p-6 transition-all ${
                      isNext
                        ? "border-amber-400 bg-gradient-to-b from-amber-400/25 via-emerald-950/70 to-black/80 shadow-[0_0_40px_rgba(251,191,36,0.25)]"
                        : "border-white/15 bg-white/[0.05]"
                    }`}
                  >
                    {isNext && (
                      <span className="absolute right-3.5 top-3.5 rounded-full bg-amber-400 px-3 py-0.5 text-xs 2xl:text-sm font-black uppercase text-slate-950">
                        Next
                      </span>
                    )}

                    <h2
                      className={`text-xl lg:text-2xl 2xl:text-4xl font-extrabold ${
                        isNext ? "text-amber-300" : "text-white"
                      }`}
                    >
                      {prayer.name}
                    </h2>
                    <p className="text-sm lg:text-base 2xl:text-xl text-slate-300">
                      {prayer.arabic}
                    </p>

                    <div className="mt-3 2xl:mt-5 grid grid-cols-2 border-t border-white/15 pt-3 2xl:pt-4">
                      <div>
                        <p className="text-[11px] 2xl:text-sm font-bold uppercase text-slate-400">
                          Adhan
                        </p>
                        <p className="font-mono text-xl lg:text-2xl 2xl:text-4xl font-bold text-slate-100">
                          {prayer.adhan}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-[11px] 2xl:text-sm font-bold uppercase text-amber-300">
                          Iqamah
                        </p>
                        <p
                          className={`font-mono text-2xl lg:text-3xl 2xl:text-5xl font-black ${
                            isNext ? "text-amber-300" : "text-white"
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
          </main>
        ) : (
          /* SLIDE 1: Mosque Live Notice Board + Daily Hadith + Scan-to-Donate QR */
          <main className="grid min-h-0 flex-1 grid-cols-12 gap-5 2xl:gap-8">
            {/* Left 7 Cols: Live Mosque Notice */}
            <div className="col-span-7 flex flex-col justify-between rounded-3xl border border-white/15 bg-gradient-to-br from-white/[0.08] to-[#081511]/95 p-7 2xl:p-11 shadow-2xl">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-4 py-1.5 text-sm 2xl:text-lg font-bold uppercase tracking-wider text-amber-300">
                    <BellRing className="h-5 w-5" />
                    {currentNotice.category}
                  </span>
                  <span className="text-xs 2xl:text-base font-semibold text-slate-400">
                    Notice {safeNoticeIndex + 1} of {announcements.length}
                  </span>
                </div>

                <h2 className="mt-5 text-2xl lg:text-4xl 2xl:text-5xl font-extrabold leading-tight text-white">
                  {currentNotice.title}
                </h2>

                <p className="mt-4 text-base lg:text-xl 2xl:text-3xl leading-relaxed text-slate-200">
                  {currentNotice.body}
                </p>
              </div>

              {/* Hadith Strip inside Left Card */}
              <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-5 2xl:p-7">
                <div className="flex items-center gap-2 text-xs 2xl:text-base font-bold uppercase tracking-wider text-emerald-300">
                  <BookOpenCheck className="h-5 w-5" />
                  <span>Hadith Reminder</span>
                </div>
                <p className="mt-2 text-base lg:text-lg 2xl:text-2xl italic text-white">
                  “Whoever builds a mosque for the sake of Allah, Allah will build
                  for him a house like it in Paradise.” —{" "}
                  <span className="not-italic font-semibold text-amber-300">
                    Sahih al-Bukhari 450
                  </span>
                </p>
              </div>
            </div>

            {/* Right 5 Cols: Giant Scan-to-Donate QR Card + Live Mini Clock */}
            <div className="col-span-5 flex flex-col justify-between rounded-3xl border border-amber-400/30 bg-gradient-to-b from-amber-400/[0.15] via-[#091813] to-[#050b09] p-7 2xl:p-11 text-center shadow-2xl">
              <div className="inline-flex items-center justify-center gap-2 self-center rounded-full border border-amber-400/35 bg-amber-400/15 px-4 py-1.5 text-sm 2xl:text-lg font-bold uppercase tracking-wider text-amber-300">
                <QrCode className="h-5 w-5" />
                <span>Scan to Support Your Mosque</span>
              </div>

              <div className="mx-auto my-3 rounded-3xl bg-white p-4 2xl:p-6 shadow-2xl">
                <img
                  src={siteConfig.qrImageUrl}
                  alt="Scan QR to Donate"
                  className="h-40 w-40 lg:h-48 lg:w-48 2xl:h-60 2xl:w-60 object-contain"
                />
              </div>

              <div>
                <p className="text-lg lg:text-xl 2xl:text-3xl font-extrabold text-white">
                  Apple Pay • Google Pay • UK Card
                </p>
                <p className="mt-1 text-xs lg:text-sm 2xl:text-lg text-slate-300">
                  UK Gift Aid Eligible (+25% at no extra cost) • Sort Code:{" "}
                  <strong className="text-amber-300">
                    {siteConfig.bank.sortCode}
                  </strong>{" "}
                  • Acc:{" "}
                  <strong className="text-amber-300">
                    {siteConfig.bank.accountNumber}
                  </strong>
                </p>
              </div>

              {/* Persistent Mini Time + Next Salah at Bottom of Slide 1 */}
              <div className="mt-3 flex items-center justify-between rounded-2xl border border-white/15 bg-black/50 px-5 py-3 text-sm lg:text-base 2xl:text-xl">
                <span className="font-mono font-extrabold text-white">
                  UK Time: {ukData.hours}:{ukData.minutes}
                </span>
                <span className="font-bold text-amber-300">
                  {salahStatus.nextPrayer.name} {salahStatus.targetLabel}: -
                  {salahStatus.countdownText}
                </span>
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
