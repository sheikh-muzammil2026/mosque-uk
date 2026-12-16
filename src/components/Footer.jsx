"use client";

import React, { useState, useEffect } from "react";
import {
    MapPin,
    Car,
    Train,
    Accessibility,
    Copy,
    Check,
    Phone,
    Mail,
    Clock,
    Compass,
    ExternalLink,
    AlertTriangle,
    ChevronRight,
    ArrowUp,
    MessageCircle,
    Sparkles,
    ShieldCheck,
} from "lucide-react";
import useSectionInView from "@/hooks/useSectionInView";

const EMBER_MOTES = [
    { left: "8%", delay: "0s", duration: "9s", size: "w-1.5 h-1.5" },
    { left: "18%", delay: "2.2s", duration: "11s", size: "w-1 h-1" },
    { left: "29%", delay: "4s", duration: "10s", size: "w-1.5 h-1.5" },
    { left: "41%", delay: "1.5s", duration: "12s", size: "w-1 h-1" },
    { left: "53%", delay: "3.1s", duration: "9.5s", size: "w-1.5 h-1.5" },
    { left: "64%", delay: "0.8s", duration: "11.5s", size: "w-1 h-1" },
    { left: "75%", delay: "2.7s", duration: "10.5s", size: "w-1.5 h-1.5" },
    { left: "86%", delay: "4.5s", duration: "9s", size: "w-1 h-1" },
    { left: "93%", delay: "1.1s", duration: "12.5s", size: "w-1.5 h-1.5" },
];

const DEFAULT_QUICK_LINKS = [
    { label: "Daily Salah Timetable", href: "#" },
    { label: "Live Mosque Announcements", href: "#announcements" },
    { label: "Madrasah & Nikah Services", href: "#services" },
    { label: "Donate & Gift Aid", href: "#donate" },
    { label: "Committee Login", href: "/dashboard/tv-control" },
];

const DEFAULT_POLICY_LINKS = [
    { label: "Safeguarding Policy", href: "#safeguarding" },
    { label: "Privacy & GDPR", href: "#privacy" },
    { label: "Monthly Salah PDF", href: "#monthly-timetable" },
];

