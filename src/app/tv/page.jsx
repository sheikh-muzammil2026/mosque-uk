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
import { siteConfig, DEFAULT_MOSQUE_CONFIG } from "@/config/siteConfig";
import { fetchMosqueConfig } from "@/lib/mosqueDisplayApi";

const POLL_INTERVAL_MS = 15000;

const MOSQUE_TAGLINES = [
  "A Sanctuary of Peace & Worship",
  "Daily 5-Waqt Congregation",
  "Qur'an & Islamic Education",
  "Serving the UK Muslim Community",
];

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
  const canvasRef = useRef(null);
  const [now, setNow] = useState(null);
  const [is24Hour, setIs24Hour] = useState(true);
  const [displayConfig, setDisplayConfig] = useState(DEFAULT_MOSQUE_CONFIG);
  const [isOnlineSync, setIsOnlineSync] = useState(true);
  const [activeSlide, setActiveSlide] = useState(0); // 0 = Salah Screen, 1 = Notice & QR Screen
  const [noticeIndex, setNoticeIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Portfolio-style Typewriter State for Mosque Subtitle in Top Bar
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [typedTagline, setTypedTagline] = useState("");
  const [isDeletingTagline, setIsDeletingTagline] = useState(false);

  const lastReloadTimestampRef = useRef(null);
  const midnightReloadTriggeredRef = useRef(false);

  const identity = displayConfig.identity || DEFAULT_MOSQUE_CONFIG.identity;
  const activeTaglines =
    Array.isArray(identity.taglines) && identity.taglines.length > 0
      ? identity.taglines
      : MOSQUE_TAGLINES;
  const timezone = identity.timezone || siteConfig.timezone;
  const hadith =
    displayConfig.notices?.hadith || DEFAULT_MOSQUE_CONFIG.notices.hadith;
  const donation = displayConfig.donation || DEFAULT_MOSQUE_CONFIG.donation;
  const bankDetails = donation.bank || siteConfig.bank;
  const tvPhone = identity.janazahPhone || identity.phone || siteConfig.phone;

  // 0. Typewriter Subtitle Effect (Matches Hero Section)
  useEffect(() => {
    const fullText = activeTaglines[taglineIndex % activeTaglines.length] || "";
    const speed = isDeletingTagline ? 55 : 95;
    let holdTimer = null;

    const timer = setTimeout(() => {
      if (!isDeletingTagline) {
        const nextText = fullText.substring(0, typedTagline.length + 1);
        setTypedTagline(nextText);
        if (nextText === fullText) {
          holdTimer = setTimeout(() => setIsDeletingTagline(true), 2000);
        }
      } else {
        const nextText = fullText.substring(0, typedTagline.length - 1);
        setTypedTagline(nextText);
        if (nextText === "") {
          setIsDeletingTagline(false);
          setTaglineIndex((prev) => (prev + 1) % activeTaglines.length);
        }
      }
    }, speed);

    return () => {
      clearTimeout(timer);
      if (holdTimer) clearTimeout(holdTimer);
    };
  }, [typedTagline, isDeletingTagline, taglineIndex, activeTaglines]);

  // 1. 3D Warp-Speed Tunnel + Expanding Sacred Energy Ripples + Shooting Stars Canvas (Matches Hero)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", handleResize);

    const numStreaks = 130;
    const streaks = Array.from({ length: numStreaks }, () => ({
      x: (Math.random() - 0.5) * width * 1.9,
      y: (Math.random() - 0.5) * height * 1.9,
      z: Math.random() * 1000 + 100,
      prevZ: 1000,
      isBright: Math.random() > 0.6,
    }));

    const motes = Array.from({ length: 36 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2 + 0.8,
      vy: -(Math.random() * 0.45 + 0.15),
      vx: (Math.random() - 0.5) * 0.25,
      phase: Math.random() * Math.PI * 2,
    }));

    const ripples = [
      { radius: 60, maxRadius: 520, speed: 0.75 },
      { radius: 290, maxRadius: 520, speed: 0.75 },
    ];

    let shootingStar = null;
    let frameCount = 0;

    const render = () => {
      frameCount += 1;
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.44;

      // Subtle 3D Perspective Geometric Grid Floor
      ctx.save();
      ctx.strokeStyle = "rgba(251, 191, 36, 0.12)";
      ctx.lineWidth = 1;

      const horizonY = height * 0.63;
      for (let i = -9; i <= 9; i++) {
        ctx.beginPath();
        ctx.moveTo(cx + i * 40, horizonY);
        ctx.lineTo(cx + i * 225, height);
        ctx.stroke();
      }
      for (let j = 1; j <= 5; j++) {
        const y = horizonY + Math.pow(j / 5, 1.7) * (height - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // Expanding Concentric Golden Energy Ripples
      for (let r = 0; r < ripples.length; r++) {
        const rp = ripples[r];
        rp.radius += rp.speed;
        if (rp.radius > rp.maxRadius) rp.radius = 40;
        const rippleAlpha = (1 - rp.radius / rp.maxRadius) * 0.22;
        ctx.beginPath();
        ctx.arc(cx, cy, rp.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(251, 191, 36, ${rippleAlpha})`;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }

      // 3D Warp-Speed Gold & Emerald Light Streaks
      for (let i = 0; i < streaks.length; i++) {
        const s = streaks[i];
        s.prevZ = s.z;
        s.z -= 6.8;

        if (s.z <= 10) {
          s.x = (Math.random() - 0.5) * width * 1.9;
          s.y = (Math.random() - 0.5) * height * 1.9;
          s.z = 1000;
          s.prevZ = 1000;
        }

        const sx = cx + (s.x / s.z) * 380;
        const sy = cy + (s.y / s.z) * 380;
        const px = cx + (s.x / s.prevZ) * 380;
        const py = cy + (s.y / s.prevZ) * 380;

        const alpha = Math.min(1, (1000 - s.z) / 700);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = s.isBright
          ? `rgba(253, 224, 71, ${alpha * 0.84})`
          : `rgba(52, 211, 153, ${alpha * 0.64})`;
        ctx.lineWidth = s.isBright ? 2.2 : 1.3;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(sx, sy, s.isBright ? 1.9 : 1.1, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(254, 249, 195, ${alpha})`;
        ctx.fill();
      }

      // Floating Upward Golden Ember Motes
      for (let m = 0; m < motes.length; m++) {
        const pt = motes[m];
        pt.y += pt.vy;
        pt.x += pt.vx + Math.sin(frameCount * 0.02 + pt.phase) * 0.18;
        if (pt.y < -10) {
          pt.y = height + 10;
          pt.x = Math.random() * width;
        }
        const twinkle = 0.35 + 0.45 * Math.sin(frameCount * 0.04 + pt.phase);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, pt.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(253, 224, 71, ${twinkle})`;
        ctx.fill();
      }

      // Occasional Shooting Star Across Upper Twilight Sky
      if (!shootingStar && frameCount % 260 === 0) {
        shootingStar = {
          x: Math.random() * width * 0.6,
          y: Math.random() * height * 0.22 + 20,
          vx: 9,
          vy: 3.2,
          life: 1,
        };
      }
      if (shootingStar) {
        ctx.save();
        const grad = ctx.createLinearGradient(
          shootingStar.x,
          shootingStar.y,
          shootingStar.x - shootingStar.vx * 12,
          shootingStar.y - shootingStar.vy * 12
        );
        grad.addColorStop(0, `rgba(254, 249, 195, ${shootingStar.life})`);
        grad.addColorStop(1, "rgba(251, 191, 36, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(shootingStar.x, shootingStar.y);
        ctx.lineTo(
          shootingStar.x - shootingStar.vx * 12,
          shootingStar.y - shootingStar.vy * 12
        );
        ctx.stroke();
        ctx.restore();

        shootingStar.x += shootingStar.vx;
        shootingStar.y += shootingStar.vy;
        shootingStar.life -= 0.022;
        if (shootingStar.life <= 0) shootingStar = null;
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  // 2. Live Clock Tick (Every Second)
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

  // 3. Fetch Initial Config & Poll Express API Every 15 Seconds
  useEffect(() => {
    let mounted = true;

    const syncFromServer = async () => {
      try {
        const fresh = await fetchMosqueConfig();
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

  const prayerTimes = displayConfig.prayerTimes || DEFAULT_MOSQUE_CONFIG.prayerTimes;
  const activeAnnouncements = (displayConfig.announcements || []).filter(
    (item) => item && item.active !== false
  );
  const announcements =
    activeAnnouncements.length > 0
      ? activeAnnouncements
      : DEFAULT_MOSQUE_CONFIG.announcements;
  const tvControl = displayConfig.tvControl || DEFAULT_MOSQUE_CONFIG.tvControl;
  const displayMode = tvControl.displayMode || "auto";
  const janazahAlert = tvControl.janazahAlert || { active: false };

  const safeNoticeIndex =
    announcements.length > 0 ? noticeIndex % announcements.length : 0;

  // 4. Smart Kiosk Slide Rotation (Honors Admin displayMode)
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

  // 5. Daily Rollover Auto-Reload at 00:05:00 UK Local Time (Europe/London)
  useEffect(() => {
    if (!now || midnightReloadTriggeredRef.current) return;
    const ukTimeStr = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(now);

    if (ukTimeStr === "00:05:00") {
      midnightReloadTriggeredRef.current = true;
      window.location.reload();
    }
  }, [now, timezone]);

  const enterFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => { });
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(() => { });
    }
  };

  // UK Local Time (Europe/London)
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
      timeZone: timezone,
      hour12: !is24Hour,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      timeZoneName: "short",
    });

    const parts = partsFormatter.formatToParts(now);
    const getPart = (type) => parts.find((p) => p.type === type)?.value || "";

    const parts24 = new Intl.DateTimeFormat("en-GB", {
      timeZone: timezone,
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
      timeZone: timezone,
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(now);

    let hijriDate = "";
    try {
      hijriDate = new Intl.DateTimeFormat("en-GB-u-ca-islamic-umalqura", {
        timeZone: timezone,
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
  }, [now, is24Hour, timezone]);

  // Next Salah & 3-Minute Pre-Iqamah Alert Calculation
  const salahStatus = (() => {
    if (!now || prayerTimes.length === 0) {
      return {
        nextPrayer: prayerTimes[0] || DEFAULT_DISPLAY_CONFIG.prayerTimes[0],
        countdownText: "--:--:--",
        targetLabel: "Iqamah",
        isIqamahSoon: false,
        progressPct: 35,
      };
    }

    const currentSec = ukData.currentSecondsOfDay;

    for (let i = 0; i < prayerTimes.length; i++) {
      const prayer = prayerTimes[i];
      const adhanSec = parseTimeToSeconds(prayer.adhan);
      const iqamahSec = parseTimeToSeconds(prayer.iqamah);

      if (currentSec < adhanSec) {
        const prevIqamah =
          i > 0 ? parseTimeToSeconds(prayerTimes[i - 1].iqamah) : 0;
        const span = Math.max(1, adhanSec - prevIqamah);
        const pct = Math.min(
          100,
          Math.max(5, ((currentSec - prevIqamah) / span) * 100)
        );
        return {
          nextPrayer: prayer,
          countdownText: formatCountdown(adhanSec - currentSec),
          targetLabel: "Adhan",
          isIqamahSoon: false,
          progressPct: pct,
        };
      }

      if (currentSec < iqamahSec) {
        const diff = iqamahSec - currentSec;
        const span = Math.max(1, iqamahSec - adhanSec);
        const pct = Math.min(
          100,
          Math.max(8, ((currentSec - adhanSec) / span) * 100)
        );
        return {
          nextPrayer: prayer,
          countdownText: formatCountdown(diff),
          targetLabel: "Iqamah",
          isIqamahSoon: diff <= 180,
          progressPct: pct,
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
      progressPct: 50,
    };
  })();

  const showJanazahBanner = Boolean(janazahAlert?.active);
  const showSilentBanner =
    Boolean(tvControl.forceSilentAlert) || salahStatus.isIqamahSoon;
  const silentBannerMessage = salahStatus.isIqamahSoon
    ? `${salahStatus.nextPrayer.name} Iqamah Starting Soon — ${tvControl.silentAlertText ||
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
    <div className="relative h-screen w-screen overflow-hidden bg-[#040908] text-white flex flex-col justify-between p-4 lg:p-5 2xl:p-7 select-none selection:bg-amber-400/30">
      {/* Exact Hero Section 3D Perspective, Orbital, Sacred Geometry & Octagonal Bevel Styles */}
      <style jsx>{`
        .perspective-stage {
          perspective: 1400px;
        }
        .preserve-3d {
          transform-style: preserve-3d;
        }
        .octagon-shield-outer {
          clip-path: polygon(
            18px 0%,
            calc(100% - 18px) 0%,
            100% 18px,
            100% calc(100% - 18px),
            calc(100% - 18px) 100%,
            18px 100%,
            0% calc(100% - 18px),
            0% 18px
          );
        }
        .octagon-shield-inner {
          clip-path: polygon(
            17px 0%,
            calc(100% - 17px) 0%,
            100% 17px,
            100% calc(100% - 17px),
            calc(100% - 17px) 100%,
            17px 100%,
            0% calc(100% - 17px),
            0% 17px
          );
        }
        @keyframes bgSlowKenBurns {
          0%, 100% {
            transform: scale(1.02) translate(0px, 0px);
          }
          50% {
            transform: scale(1.07) translate(-8px, -6px);
          }
        }
        @keyframes holoPortalFloat {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
          }
        }
        @keyframes saturnRingSpin {
          0% {
            transform: rotateX(75deg) rotateY(-12deg) rotateZ(0deg);
          }
          100% {
            transform: rotateX(75deg) rotateY(-12deg) rotateZ(360deg);
          }
        }
        @keyframes saturnRingCounter {
          0% {
            transform: rotateX(75deg) rotateY(12deg) rotateZ(360deg);
          }
          100% {
            transform: rotateX(75deg) rotateY(12deg) rotateZ(0deg);
          }
        }
        @keyframes sacredStarSpin {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes sacredStarReverse {
          0% {
            transform: rotate(360deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }
        @keyframes beamPulse {
          0%, 100% {
            opacity: 0.42;
            transform: scaleY(0.96);
          }
          50% {
            opacity: 0.88;
            transform: scaleY(1.05);
          }
        }
        @keyframes shimmerSweep {
          0% {
            transform: translateX(-150%) skewX(-20deg);
          }
          55%, 100% {
            transform: translateX(280%) skewX(-20deg);
          }
        }
        @keyframes badgeBob {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-6px);
          }
        }
        @keyframes digitTick {
          0% {
            opacity: 0.45;
            transform: translateY(5px) scale(0.96);
          }
          100% {
            opacity: 1;
            transform: translateY(0px) scale(1);
          }
        }
        @keyframes enterFadeUp {
          0% {
            opacity: 0;
            transform: translateY(18px);
          }
          100% {
            opacity: 1;
            transform: translateY(0px);
          }
        }

        .anim-bg-kenburns {
          animation: bgSlowKenBurns 24s ease-in-out infinite;
        }
        .anim-holo-float {
          animation: holoPortalFloat 6.5s ease-in-out infinite;
        }
        .anim-saturn-cw {
          animation: saturnRingSpin 16s linear infinite;
        }
        .anim-saturn-ccw {
          animation: saturnRingCounter 22s linear infinite;
        }
        .anim-star-cw {
          animation: sacredStarSpin 48s linear infinite;
        }
        .anim-star-ccw {
          animation: sacredStarReverse 36s linear infinite;
        }
        .anim-beam {
          animation: beamPulse 4s ease-in-out infinite;
        }
        .anim-shimmer {
          animation: shimmerSweep 3.8s ease-in-out infinite;
        }
        .anim-bob {
          animation: badgeBob 4.5s ease-in-out infinite;
        }
        .anim-digit-tick {
          animation: digitTick 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .anim-enter-1 {
          animation: enterFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .anim-enter-2 {
          opacity: 0;
          animation: enterFadeUp 0.7s cubic-bezier(0.16, 1, 0.3, 1) 0.12s forwards;
        }
        .anim-enter-3 {
          opacity: 0;
          animation: enterFadeUp 0.75s cubic-bezier(0.16, 1, 0.3, 1) 0.24s forwards;
        }
      `}</style>

      {/* Full-Bleed Large Mosque Background Image with Subtle Ken Burns Motion */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={identity.heroImageUrl || siteConfig.heroImageUrl}
          alt={identity.mosqueName}
          className="anim-bg-kenburns h-full w-full object-cover object-center"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(4, 9, 8, 0.78) 0%, rgba(6, 18, 14, 0.54) 45%, rgba(4, 9, 8, 0.96) 100%)",
          }}
        />
      </div>

      {/* LIVE 3D WARP-SPEED TUNNEL, ENERGY RIPPLES & SHOOTING STARS CANVAS */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] w-full h-full"
      />

      {/* Ambient Radial Core Glow Behind Floating Clock */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] h-[520px] w-[520px] rounded-full bg-amber-400/20 blur-[140px] animate-pulse"
      />

      {/* Centered Fluid Container Scaled for 36"+ Hall TVs */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-[94vw] 2xl:max-w-[1760px] flex-col justify-between gap-2.5 2xl:gap-4">
        {/* TOP PRIORITY 1: Urgent Janazah TV Alert Override */}
        {showJanazahBanner && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-rose-400 bg-gradient-to-r from-rose-900/95 via-rose-800/95 to-red-950/95 px-5 py-2.5 2xl:px-8 2xl:py-3.5 shadow-[0_0_40px_rgba(244,63,94,0.4)]">
            <div className="flex items-center gap-3 2xl:gap-4">
              <span className="flex h-10 w-10 2xl:h-13 2xl:w-13 shrink-0 items-center justify-center rounded-xl bg-rose-400/25 text-amber-300">
                <AlertTriangle className="h-6 w-6 2xl:h-7 2xl:w-7" />
              </span>
              <div>
                <p className="text-xs lg:text-sm 2xl:text-base font-black uppercase tracking-[0.18em] text-amber-300">
                  Inna Lillahi Wa Inna Ilayhi Raji&apos;un • Urgent Janazah Notice
                </p>
                <p className="text-base lg:text-xl 2xl:text-3xl font-extrabold text-white leading-tight">
                  {janazahAlert.deceasedName || "Community Member (Rahimahullah)"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 2xl:gap-6 text-sm lg:text-base 2xl:text-xl">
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

        {/* Top Persistent Header Bar (Exact Hero Top Bar with Typewriter Subtitle) */}
        <header className="anim-enter-1 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/45 px-4 py-3 sm:px-6 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
          <div className="flex items-center gap-3.5 min-w-0">
            <span className="anim-bob flex h-11 w-11 2xl:h-14 2xl:w-14 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.25)] shrink-0">
              <Compass className="h-5 w-5 2xl:h-7 2xl:w-7" />
            </span>
            <div className="min-w-0">
              <h1 className="truncate text-base sm:text-lg 2xl:text-2xl font-extrabold tracking-wide text-white">
                {identity.mosqueName}
              </h1>

              {/* Animated Typewriter Subtitle */}
              <div className="h-5 sm:h-6 2xl:h-7 flex items-center gap-1 text-xs sm:text-sm 2xl:text-base font-bold text-amber-300">
                <span>{typedTagline}</span>
                <span className="inline-block w-0.5 h-4 2xl:h-5 bg-amber-400 animate-pulse" />
              </div>

              <p className="flex items-center gap-1.5 text-[11px] sm:text-xs 2xl:text-sm text-slate-300/90 mt-0.5">
                <MapPin className="h-3 w-3 2xl:h-4 2xl:w-4 text-emerald-400 shrink-0" />
                <span className="truncate">
                  {identity.locationText} • Charity No. {identity.charityNumber}
                </span>
              </p>
            </div>
          </div>

          {/* Right Side: Sunrise, 1st & 2nd Jumu'ah, Live Sync & Kiosk Controls */}
          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5 text-xs sm:text-sm 2xl:text-base shrink-0">
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 2xl:px-5 2xl:py-2 text-slate-200 transition hover:border-amber-400/30">
              <Sunrise className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-400" />
              <span className="text-slate-300">Sunrise:</span>
              <span className="font-bold tabular-nums text-white">
                {displayConfig.sunrise}
              </span>
            </div>

            <div className="relative overflow-hidden flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-3.5 py-1.5 2xl:px-5 2xl:py-2 text-amber-200">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 w-12 bg-gradient-to-r from-transparent via-amber-200/35 to-transparent anim-shimmer"
              />
              <Sparkles
                className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-300 animate-spin"
                style={{ animationDuration: "10s" }}
              />
              <span>Jumu&apos;ah:</span>
              <span className="font-extrabold tabular-nums text-amber-300">
                {displayConfig.jumuah1}
              </span>
              {displayConfig.jumuah2 && (
                <>
                  <span className="text-amber-300/50">/</span>
                  <span className="font-extrabold tabular-nums text-amber-300">
                    {displayConfig.jumuah2}
                  </span>
                </>
              )}
            </div>

            <span
              title={
                isOnlineSync
                  ? "Synced with Mosque Server (15s)"
                  : "Offline Fallback Mode"
              }
              className={`hidden xl:inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-[11px] 2xl:text-sm font-bold ${isOnlineSync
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
            <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/50 p-1">
              {displayMode === "auto" && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveSlide(0)}
                    className={`rounded-full px-2.5 py-1 text-xs 2xl:text-sm font-bold transition ${showSalahSlide
                        ? "bg-amber-400 text-slate-950"
                        : "text-slate-300 hover:text-white"
                      }`}
                  >
                    Salah
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide(1)}
                    className={`rounded-full px-2.5 py-1 text-xs 2xl:text-sm font-bold transition ${!showSalahSlide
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
          <div className="flex w-full items-center justify-center gap-3 rounded-2xl border border-rose-400/70 bg-rose-600/30 px-6 py-2 2xl:py-3 text-center shadow-lg animate-pulse backdrop-blur-md">
            <VolumeX className="h-5 w-5 2xl:h-7 2xl:w-7 text-rose-200 shrink-0" />
            <p className="text-sm lg:text-lg 2xl:text-2xl font-extrabold text-white">
              {silentBannerMessage}
            </p>
          </div>
        )}

        {/* MAIN BODY: Switches smoothly between Slide 0 (Hero-Style Frameless Clock + Octagonal Salah Shields) and Slide 1 (Notices & QR) */}
        {showSalahSlide ? (
          <main className="flex min-h-0 flex-1 flex-col justify-between">
            {/* CENTER SECTION: FRAMELESS FLOATING HOLOGRAPHIC CLOCK STAGE (Exact Hero Design) */}
            <div className="anim-enter-2 relative my-auto perspective-stage mx-auto flex w-full max-w-[94vw] 2xl:max-w-[1680px] flex-col items-center justify-center px-4 py-1 text-center">
              {/* Counter-Rotating 8-Point Islamic Geometric Star Aura Behind Clock */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[300px] sm:w-[430px] 2xl:w-[580px] h-[300px] sm:h-[430px] 2xl:h-[580px] opacity-25"
              >
                <div className="anim-star-cw absolute inset-4 rounded-full border border-amber-300/50" />
                <div
                  className="anim-star-ccw absolute inset-4 rounded-3xl border border-emerald-300/50"
                  style={{ transform: "rotate(45deg)" }}
                />
              </div>

              {/* 3D Saturn-Style Orbital Energy Rings Around the Floating Clock */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[340px] sm:w-[680px] 2xl:w-[940px] h-[340px] sm:h-[680px] 2xl:h-[940px] rounded-full border-[2px] border-amber-300/45 shadow-[0_0_35px_rgba(251,191,36,0.32),inset_0_0_25px_rgba(16,185,129,0.25)] anim-saturn-cw"
              >
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-amber-200 shadow-[0_0_18px_5px_#fbbf24]" />
                <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-emerald-300 shadow-[0_0_14px_4px_#34d399]" />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute w-[290px] sm:w-[580px] 2xl:w-[800px] h-[290px] sm:h-[580px] 2xl:h-[800px] rounded-full border border-dashed border-emerald-400/50 anim-saturn-ccw"
              />

              {/* Rising Holographic Light Beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 w-[260px] sm:w-[520px] h-[310px] bg-gradient-to-t from-amber-400/25 via-emerald-400/10 to-transparent [clip-path:polygon(18%_100%,82%_100%,100%_0%,0%_0%)] blur-md anim-beam"
              />

              {/* Bismillah Calligraphic Header */}
              <p className="relative z-10 mb-1.5 text-xs sm:text-sm 2xl:text-lg font-medium tracking-[0.28em] text-amber-300 drop-shadow-[0_0_16px_rgba(251,191,36,0.6)]">
                بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
              </p>

              {/* FRAMELESS FLOATING DIGITAL CLOCK & HORIZON ELEMENTS */}
              <div className="anim-holo-float relative z-10 flex flex-col items-center justify-center w-full max-w-4xl 2xl:max-w-5xl">
                {/* Top Floating Status & Format Pill */}
                <div className="mb-1.5 flex items-center justify-center gap-2.5">
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-black/55 px-4 py-1 2xl:px-5 2xl:py-1.5 text-xs sm:text-sm 2xl:text-base font-semibold text-emerald-200 backdrop-blur-xl shadow-lg">
                    <span className="relative flex h-2.5 w-2.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                    </span>
                    <span>UK Local Time ({ukData.tzLabel})</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIs24Hour((prev) => !prev)}
                    className="rounded-full border border-amber-300/35 bg-black/55 px-3.5 py-1 2xl:px-4 2xl:py-1.5 text-xs 2xl:text-sm font-bold tracking-wider text-amber-300 backdrop-blur-xl transition hover:border-amber-400 hover:bg-amber-400/15 active:scale-95 shadow-lg"
                  >
                    {is24Hour ? "24H" : "12H"}
                  </button>
                </div>

                {/* Giant Frameless Floating Digital Clock */}
                <div
                  className="relative my-0.5 flex items-baseline justify-center gap-1 sm:gap-2 font-mono tabular-nums leading-none"
                  style={{
                    fontSize: hasTopAlert
                      ? "clamp(3.4rem, 6.8vw, 7.6rem)"
                      : "clamp(4rem, 8vw, 9rem)",
                  }}
                >
                  <span
                    className="font-black tracking-tight text-white"
                    style={{
                      textShadow:
                        "0 8px 32px rgba(0, 0, 0, 0.85), 0 0 40px rgba(251, 191, 36, 0.25)",
                    }}
                  >
                    {ukData.hours}
                  </span>
                  <span
                    className="animate-pulse font-bold text-amber-400"
                    style={{
                      textShadow: "0 0 28px rgba(251, 191, 36, 0.75)",
                    }}
                  >
                    :
                  </span>
                  <span
                    className="font-black tracking-tight text-white"
                    style={{
                      textShadow:
                        "0 8px 32px rgba(0, 0, 0, 0.85), 0 0 40px rgba(251, 191, 36, 0.25)",
                    }}
                  >
                    {ukData.minutes}
                  </span>
                  <div className="ml-2 flex flex-col items-start justify-center">
                    <span
                      key={ukData.seconds}
                      className="anim-digit-tick inline-block font-extrabold text-amber-300 leading-none"
                      style={{
                        fontSize: hasTopAlert
                          ? "clamp(1.45rem, 2.8vw, 3.2rem)"
                          : "clamp(1.6rem, 3.2vw, 3.8rem)",
                        textShadow: "0 4px 20px rgba(0, 0, 0, 0.9)",
                      }}
                    >
                      :{ukData.seconds}
                    </span>
                    {!is24Hour && ukData.ampm && (
                      <span className="mt-1 rounded-full border border-amber-300/40 bg-black/60 px-2.5 py-0.5 text-xs 2xl:text-base font-extrabold tracking-widest text-amber-200 backdrop-blur-md">
                        {ukData.ampm}
                      </span>
                    )}
                  </div>
                </div>

                {/* Luminous Horizon Divider Flanking Gregorian & Hijri Date */}
                <div className="mt-1.5 flex w-full items-center justify-center gap-4 px-2">
                  <span className="hidden sm:block h-[1px] flex-1 max-w-[160px] bg-gradient-to-r from-transparent via-amber-400/60 to-amber-300" />
                  <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-base 2xl:text-xl font-semibold text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                    <span className="inline-flex items-center gap-2">
                      <CalendarIcon className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-400" />
                      {ukData.gregorianDate}
                    </span>
                    {ukData.hijriDate && (
                      <>
                        <span className="text-amber-400/60">•</span>
                        <span className="font-bold text-amber-300">
                          {ukData.hijriDate}
                        </span>
                      </>
                    )}
                  </div>
                  <span className="hidden sm:block h-[1px] flex-1 max-w-[160px] bg-gradient-to-l from-transparent via-amber-400/60 to-amber-300" />
                </div>

                {/* Sleek Floating Next-Salah Countdown Pill */}
                <div className="relative overflow-hidden mt-3 w-full max-w-md sm:max-w-xl 2xl:max-w-2xl rounded-full border border-amber-400/45 bg-black/60 px-5 py-2 sm:px-7 sm:py-2.5 backdrop-blur-xl shadow-[0_14px_45px_rgba(0,0,0,0.75)]">
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-0 bg-gradient-to-r from-amber-400/25 to-emerald-400/15 transition-all duration-1000"
                    style={{ width: `${salahStatus.progressPct}%` }}
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-amber-200/30 to-transparent anim-shimmer"
                  />
                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-xs sm:text-base 2xl:text-xl text-amber-100">
                      <Clock className="h-4 w-4 sm:h-5 sm:w-5 2xl:h-6 2xl:w-6 text-amber-300 shrink-0 animate-pulse" />
                      <span>
                        Next:{" "}
                        <strong className="font-extrabold text-white">
                          {salahStatus.nextPrayer.name} {salahStatus.targetLabel}
                        </strong>
                      </span>
                    </div>
                    <span className="font-mono text-sm sm:text-xl 2xl:text-3xl font-extrabold tabular-nums text-amber-300">
                      -{salahStatus.countdownText}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Section: Chamfered Octagonal Shield 5-Waqt Salah Cards (Exact Hero Design) */}
            <div className="anim-enter-3 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5 2xl:gap-5">
              {prayerTimes.map((prayer) => {
                const isNext = salahStatus.nextPrayer.id === prayer.id;

                return (
                  <div
                    key={prayer.id}
                    className={`group relative p-[1.5px] octagon-shield-outer transition-all duration-300 ${isNext
                        ? "bg-gradient-to-br from-amber-300 via-amber-500 to-emerald-400 shadow-[0_0_40px_rgba(251,191,36,0.3)] -translate-y-1.5"
                        : "bg-gradient-to-br from-white/25 via-white/10 to-emerald-500/25 hover:-translate-y-0.5 hover:from-amber-400/60 hover:to-emerald-400/40"
                      }`}
                  >
                    <div
                      className={`relative h-full w-full octagon-shield-inner overflow-hidden px-5 py-3.5 2xl:px-7 2xl:py-5 backdrop-blur-2xl ${isNext
                          ? "bg-gradient-to-b from-[#17352a]/95 via-[#091813]/95 to-[#050c0a]/98"
                          : "bg-[#06110e]/92 group-hover:bg-[#081713]/95"
                        }`}
                    >
                      {isNext && (
                        <>
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 w-16 bg-gradient-to-r from-transparent via-amber-200/25 to-transparent anim-shimmer"
                          />
                          <span className="absolute right-5 top-3.5 2xl:right-6 2xl:top-4.5 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] 2xl:text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-md">
                            <span className="h-1.5 w-1.5 rounded-full bg-slate-950 animate-ping" />
                            Next
                          </span>
                        </>
                      )}

                      <div className="pr-14">
                        <h2
                          className={`text-lg sm:text-xl 2xl:text-3xl font-extrabold transition-colors ${isNext
                              ? "text-amber-300"
                              : "text-white group-hover:text-amber-200"
                            }`}
                        >
                          {prayer.name}
                        </h2>
                        <p className="text-xs sm:text-sm 2xl:text-lg font-medium text-slate-300">
                          {prayer.arabic}
                        </p>
                      </div>

                      <div className="mt-2.5 2xl:mt-4 grid grid-cols-2 gap-2 border-t border-white/15 pt-2.5 2xl:pt-4">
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
                  </div>
                );
              })}
            </div>
          </main>
        ) : (
          /* SLIDE 1: Mosque Live Notice Board + Arabic/English Hadith + Scan-to-Donate QR */
          <main className="anim-enter-2 grid min-h-0 flex-1 grid-cols-12 gap-5 2xl:gap-8">
            {/* Left 7 Cols: Live Mosque Notice + Arabic & English Hadith */}
            <div className="col-span-7 p-[1.5px] octagon-shield-outer bg-gradient-to-br from-white/25 via-white/10 to-emerald-500/25 shadow-2xl">
              <div className="relative flex h-full w-full octagon-shield-inner flex-col justify-between bg-[#06110e]/92 p-7 2xl:p-11 backdrop-blur-2xl">
                {/* Top Auto-Slide Progress Bar */}
                <div className="absolute inset-x-0 top-0 h-1 bg-white/10">
                  <div
                    key={`${safeNoticeIndex}-${isPaused}`}
                    className="h-full bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400"
                    style={{
                      width: isPaused ? "100%" : "100%",
                      transition: isPaused ? "none" : "width 12s linear",
                    }}
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-400/15 px-4 py-1.5 text-sm 2xl:text-lg font-bold uppercase tracking-wider text-amber-300">
                      <BellRing className="h-5 w-5 animate-pulse" />
                      {currentNotice.category}
                    </span>

                    {/* Notice Counter + Clickable Dots */}
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        {announcements.map((item, idx) => (
                          <button
                            key={item.id || idx}
                            type="button"
                            onClick={() => setNoticeIndex(idx)}
                            aria-label={`Notice ${idx + 1}`}
                            className={`h-2 rounded-full transition-all ${idx === safeNoticeIndex
                                ? "w-7 bg-amber-400"
                                : "w-2 bg-white/25 hover:bg-white/50"
                              }`}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-xs 2xl:text-base font-bold text-slate-400">
                        0{safeNoticeIndex + 1} / 0{announcements.length}
                      </span>
                    </div>
                  </div>

                  <h2 className="mt-5 text-2xl lg:text-4xl 2xl:text-5xl font-extrabold leading-tight text-white">
                    {currentNotice.title}
                  </h2>

                  <p className="mt-4 text-base lg:text-xl 2xl:text-3xl leading-relaxed text-slate-200">
                    {currentNotice.description || currentNotice.body}
                  </p>
                </div>

                {/* Arabic + English Hadith Strip inside Left Shield */}
                <div className="rounded-2xl border border-emerald-400/25 bg-emerald-500/10 p-5 2xl:p-7">
                  <div className="flex items-center justify-between gap-2 text-xs 2xl:text-base font-bold uppercase tracking-wider text-emerald-300">
                    <span className="inline-flex items-center gap-2">
                      <BookOpenCheck className="h-5 w-5" />
                      <span>Hadith Reminder</span>
                    </span>
                    <span className="text-amber-300">
                      {hadith.reference}
                    </span>
                  </div>

                  <p
                    dir="rtl"
                    lang="ar"
                    className="mt-2.5 text-right font-serif text-xl lg:text-2xl 2xl:text-3xl leading-relaxed text-amber-200"
                  >
                    {hadith.arabic}
                  </p>

                  <p className="mt-2 text-sm lg:text-lg 2xl:text-xl italic text-white">
                    “{hadith.english}”
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Octagonal Shield Scan-to-Donate QR Card + Helpline + Live Mini Clock */}
            <div className="col-span-5 p-[1.5px] octagon-shield-outer bg-gradient-to-br from-amber-300/70 via-amber-500/30 to-emerald-400/50 shadow-2xl">
              <div className="flex h-full w-full octagon-shield-inner flex-col justify-between bg-gradient-to-b from-[#132c23]/95 via-[#081611]/95 to-[#040a08]/98 p-7 2xl:p-11 text-center backdrop-blur-2xl">
                <div className="inline-flex items-center justify-center gap-2 self-center rounded-full border border-amber-400/35 bg-amber-400/15 px-4 py-1.5 text-sm 2xl:text-lg font-bold uppercase tracking-wider text-amber-300">
                  <QrCode className="h-5 w-5" />
                  <span>Scan to Support Your Mosque</span>
                </div>

                <div className="mx-auto my-2 rounded-3xl border-2 border-amber-300/60 bg-white p-4 2xl:p-6 shadow-[0_0_35px_rgba(251,191,36,0.25)]">
                  <img
                    src={donation.qrImageUrl || siteConfig.qrImageUrl}
                    alt="Scan QR to Donate"
                    className="h-36 w-36 lg:h-44 lg:w-44 2xl:h-56 2xl:w-56 object-contain"
                  />
                </div>

                <div className="space-y-1.5">
                  <p className="text-lg lg:text-xl 2xl:text-3xl font-extrabold text-white">
                    Apple Pay • Google Pay • UK Card
                  </p>
                  <p className="text-xs lg:text-sm 2xl:text-lg text-slate-300">
                    Gift Aid Eligible (+25%) • Sort Code:{" "}
                    <strong className="text-amber-300">
                      {bankDetails.sortCode}
                    </strong>{" "}
                    • Acc:{" "}
                    <strong className="text-amber-300">
                      {bankDetails.accountNumber}
                    </strong>
                  </p>
                  {tvPhone && (
                    <p className="text-xs lg:text-sm 2xl:text-base font-semibold text-emerald-300">
                      Mosque Office &amp; Janazah 24/7:{" "}
                      <strong className="font-mono text-white">
                        {tvPhone}
                      </strong>
                    </p>
                  )}
                </div>

                {/* Persistent Mini Time + Next Salah at Bottom of Slide 1 */}
                <div className="mt-2 flex items-center justify-between rounded-full border border-white/15 bg-black/50 px-5 py-3 text-sm lg:text-base 2xl:text-xl">
                  <span className="font-mono font-extrabold text-white">
                    UK Time: {ukData.hours}:{ukData.minutes}:{ukData.seconds}
                  </span>
                  <span className="font-bold text-amber-300">
                    {salahStatus.nextPrayer.name} {salahStatus.targetLabel}: -
                    {salahStatus.countdownText}
                  </span>
                </div>
              </div>
            </div>
          </main>
        )}
      </div>
    </div>
  );
}