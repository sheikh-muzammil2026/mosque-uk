"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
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
import { fetchMosqueConfig } from "@/lib/mosqueDisplayApi";
import useSectionInView from "@/hooks/useSectionInView";

const DEFAULT_PRAYER_TIMES = DEFAULT_DISPLAY_CONFIG.prayerTimes;
const POLL_INTERVAL_MS = 15000;

const MOSQUE_TAGLINES = [
    "A Sanctuary of Peace & Worship",
    "Daily 5-Waqt Congregation",
    "Qur'an & Islamic Education",
    "Serving the UK Muslim Community",
];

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
    mosqueName: initialMosqueName = siteConfig.mosqueName,
    locationText: initialLocationText = siteConfig.locationText,
    heroImageUrl: initialHeroImageUrl = siteConfig.heroImageUrl,
    taglines: initialTaglines = siteConfig.taglines || MOSQUE_TAGLINES,
    prayerTimes: initialPrayerTimes = DEFAULT_PRAYER_TIMES,
    sunriseTime: initialSunriseTime = DEFAULT_DISPLAY_CONFIG.sunrise,
    jumuahTime: initialJumuahTime = DEFAULT_DISPLAY_CONFIG.jumuah1,
    jumuah2Time: initialJumuah2Time = DEFAULT_DISPLAY_CONFIG.jumuah2,
}) {
    const canvasRef = useRef(null);
    const { ref: sectionRef, isInView } = useSectionInView({ initialInView: true });
    const isInViewRef = useRef(isInView);
    const resumeCanvasRef = useRef(null);
    const [now, setNow] = useState(null);
    const [is24Hour, setIs24Hour] = useState(true);
    const [liveConfig, setLiveConfig] = useState({
        mosqueName: initialMosqueName,
        locationText: initialLocationText,
        heroImageUrl: initialHeroImageUrl,
        taglines:
            Array.isArray(initialTaglines) && initialTaglines.length > 0
                ? initialTaglines
                : MOSQUE_TAGLINES,
        prayerTimes: initialPrayerTimes,
        sunrise: initialSunriseTime,
        jumuah1: initialJumuahTime,
        jumuah2: initialJumuah2Time,
    });

    const mosqueName = liveConfig.mosqueName;
    const locationText = liveConfig.locationText;
    const heroImageUrl = liveConfig.heroImageUrl;
    const activeTaglines =
        Array.isArray(liveConfig.taglines) && liveConfig.taglines.length > 0
            ? liveConfig.taglines
            : MOSQUE_TAGLINES;

    // Portfolio-style Typewriter State for Mosque Subtitle in Top Bar
    const [taglineIndex, setTaglineIndex] = useState(0);
    const [typedTagline, setTypedTagline] = useState("");
    const [isDeletingTagline, setIsDeletingTagline] = useState(false);

    useEffect(() => {
        isInViewRef.current = isInView;
        if (isInView && resumeCanvasRef.current) {
            resumeCanvasRef.current();
        }
    }, [isInView]);

    useEffect(() => {
        if (!isInView) return;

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
    }, [typedTagline, isDeletingTagline, taglineIndex, isInView, activeTaglines]);

    const prayerTimes = liveConfig.prayerTimes;
    const sunriseTime = liveConfig.sunrise;
    const jumuahTime = liveConfig.jumuah1;
    const jumuah2Time = liveConfig.jumuah2;

    // 1. 3D Warp-Speed Tunnel + Expanding Sacred Energy Ripples + Shooting Stars Canvas
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const prefersReducedMotion =
            typeof window !== "undefined" &&
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        let animationFrameId = null;
        let width = (canvas.width = canvas.offsetWidth);
        let height = (canvas.height = canvas.offsetHeight);
        let isMobile = window.innerWidth < 768;

        const createStreaks = (count, w, h) =>
            Array.from({ length: count }, () => ({
                x: (Math.random() - 0.5) * w * 1.9,
                y: (Math.random() - 0.5) * h * 1.9,
                z: Math.random() * 1000 + 100,
                prevZ: 1000,
                isBright: Math.random() > 0.6,
            }));

        const createMotes = (count, w, h) =>
            Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: Math.random() * 2 + 0.8,
                vy: -(Math.random() * 0.45 + 0.15),
                vx: (Math.random() - 0.5) * 0.25,
                phase: Math.random() * Math.PI * 2,
            }));

        let streaks = createStreaks(isMobile ? 45 : 130, width, height);
        let motes = createMotes(isMobile ? 14 : 36, width, height);

        const handleResize = () => {
            if (!canvas) return;
            width = canvas.width = canvas.offsetWidth;
            height = canvas.height = canvas.offsetHeight;
            const nextIsMobile = window.innerWidth < 768;
            if (nextIsMobile !== isMobile) {
                isMobile = nextIsMobile;
                streaks = createStreaks(isMobile ? 45 : 130, width, height);
                motes = createMotes(isMobile ? 14 : 36, width, height);
            }
        };
        window.addEventListener("resize", handleResize);

        const ripples = [
            { radius: 60, maxRadius: 520, speed: 0.75 },
            { radius: 290, maxRadius: 520, speed: 0.75 },
        ];

        let shootingStar = null;
        let frameCount = 0;

        const render = () => {
            if (!isInViewRef.current) {
                animationFrameId = null;
                return;
            }

            frameCount += 1;
            ctx.clearRect(0, 0, width, height);

            const cx = width * 0.5;
            const cy = height * 0.44;

            // Subtle 3D Perspective Geometric Grid Floor (skipped on mobile screens)
            if (!isMobile) {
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
            }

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

            if (isInViewRef.current && !prefersReducedMotion) {
                animationFrameId = requestAnimationFrame(render);
            } else {
                animationFrameId = null;
            }
        };

        resumeCanvasRef.current = () => {
            if (animationFrameId === null && isInViewRef.current && !prefersReducedMotion) {
                animationFrameId = requestAnimationFrame(render);
            }
        };

        if (isInViewRef.current) {
            render();
        }

        return () => {
            if (animationFrameId !== null) {
                cancelAnimationFrame(animationFrameId);
            }
            resumeCanvasRef.current = null;
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    // 2. Live 1-Second Clock Tick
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

    // 3. Live sync Salah times, Sunrise, Jumu'ah & Hero Identity from Express API every 15s
    useEffect(() => {
        let active = true;

        const syncDisplay = async () => {
            try {
                const data = await fetchMosqueConfig();
                if (!active) return;
                setLiveConfig((prev) => ({
                    mosqueName: data.identity?.mosqueName || prev.mosqueName,
                    locationText: data.identity?.locationText || prev.locationText,
                    heroImageUrl: data.identity?.heroImageUrl || prev.heroImageUrl,
                    taglines:
                        Array.isArray(data.identity?.taglines) &&
                        data.identity.taglines.length > 0
                            ? data.identity.taglines
                            : prev.taglines,
                    prayerTimes: data.prayerTimes,
                    sunrise: data.sunrise,
                    jumuah1: data.jumuah1,
                    jumuah2: data.jumuah2,
                }));
            } catch {
                // Keep fallback times if API is temporarily unavailable
            }
        };

        syncDisplay();
        const poll = setInterval(syncDisplay, POLL_INTERVAL_MS);
        return () => {
            active = false;
            clearInterval(poll);
        };
    }, []);

    const toggleFullscreen = () => {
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
                progressPct: 35,
            };
        }

        const currentSec = ukData.currentSecondsOfDay;

        for (let i = 0; i < prayerTimes.length; i++) {
            const prayer = prayerTimes[i];
            const iqamahSec = parseTimeToSeconds(prayer.iqamah);
            const adhanSec = parseTimeToSeconds(prayer.adhan);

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
                    progressPct: pct,
                };
            }

            if (currentSec < iqamahSec) {
                const span = Math.max(1, iqamahSec - adhanSec);
                const pct = Math.min(
                    100,
                    Math.max(8, ((currentSec - adhanSec) / span) * 100)
                );
                return {
                    nextPrayer: prayer,
                    countdownText: formatCountdown(iqamahSec - currentSec),
                    targetLabel: "Iqamah",
                    progressPct: pct,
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
            progressPct: 50,
        };
    })();

    return (
        <section
            ref={sectionRef}
            className={`relative min-h-screen xl:h-screen w-full overflow-hidden bg-[#040908] text-white flex flex-col justify-between selection:bg-amber-400/30${!isInView ? " section-paused" : ""}`}
        >
            {/* Multi-Layered 3D, Orbital, Sacred Geometry & Octagonal Bevel Styles */}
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
          will-change: transform;
        }
        .anim-holo-float {
          animation: holoPortalFloat 6.5s ease-in-out infinite;
          will-change: transform;
        }
        .anim-saturn-cw {
          animation: saturnRingSpin 16s linear infinite;
          will-change: transform;
        }
        .anim-saturn-ccw {
          animation: saturnRingCounter 22s linear infinite;
          will-change: transform;
        }
        .anim-star-cw {
          animation: sacredStarSpin 48s linear infinite;
          will-change: transform;
        }
        .anim-star-ccw {
          animation: sacredStarReverse 36s linear infinite;
          will-change: transform;
        }
        .anim-beam {
          animation: beamPulse 4s ease-in-out infinite;
        }
        .anim-shimmer {
          animation: shimmerSweep 3.8s ease-in-out infinite;
          will-change: transform;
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
                    src={heroImageUrl}
                    alt={mosqueName}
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
                className="pointer-events-none absolute top-[44%] left-1/2 -translate-x-1/2 -translate-y-1/2 z-[1] h-[520px] w-[520px] rounded-full bg-amber-400/20 blur-[75px] md:blur-[140px] animate-pulse"
            />

            {/* Top Bar with Portfolio-Style Typewriter Role Animation Under Mosque Name */}
            <div className="anim-enter-1 relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4 pt-4 sm:pt-5">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/15 bg-black/45 px-4 py-3 sm:px-6 backdrop-blur-md md:backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.55)]">
                    <div className="flex items-center gap-3.5">
                        <span className="anim-bob flex h-11 w-11 2xl:h-14 2xl:w-14 items-center justify-center rounded-xl bg-amber-400/15 border border-amber-400/35 text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.25)] shrink-0">
                            <Compass className="h-5 w-5 2xl:h-7 2xl:w-7" />
                        </span>
                        <div>
                            <p className="text-base sm:text-lg 2xl:text-2xl font-extrabold tracking-wide text-white">
                                {mosqueName}
                            </p>

                            {/* Animated Typewriter Subtitle */}
                            <div className="h-5 sm:h-6 2xl:h-7 flex items-center gap-1 text-xs sm:text-sm 2xl:text-base font-bold text-amber-300">
                                <span>{typedTagline}</span>
                                <span className="inline-block w-0.5 h-4 2xl:h-5 bg-amber-400 animate-pulse" />
                            </div>

                            <p className="flex items-center gap-1.5 text-[11px] sm:text-xs 2xl:text-sm text-slate-300/90 mt-0.5">
                                <MapPin className="h-3 w-3 2xl:h-4 2xl:w-4 text-emerald-400 shrink-0" />
                                <span>{locationText}</span>
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 text-xs sm:text-sm 2xl:text-base">
                        <div className="flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 2xl:px-5 2xl:py-2 text-slate-200 transition hover:border-amber-400/30">
                            <Sunrise className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-400" />
                            <span className="text-slate-300">Sunrise:</span>
                            <span className="font-bold tabular-nums text-white">{sunriseTime}</span>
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
                            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 2xl:px-4 2xl:py-2 text-slate-300 transition hover:border-amber-400/40 hover:text-amber-200 active:scale-95"
                        >
                            <Maximize2 className="h-4 w-4" />
                            <span className="text-xs 2xl:text-sm font-medium">Display Mode</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* CENTER SECTION: FRAMELESS FLOATING HOLOGRAPHIC CLOCK STAGE (No heavy card box) */}
            <div className="anim-enter-2 relative z-10 perspective-stage mx-auto flex w-full max-w-[94vw] 2xl:max-w-[1680px] flex-col items-center justify-center px-4 py-3 text-center">
                {/* Counter-Rotating 8-Point Islamic Geometric Star Aura Behind Clock */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute w-[320px] sm:w-[450px] 2xl:w-[600px] h-[320px] sm:h-[450px] 2xl:h-[600px] opacity-25"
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
                    className="pointer-events-none absolute w-[360px] sm:w-[700px] 2xl:w-[960px] h-[360px] sm:h-[700px] 2xl:h-[960px] rounded-full border-[2px] border-amber-300/45 shadow-[0_0_35px_rgba(251,191,36,0.32),inset_0_0_25px_rgba(16,185,129,0.25)] anim-saturn-cw"
                >
                    <span className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-amber-200 shadow-[0_0_18px_5px_#fbbf24]" />
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-emerald-300 shadow-[0_0_14px_4px_#34d399]" />
                </div>

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute w-[310px] sm:w-[600px] 2xl:w-[820px] h-[310px] sm:h-[600px] 2xl:h-[820px] rounded-full border border-dashed border-emerald-400/50 anim-saturn-ccw"
                />

                {/* Rising Holographic Light Beam */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-2 w-[280px] sm:w-[540px] h-[330px] bg-gradient-to-t from-amber-400/25 via-emerald-400/10 to-transparent [clip-path:polygon(18%_100%,82%_100%,100%_0%,0%_0%)] blur-md anim-beam"
                />

                {/* Bismillah Calligraphic Header */}
                <p className="relative z-10 mb-2 text-xs sm:text-sm 2xl:text-lg font-medium tracking-[0.28em] text-amber-300 drop-shadow-[0_0_16px_rgba(251,191,36,0.6)]">
                    بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                </p>

                {/* FRAMELESS FLOATING DIGITAL CLOCK & HORIZON ELEMENTS */}
                <div className="anim-holo-float relative z-10 flex flex-col items-center justify-center w-full max-w-4xl 2xl:max-w-5xl">
                    {/* Top Floating Status & Format Pill */}
                    <div className="mb-2 flex items-center justify-center gap-2.5">
                        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/45 bg-black/55 px-4 py-1 2xl:px-5 2xl:py-1.5 text-xs sm:text-sm 2xl:text-base font-semibold text-emerald-200 backdrop-blur-md md:backdrop-blur-xl shadow-lg">
                            <span className="relative flex h-2.5 w-2.5">
                                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                            </span>
                            <span>UK Local Time ({ukData.tzLabel})</span>
                        </div>

                        <button
                            type="button"
                            onClick={() => setIs24Hour((prev) => !prev)}
                            className="rounded-full border border-amber-300/35 bg-black/55 px-3.5 py-1 2xl:px-4 2xl:py-1.5 text-xs 2xl:text-sm font-bold tracking-wider text-amber-300 backdrop-blur-md md:backdrop-blur-xl transition hover:border-amber-400 hover:bg-amber-400/15 active:scale-95 shadow-lg"
                        >
                            {is24Hour ? "24H" : "12H"}
                        </button>
                    </div>

                    {/* Giant Frameless Floating Digital Clock (High-Contrast Luminous Typography) */}
                    <div
                        className="relative my-1 flex items-baseline justify-center gap-1 sm:gap-2 font-mono tabular-nums leading-none select-none"
                        style={{ fontSize: "clamp(4rem, 8.2vw, 9.2rem)" }}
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
                                    fontSize: "clamp(1.6rem, 3.2vw, 3.8rem)",
                                    textShadow: "0 4px 20px rgba(0, 0, 0, 0.9)",
                                }}
                            >
                                :{ukData.seconds}
                            </span>
                            {!is24Hour && ukData.ampm && (
                                <span className="mt-1.5 rounded-full border border-amber-300/40 bg-black/60 px-2.5 py-0.5 text-xs 2xl:text-base font-extrabold tracking-widest text-amber-200 backdrop-blur-md">
                                    {ukData.ampm}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Luminous Horizon Divider Flanking Gregorian & Hijri Date */}
                    <div className="mt-2 flex w-full items-center justify-center gap-4 px-2">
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
                    <div className="relative overflow-hidden mt-4 w-full max-w-md sm:max-w-xl 2xl:max-w-2xl rounded-full border border-amber-400/45 bg-black/60 px-5 py-2.5 sm:px-7 sm:py-3 backdrop-blur-md md:backdrop-blur-xl shadow-[0_14px_45px_rgba(0,0,0,0.75)]">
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

            {/* Bottom Section: Chamfered Octagonal Shield 5-Waqt Salah Cards */}
            <div className="anim-enter-3 relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4 pb-5 sm:pb-6">
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5 2xl:gap-5">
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
                                    className={`relative h-full w-full octagon-shield-inner overflow-hidden px-5 py-4 2xl:px-7 2xl:py-6 backdrop-blur-md md:backdrop-blur-2xl ${isNext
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
                                            <span className="absolute right-5 top-4 2xl:right-6 2xl:top-5 inline-flex items-center gap-1.5 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] 2xl:text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-md">
                                                <span className="h-1.5 w-1.5 rounded-full bg-slate-950 animate-ping" />
                                                Next
                                            </span>
                                        </>
                                    )}

                                    <div className="pr-14">
                                        <h3
                                            className={`text-lg sm:text-xl 2xl:text-3xl font-extrabold transition-colors ${isNext
                                                    ? "text-amber-300"
                                                    : "text-white group-hover:text-amber-200"
                                                }`}
                                        >
                                            {prayer.name}
                                        </h3>
                                        <p className="text-xs sm:text-sm 2xl:text-lg font-medium text-slate-300">
                                            {prayer.arabic}
                                        </p>
                                    </div>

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
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}