export default function MosqueLocationAndFooter({
    mosqueName = "Al-Noor Grand Mosque & Islamic Centre",
    streetAddress = "142 Whitechapel High Street",
    city = "London",
    postcode = "E1 7PT",
    phone = "020 7946 0821",
    email = "info@alnoor-mosque.org.uk",
    charityNumber = "1184920",
    parkingNoticeTitle = "Jumu'ah & Taraweeh Parking Etiquette",
    parkingNoticeBody = "Please do not block neighbours' driveways, double yellow lines, or bus lanes. Respecting our neighbours is part of our Islamic character.",
    carParkTitle = "Mosque Rear Car Park",
    carParkDetails = "45 spaces available • Free for worshippers during Salah",
    transitTitle = "Public Transport",
    transitDetails = "4 mins walk from Underground & High Street Bus Stops",
    accessibilityDetails = "Step-free ground floor entrance, lift access to all floors, accessible Wudu facilities, and dedicated Blue Badge bays.",
    openingHours = "Open daily from 30 minutes before Fajr until 30 minutes after Isha Jama'ah. Separate Sisters' Wudu & Prayer Hall.",
    googleMapsEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.823934406152!2d-0.0725!3d51.5155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMwJzU1LjgiTiAwwrAwNCcyMS4wIlc!5e0!3m2!1sen!2suk!4v1700000000000",
    directionsUrl = "https://maps.google.com/?q=E1+7PT",
    whatsappUrl = "https://wa.me/442079460821",
    quickLinks = DEFAULT_QUICK_LINKS,
    policyLinks = DEFAULT_POLICY_LINKS,
}) {
    const activeQuickLinks =
        Array.isArray(quickLinks) && quickLinks.length > 0
            ? quickLinks
            : DEFAULT_QUICK_LINKS;
    const activePolicyLinks =
        Array.isArray(policyLinks) && policyLinks.length > 0
            ? policyLinks
            : DEFAULT_POLICY_LINKS;
    const { ref: sectionRef, isInView } = useSectionInView();
    const [copiedField, setCopiedField] = useState("");
    const [currentYear, setCurrentYear] = useState(2026);

    useEffect(() => {
        const timer = setTimeout(() => setCurrentYear(new Date().getFullYear()), 0);
        return () => clearTimeout(timer);
    }, []);

    const handleCopy = (field, value) => {
        navigator.clipboard.writeText(value);
        setCopiedField(field);
        setTimeout(() => setCopiedField(""), 2000);
    };

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer
            ref={sectionRef}
            id="visit-us"
            className={`relative w-full overflow-hidden bg-[#040907] pt-16 sm:pt-24 2xl:pt-28 text-white${!isInView ? " section-paused" : ""}`}
        >
            {/* Custom Footer Animations & Chamfered Octagon Geometry */}
            <style jsx>{`
        .footer-octagon-outer {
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
        .footer-octagon-inner {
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
        @keyframes borderBeamSweep {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(350%);
          }
        }
        @keyframes starRotateSlow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes emberFloatUp {
          0% {
            transform: translateY(30px) scale(0.7);
            opacity: 0;
          }
          25% {
            opacity: 0.75;
          }
          80% {
            opacity: 0.45;
          }
          100% {
            transform: translateY(-340px) scale(1.1);
            opacity: 0;
          }
        }
        @keyframes ambientBreathe {
          0%, 100% {
            transform: scale(1);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.12);
            opacity: 1;
          }
        }
        @keyframes shimmerBanner {
          0% {
            transform: translateX(-150%) skewX(-20deg);
          }
          55%, 100% {
            transform: translateX(320%) skewX(-20deg);
          }
        }
        .anim-border-beam {
          animation: borderBeamSweep 5s linear infinite;
          will-change: transform;
        }
        .anim-star-spin {
          animation: starRotateSlow 24s linear infinite;
          will-change: transform;
        }
        .anim-ember {
          animation-name: emberFloatUp;
          animation-timing-function: ease-in-out;
          animation-iteration-count: infinite;
          will-change: transform, opacity;
        }
        .anim-breathe {
          animation: ambientBreathe 7s ease-in-out infinite;
        }
        .anim-banner-shimmer {
          animation: shimmerBanner 4.2s ease-in-out infinite;
          will-change: transform;
        }
      `}</style>

            {/* 1. TOP HORIZON BORDER WITH FLOWING GOLDEN BEAM & ROTATING CENTER MEDALLION */}
            <div className="absolute inset-x-0 top-0 z-20 h-[1.5px] bg-white/10 overflow-hidden">
                <div className="anim-border-beam h-full w-1/3 bg-gradient-to-r from-transparent via-amber-400 to-emerald-400" />
            </div>

            {/* Center Rotating 8-Point Medallion on Top Divider */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center"
            >
                <div className="anim-star-spin absolute inset-1 rounded-xl border border-amber-400/60 bg-[#040907]" />
                <div
                    className="anim-star-spin absolute inset-1 rounded-xl border border-emerald-400/50"
                    style={{ animationDirection: "reverse", transform: "rotate(45deg)" }}
                />
                <Compass className="relative z-10 h-5 w-5 text-amber-300 animate-pulse" />
            </div>

            {/* 2. BREATHING AMBIENT GLOW & FLOATING GOLDEN EMBER MOTES */}
            <div
                aria-hidden="true"
                className="anim-breathe pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 22% 25%, rgba(16, 185, 129, 0.11) 0%, transparent 50%), radial-gradient(circle at 78% 55%, rgba(251, 191, 36, 0.11) 0%, transparent 50%)",
                }}
            />

            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
                {EMBER_MOTES.map((mote, idx) => (
                    <span
                        key={idx}
                        style={{
                            left: mote.left,
                            bottom: "-10px",
                            animationDelay: mote.delay,
                            animationDuration: mote.duration,
                        }}
                        className={`anim-ember absolute rounded-full bg-amber-300/70 shadow-[0_0_10px_#fbbf24] ${mote.size}`}
                    />
                ))}
            </div>

            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4">
                {/* Top Header */}
                <div className="mb-10 2xl:mb-14 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
                    <div>
                        <p className="text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-[0.22em] text-amber-400">
                            Visit &amp; Directions
                        </p>
                        <h2 className="mt-1.5 text-2xl sm:text-4xl 2xl:text-5xl font-extrabold tracking-tight text-white">
                            Finding the Mosque &amp; Parking Guidance
                        </h2>
                    </div>

                    {/* 3. One-Click Copy SatNav Postcode Pill with Check Feedback */}
                    <div className="inline-flex items-center gap-3 self-start lg:self-auto rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 2xl:px-6 2xl:py-3.5 backdrop-blur-md">
                        <MapPin className="h-5 w-5 2xl:h-6 2xl:w-6 text-amber-400 shrink-0" />
                        <div className="text-xs sm:text-sm 2xl:text-base">
                            <span className="text-slate-300">UK SatNav Postcode: </span>
                            <strong className="font-mono text-base sm:text-lg 2xl:text-2xl font-extrabold text-amber-300">
                                {postcode}
                            </strong>
                        </div>
                        <button
                            type="button"
                            onClick={() => handleCopy("postcode", postcode)}
                            className="ml-1 inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-black/45 px-3 py-1.5 text-xs 2xl:text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:border-amber-400/60 hover:text-amber-300 hover:shadow-[0_0_18px_rgba(251,191,36,0.25)] active:scale-95"
                        >
                            {copiedField === "postcode" ? (
                                <>
                                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                                    <span className="text-emerald-300">Copied!</span>
                                </>
                            ) : (
                                <>
                                    <Copy className="h-3.5 w-3.5 text-amber-400" />
                                    <span>Copy</span>
                                </>
                            )}
                        </button>
                    </div>
                </div>

                {/* 12-Column Grid: 6 Cols Facilities & Parking Info | 6 Cols Dark-Styled Map */}
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 2xl:gap-8">
                    {/* Left Side: UK Parking Etiquette, Transit & Accessibility */}
                    <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                        <div className="rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-400/[0.12] to-[#081511]/95 p-6 sm:p-7 2xl:p-9 shadow-xl backdrop-blur-md md:backdrop-blur-xl transition-all duration-300 hover:border-amber-400/50">
                            <div className="flex items-start gap-3.5">
                                <span className="flex h-11 w-11 2xl:h-13 2xl:w-13 shrink-0 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
                                    <AlertTriangle className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                </span>
                                <div>
                                    <h3 className="text-lg sm:text-xl 2xl:text-2xl font-extrabold text-amber-200">
                                        {parkingNoticeTitle}
                                    </h3>
                                    <p className="mt-2 text-xs sm:text-sm 2xl:text-lg leading-relaxed text-slate-200">
                                        {parkingNoticeBody}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm 2xl:text-base">
                                <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/35 p-3.5 2xl:p-4 transition hover:border-amber-400/35">
                                    <Car className="mt-0.5 h-4 w-4 2xl:h-5 2xl:w-5 shrink-0 text-amber-400" />
                                    <div>
                                        <p className="font-bold text-white">{carParkTitle}</p>
                                        <p className="mt-0.5 text-slate-400">
                                            {carParkDetails}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/35 p-3.5 2xl:p-4 transition hover:border-emerald-400/35">
                                    <Train className="mt-0.5 h-4 w-4 2xl:h-5 2xl:w-5 shrink-0 text-emerald-400" />
                                    <div>
                                        <p className="font-bold text-white">{transitTitle}</p>
                                        <p className="mt-0.5 text-slate-400">
                                            {transitDetails}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-5 sm:p-6 2xl:p-8 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-emerald-400/40">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                                        <Accessibility className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                    </span>
                                    <h4 className="text-base sm:text-lg 2xl:text-2xl font-bold text-white">
                                        Full Accessibility
                                    </h4>
                                </div>
                                <p className="mt-3 text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-300">
                                    {accessibilityDetails}
                                </p>
                            </div>

                            <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-5 sm:p-6 2xl:p-8 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-amber-400/40">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                                        <Clock className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                    </span>
                                    <h4 className="text-base sm:text-lg 2xl:text-2xl font-bold text-white">
                                        Opening Hours
                                    </h4>
                                </div>
                                <p className="mt-3 text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-300">
                                    {openingHours}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side: Interactive Google Map Card */}
                    <div className="lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#081511] shadow-2xl">
                        <div className="relative h-72 sm:h-80 lg:h-full min-h-[300px] w-full">
                            <iframe
                                title={`${mosqueName} Location Map`}
                                src={googleMapsEmbedUrl}
                                className="h-full w-full border-0 grayscale-[35%] contrast-[1.08] invert-[90%] hue-rotate-180"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-black/50 px-5 py-4 2xl:px-7 2xl:py-5">
                            <div className="text-xs sm:text-sm 2xl:text-base">
                                <p className="font-bold text-white">{streetAddress}</p>
                                <p className="text-slate-400">
                                    {city}, {postcode}, United Kingdom
                                </p>
                            </div>

                            <a
                                href={directionsUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 2xl:px-5 2xl:py-3 text-xs sm:text-sm 2xl:text-base font-extrabold text-slate-950 transition hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-[0_0_20px_rgba(251,191,36,0.35)]"
                            >
                                <span>Get Directions</span>
                                <ExternalLink className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* 4. CHAMFERED OCTAGONAL SHIELD COMMUNITY ACTION & BACK-TO-TOP BANNER */}
                <div className="mt-12 2xl:mt-16 p-[1.5px] footer-octagon-outer bg-gradient-to-r from-amber-300/60 via-emerald-400/40 to-amber-300/60 shadow-[0_20px_60px_rgba(0,0,0,0.75)]">
                    <div className="relative footer-octagon-inner overflow-hidden bg-gradient-to-r from-[#0b211a]/95 via-[#071510]/95 to-[#0b211a]/95 px-6 py-6 sm:px-10 sm:py-7 2xl:px-14 2xl:py-9 backdrop-blur-md md:backdrop-blur-2xl">
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-y-0 w-28 bg-gradient-to-r from-transparent via-amber-200/20 to-transparent anim-banner-shimmer"
                        />

                        <div className="relative z-10 flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
                            <div className="space-y-1">
                                <div className="inline-flex items-center gap-2 text-xs 2xl:text-sm font-extrabold uppercase tracking-[0.2em] text-amber-300">
                                    <Sparkles className="h-4 w-4 animate-pulse" />
                                    <span>Stay Connected With Your Mosque</span>
                                </div>
                                <h3 className="text-lg sm:text-2xl 2xl:text-3xl font-black text-white">
                                    Receive Daily Salah Changes, Jumu&apos;ah Reminders &amp; Janazah Alerts
                                </h3>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <a
                                    href={whatsappUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 px-5 py-2.5 2xl:px-7 2xl:py-3.5 text-xs sm:text-sm 2xl:text-base font-extrabold text-slate-950 shadow-lg transition hover:-translate-y-0.5 hover:brightness-110"
                                >
                                    <MessageCircle className="h-4 w-4 2xl:h-5 2xl:w-5" />
                                    <span>Join WhatsApp Broadcast</span>
                                </a>

                                <button
                                    type="button"
                                    onClick={scrollToTop}
                                    className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-black/50 px-5 py-2.5 2xl:px-6 2xl:py-3.5 text-xs sm:text-sm 2xl:text-base font-bold text-amber-200 transition hover:-translate-y-0.5 hover:border-amber-300 hover:bg-amber-400/15"
                                >
                                    <ArrowUp className="h-4 w-4 text-amber-400" />
                                    <span>Back to Top</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer Links & UK Charity Registration Bar */}
                <div className="mt-12 2xl:mt-16 border-t border-white/10 pt-10 pb-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 2xl:gap-12">
                        {/* Brand Column with Click-to-Copy Charity Number */}
                        <div className="lg:col-span-2">
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 2xl:h-13 2xl:w-13 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-400/15 text-amber-300 shadow-[0_0_20px_rgba(251,191,36,0.2)]">
                                    <Compass className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                </span>
                                <div>
                                    <p className="text-base sm:text-lg 2xl:text-2xl font-extrabold text-white">
                                        {mosqueName}
                                    </p>
                                    <button
                                        type="button"
                                        onClick={() => handleCopy("charity", charityNumber)}
                                        title="Click to copy UK Charity Number"
                                        className="mt-0.5 inline-flex items-center gap-1.5 text-xs 2xl:text-sm font-semibold text-amber-300/90 hover:text-amber-200 transition"
                                    >
                                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
                                        <span>UK Registered Charity No. {charityNumber}</span>
                                        {copiedField === "charity" ? (
                                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                                        ) : (
                                            <Copy className="h-3 w-3 text-slate-400" />
                                        )}
                                    </button>
                                </div>
                            </div>

                            <p className="mt-4 max-w-xl text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-400">
                                Serving the British Muslim community through daily congregational
                                prayers, Qur&apos;anic education, family welfare, and open
                                interfaith dialogue.
                            </p>
                        </div>

                        {/* 3. Quick Navigation with Sliding Golden Arrow Reveal */}
                        <div>
                            <h5 className="text-xs 2xl:text-sm font-bold uppercase tracking-wider text-amber-400">
                                Quick Links
                            </h5>
                            <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm 2xl:text-base text-slate-300">
                                {activeQuickLinks.map((link, idx) => (
                                    <li key={`${link.label}-${idx}`}>
                                        <a
                                            href={link.href}
                                            className="group inline-flex items-center gap-1.5 transition-all duration-300 hover:translate-x-1.5 hover:text-amber-300"
                                        >
                                            <ChevronRight className="h-3.5 w-3.5 -ml-2 opacity-0 text-amber-400 transition-all duration-300 group-hover:ml-0 group-hover:opacity-100" />
                                            <span>{link.label}</span>
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* 3. Direct Contact with Magnetic Glow Lift Icons */}
                        <div>
                            <h5 className="text-xs 2xl:text-sm font-bold uppercase tracking-wider text-amber-400">
                                Contact Office
                            </h5>
                            <ul className="mt-3.5 space-y-3 text-xs sm:text-sm 2xl:text-base text-slate-300">
                                <li className="group flex items-center gap-2.5">
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-amber-400/50 group-hover:shadow-[0_0_15px_rgba(251,191,36,0.3)]">
                                        <MapPin className="h-4 w-4" />
                                    </span>
                                    <span>
                                        {streetAddress}, {city} {postcode}
                                    </span>
                                </li>

                                <li>
                                    <a
                                        href={`tel:${phone.replace(/\s+/g, "")}`}
                                        className="group flex items-center gap-2.5 hover:text-amber-300 transition"
                                    >
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-amber-400/50 group-hover:shadow-[0_0_15px_rgba(251,191,36,0.3)]">
                                            <Phone className="h-4 w-4" />
                                        </span>
                                        <span>{phone}</span>
                                    </a>
                                </li>

                                <li>
                                    <a
                                        href={`mailto:${email}`}
                                        className="group flex items-center gap-2.5 hover:text-amber-300 transition"
                                    >
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-amber-400 transition-all duration-300 group-hover:-translate-y-1 group-hover:border-amber-400/50 group-hover:shadow-[0_0_15px_rgba(251,191,36,0.3)]">
                                            <Mail className="h-4 w-4" />
                                        </span>
                                        <span>{email}</span>
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* 5. Copyright Bottom Strip with Live Pulsing Status Indicator */}
                    <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs 2xl:text-sm text-slate-400 sm:flex-row">
                        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                            <p>
                                © {currentYear} {mosqueName}. All rights reserved.
                            </p>

                            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-3 py-1 text-[11px] 2xl:text-xs font-bold text-emerald-300">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                                </span>
                                <span>Mosque Display Synced • 24/7 Janazah Line Active</span>
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-5">
                            {activePolicyLinks.map((link, idx) => (
                                <a
                                    key={`${link.label}-${idx}`}
                                    href={link.href}
                                    className="hover:text-white transition"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}