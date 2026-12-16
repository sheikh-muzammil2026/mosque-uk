"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import {
    ShieldCheck,
    BookOpen,
    Clock,
    Mail,
    Award,
    Scale,
    Sparkles,
    CheckCircle2,
    ChevronDown,
    ChevronUp,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import useSectionInView from "@/hooks/useSectionInView";

const DEFAULT_IMAMS = [
    {
        id: "imam-1",
        name: "Shaykh Maulana Yusuf Al-Mahmood",
        role: "Head Imam & Khatib",
        image:
            "https://images.unsplash.com/photo-1566492031773-4f4e44671857?auto=format&fit=crop&w=800&q=80",
        qualifications: "Alimiyyah & Ijazah in Qira'at • UK Chaplaincy Certified",
        bio: "Leads daily congregational prayers, Friday English & Arabic Khutbahs, Nikah ceremonies, and weekly Tafsir circles for adults and youth.",
        surgeryTime: "Tue & Thu • 6:00 PM – 8:00 PM",
        languages: ["English", "Arabic", "Bengali", "Urdu"],
        email: "imam.yusuf@alnoor-mosque.org.uk",
    },
    {
        id: "imam-2",
        name: "Qari Hafiz Ibrahim Hassan",
        role: "Senior Qari & Madrasah Head",
        image:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
        qualifications: "Hifz-ul-Qur'an & Tajweed Specialist • DBS Enhanced Checked",
        bio: "Supervises the Evening & Weekend Madrasah curriculum, Hifz memorisation programme, and Taraweeh recitation during Ramadan.",
        surgeryTime: "Mon – Fri • 4:30 PM – 5:30 PM",
        languages: ["English", "Arabic"],
        email: "madrasah@alnoor-mosque.org.uk",
    },
    {
        id: "imam-3",
        name: "Ustadh Tariq Al-Mansoor",
        role: "Youth & Community Scholar",
        image:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=800&q=80",
        qualifications: "BA Islamic Studies • Youth Mentoring & Chaplaincy",
        bio: "Leads weekly youth Halaqah, new Muslim mentoring, and community educational workshops.",
        surgeryTime: "Sat • 11:30 AM – 1:30 PM",
        languages: ["English", "Arabic", "Urdu"],
        email: "youth@alnoor-mosque.org.uk",
    },
    {
        id: "imam-4",
        name: "Maulana Bilal Ahmed",
        role: "Assistant Imam & Tajweed Teacher",
        image:
            "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=800&q=80",
        qualifications: "Alimiyyah Graduate • Qur'an Recitation Specialist",
        bio: "Assists with daily congregational prayers, evening Maktab classes, and adult Qur'an correction sessions.",
        surgeryTime: "Wed & Fri • 5:00 PM – 6:30 PM",
        languages: ["English", "Arabic", "Bengali"],
        email: "bilal@alnoor-mosque.org.uk",
    },
];

const DEFAULT_TRUSTEES = [
    {
        id: "tr-1",
        name: "Dr. Tariq Rahman",
        position: "Chair of Trustees",
        image:
            "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80",
        responsibility: "Strategic Governance, Community Relations & Interfaith",
        verified: "DBS & Charity Commission Verified",
    },
    {
        id: "tr-2",
        name: "Br. Khalid Mahmood",
        position: "General Secretary",
        image:
            "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80",
        responsibility: "Mosque Operations, Nikah Registry & Facility Management",
        verified: "DBS & Charity Commission Verified",
    },
    {
        id: "tr-3",
        name: "Br. Zubair Ahmed (ACCA)",
        position: "Hon. Treasurer",
        image:
            "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=800&q=80",
        responsibility: "Financial Audits, Gift Aid Claims & Zakat Distribution",
        verified: "Chartered Certified Accountant",
    },
    {
        id: "tr-4",
        name: "Br. Farhan Siddiqui",
        position: "Safeguarding & Welfare Lead",
        image:
            "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=80",
        responsibility: "Child Protection, Madrasah Compliance & Community Welfare",
        verified: "Level 3 Safeguarding Certified",
    },
    {
        id: "tr-5",
        name: "Br. Imran Choudhury",
        position: "Development & Outreach Trustee",
        image:
            "https://images.unsplash.com/photo-1534030347209-467a5b0ad3e6?auto=format&fit=crop&w=800&q=80",
        responsibility: "Mosque Expansion Projects & Local Council Liaison",
        verified: "DBS & Charity Commission Verified",
    },
];

// Seamless Stepped Auto-Scrolling Hook (Works reliably for both Right-to-Left & Left-to-Right)
function useSteppedCarousel({
    direction = "ltr",
    isPaused = false,
    stepPx = 365,
    intervalMs = 2600,
    isVisible = true,
}) {
    const containerRef = useRef(null);

    useEffect(() => {
        const el = containerRef.current;
        if (!el || !isVisible) return;

        // For Left-to-Right scroll, start from the midpoint so content can glide left-to-right
        if (direction === "ltr") {
            const half = el.scrollWidth / 2;
            if (half > 0 && el.scrollLeft < 20) {
                el.scrollLeft = half;
            }
        }
    }, [direction, isVisible]);

    useEffect(() => {
        const el = containerRef.current;
        if (!el || isPaused || !isVisible) return;

        const timer = setInterval(() => {
            const track = containerRef.current;
            if (!track) return;

            const maxScroll = track.scrollWidth - track.clientWidth;
            const halfWidth = track.scrollWidth / 2;
            if (maxScroll <= 0 || halfWidth <= 0) return;

            if (direction === "rtl") {
                // Right to Left movement (cards glide from right to left)
                if (track.scrollLeft >= halfWidth) {
                    track.scrollLeft = track.scrollLeft - halfWidth;
                }
                track.scrollBy({ left: stepPx, behavior: "smooth" });
            } else {
                // Left to Right movement (cards glide from left to right)
                if (track.scrollLeft <= stepPx) {
                    track.scrollLeft = track.scrollLeft + halfWidth;
                }
                track.scrollBy({ left: -stepPx, behavior: "smooth" });
            }
        }, intervalMs);

        return () => clearInterval(timer);
    }, [direction, isPaused, stepPx, intervalMs, isVisible]);

    const manualStep = (dir) => {
        const track = containerRef.current;
        if (!track) return;
        track.scrollBy({
            left: dir === "next" ? stepPx : -stepPx,
            behavior: "smooth",
        });
    };

    return { containerRef, manualStep };
}

export default function MosqueImamsAndGovernance({
    imams = DEFAULT_IMAMS,
    trustees = DEFAULT_TRUSTEES,
    charityNumber = "1184920",
}) {
    const { ref: sectionRef, isInView } = useSectionInView();
    const [activeTab, setActiveTab] = useState("all"); // "all" | "imams" | "governance"
    const [expandedImamIds, setExpandedImamIds] = useState({});
    const [expandedTrusteeIds, setExpandedTrusteeIds] = useState({});
    const [hoverImams, setHoverImams] = useState(false);
    const [hoverTrustees, setHoverTrustees] = useState(false);

    const hasExpandedImam = Object.values(expandedImamIds).some(Boolean);
    const hasExpandedTrustee = Object.values(expandedTrusteeIds).some(Boolean);

    const showImams = activeTab === "all" || activeTab === "imams";
    const showGovernance = activeTab === "all" || activeTab === "governance";

    const safeImams = Array.isArray(imams) && imams.length > 0 ? imams : DEFAULT_IMAMS;
    const safeTrustees = Array.isArray(trustees) && trustees.length > 0 ? trustees : DEFAULT_TRUSTEES;

    // Duplicate items 3x so wide 2xl/TV screens always have plenty of overflow to scroll smoothly
    const loopedImams = [...safeImams, ...safeImams, ...safeImams];
    const loopedTrustees = [...safeTrustees, ...safeTrustees, ...safeTrustees];

    // Resident Imams: Scrolls Right-to-Left (paused on hover, Read More, or off-screen)
    const imamCarousel = useSteppedCarousel({
        direction: "rtl",
        isPaused: hoverImams || hasExpandedImam || !isInView,
        stepPx: 370,
        intervalMs: 2600,
        isVisible: showImams,
    });

    // Board of Trustees: Scrolls Left-to-Right (paused on hover, Read More, or off-screen)
    const trusteeCarousel = useSteppedCarousel({
        direction: "ltr",
        isPaused: hoverTrustees || hasExpandedTrustee || !isInView,
        stepPx: 350,
        intervalMs: 2800,
        isVisible: showGovernance,
    });

    const toggleImamDetails = (key) => {
        setExpandedImamIds((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    const toggleTrusteeDetails = (key) => {
        setExpandedTrusteeIds((prev) => ({ ...prev, [key]: !prev[key] }));
    };

    return (
        <section
            ref={sectionRef}
            id="leadership"
            className={`relative w-full overflow-hidden bg-[#040908] py-16 sm:py-24 2xl:py-28 text-white border-t border-white/10${!isInView ? " section-paused" : ""}`}
        >
            {/* Ambient Radial Lighting */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 left-1/5 h-[480px] w-[480px] rounded-full bg-emerald-500/[0.08] blur-[75px] md:blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-24 right-1/5 h-[480px] w-[480px] rounded-full bg-amber-400/[0.09] blur-[75px] md:blur-[140px]"
            />

            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4">
                {/* Top Editorial Header + Filter Tabs */}
                <div className="mb-12 2xl:mb-16 flex flex-col justify-between gap-6 border-b border-white/10 pb-7 lg:flex-row lg:items-end">
                    <div className="max-w-3xl 2xl:max-w-4xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/[0.08] px-4 py-1 text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-[0.24em] text-amber-300">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Leadership &amp; Accountability</span>
                        </div>
                        <h2 className="mt-2.5 text-3xl sm:text-5xl 2xl:text-6xl font-black tracking-tight text-white">
                            Meet Our{" "}
                            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300 bg-clip-text text-transparent">
                                Imams &amp; Governance
                            </span>
                        </h2>
                        <p className="mt-3 text-sm sm:text-base 2xl:text-xl leading-relaxed text-slate-300">
                            Guided by qualified resident scholars and governed transparently by
                            elected UK Charity Trustees in accordance with Charity Commission
                            standards.
                        </p>
                    </div>

                    {/* Interactive Filter Pill Switcher */}
                    <div className="inline-flex flex-wrap items-center gap-1.5 self-start lg:self-auto rounded-full border border-white/15 bg-black/55 p-1.5 backdrop-blur-md md:backdrop-blur-xl">
                        {[
                            { id: "all", label: "All Leadership" },
                            { id: "imams", label: "Imams & Scholars" },
                            { id: "governance", label: "Trustees & Governance" },
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                type="button"
                                onClick={() => setActiveTab(tab.id)}
                                className={`rounded-full px-4 py-2 2xl:px-6 2xl:py-2.5 text-xs sm:text-sm 2xl:text-base font-extrabold tracking-wide transition-all ${activeTab === tab.id
                                        ? "bg-amber-400 text-slate-950 shadow-md"
                                        : "text-slate-300 hover:text-white"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* PART 1: RESIDENT IMAMS & TEACHING FACULTY (Scrolls Right to Left with Pauses) */}
                {showImams && (
                    <div
                        className="mb-14 2xl:mb-20"
                        onMouseEnter={() => setHoverImams(true)}
                        onMouseLeave={() => setHoverImams(false)}
                    >
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                                <BookOpen className="h-5 w-5 text-amber-400" />
                                <h3 className="text-lg sm:text-xl 2xl:text-2xl font-extrabold uppercase tracking-wider text-amber-200">
                                    Resident Imams &amp; Teaching Faculty
                                </h3>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => imamCarousel.manualStep("prev")}
                                    aria-label="Scroll Imams Left"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-slate-200 hover:border-amber-400 hover:text-amber-300 transition"
                                >
                                    <ChevronLeft className="h-4 w-4" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => imamCarousel.manualStep("next")}
                                    aria-label="Scroll Imams Right"
                                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-slate-200 hover:border-amber-400 hover:text-amber-300 transition"
                                >
                                    <ChevronRight className="h-4 w-4" />
                                </button>
                            </div>
                        </div>

                        {/* Horizontal Stepped Scroll Track */}
                        <div
                            ref={imamCarousel.containerRef}
                            className="no-scrollbar flex items-start gap-6 overflow-x-auto pb-4 2xl:gap-8"
                        >
                            {loopedImams.map((imam, index) => {
                                const uniqueKey = `${imam.id}-${index}`;
                                const isExpanded = !!expandedImamIds[uniqueKey];
                                return (
                                    <div
                                        key={uniqueKey}
                                        className="group w-[300px] sm:w-[345px] 2xl:w-[400px] shrink-0 p-[1.5px] lead-octagon-outer bg-gradient-to-br from-amber-300/65 via-white/15 to-emerald-400/50 shadow-[0_24px_70px_rgba(0,0,0,0.85)] transition-all duration-300"
                                    >
                                        <div className="relative flex w-full lead-octagon-inner flex-col bg-gradient-to-b from-[#0f261e]/95 via-[#071510]/95 to-[#040a08]/98 backdrop-blur-md md:backdrop-blur-2xl">
                                            {/* Large Portrait Image */}
                                            <div className="relative h-72 sm:h-80 2xl:h-96 w-full overflow-hidden bg-slate-900">
                                                {imam.image ? (
                                                    <Image
                                                        src={imam.image}
                                                        alt={imam.name}
                                                        fill
                                                        sizes="(max-width: 640px) 300px, (max-width: 1536px) 345px, 400px"
                                                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0f261e] to-[#040a08] text-amber-300/60">
                                                        <BookOpen className="h-14 w-14" />
                                                    </div>
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-t from-[#071510] via-transparent to-transparent" />
                                            </div>

                                            {/* Minimal Info: Name, Designation & Read More Button */}
                                            <div className="p-6 2xl:p-8 pt-4">
                                                <span className="inline-block rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs 2xl:text-sm font-extrabold text-emerald-300">
                                                    {imam.role}
                                                </span>

                                                <h4 className="mt-3 text-xl sm:text-2xl 2xl:text-3xl font-black text-white group-hover:text-amber-200 transition-colors">
                                                    {imam.name}
                                                </h4>

                                                {/* Expandable Details on Click */}
                                                {isExpanded && (
                                                    <div className="mt-4 space-y-3.5 border-t border-white/15 pt-4">
                                                        <p className="inline-flex items-start gap-1.5 text-xs sm:text-sm 2xl:text-base font-semibold text-amber-300/90">
                                                            <Award className="mt-0.5 h-4 w-4 text-amber-400 shrink-0" />
                                                            <span>{imam.qualifications}</span>
                                                        </p>

                                                        <p className="text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-300">
                                                            {imam.bio}
                                                        </p>

                                                        <div className="flex flex-wrap items-center gap-1.5">
                                                            {(Array.isArray(imam.languages) ? imam.languages : []).map((lang) => (
                                                                <span
                                                                    key={lang}
                                                                    className="rounded-full border border-white/10 bg-black/45 px-2.5 py-0.5 text-[11px] 2xl:text-xs font-bold text-slate-300"
                                                                >
                                                                    {lang}
                                                                </span>
                                                            ))}
                                                        </div>

                                                        <div className="space-y-2 pt-2 text-xs sm:text-sm text-slate-200">
                                                            <div className="flex items-center gap-2">
                                                                <Clock className="h-4 w-4 text-amber-400 shrink-0" />
                                                                <span>
                                                                    <strong className="text-amber-300">Surgery:</strong>{" "}
                                                                    {imam.surgeryTime}
                                                                </span>
                                                            </div>

                                                            <a
                                                                href={`mailto:${imam.email}`}
                                                                className="inline-flex items-center gap-2 font-semibold text-emerald-300 hover:text-emerald-200 transition"
                                                            >
                                                                <Mail className="h-4 w-4 shrink-0" />
                                                                <span className="truncate">{imam.email}</span>
                                                            </a>
                                                        </div>
                                                    </div>
                                                )}

                                                <button
                                                    type="button"
                                                    onClick={() => toggleImamDetails(uniqueKey)}
                                                    className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-4 py-2.5 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-amber-300 transition hover:bg-amber-400 hover:text-slate-950"
                                                >
                                                    <span>{isExpanded ? "Show Less" : "Read More"}</span>
                                                    {isExpanded ? (
                                                        <ChevronUp className="h-4 w-4" />
                                                    ) : (
                                                        <ChevronDown className="h-4 w-4" />
                                                    )}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}

                {/* PART 2: BOARD OF TRUSTEES & UK CHARITY GOVERNANCE (Scrolls Left to Right with Pauses) */}
                {showGovernance && (
                    <div
                        onMouseEnter={() => setHoverTrustees(true)}
                        onMouseLeave={() => setHoverTrustees(false)}
                    >
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-2.5">
                                <Scale className="h-5 w-5 text-emerald-400" />
                                <h3 className="text-lg sm:text-xl 2xl:text-2xl font-extrabold uppercase tracking-wider text-emerald-200">
                                    Board of Trustees &amp; UK Charity Governance
                                </h3>
                            </div>

                            <div className="flex items-center gap-3">
                                <span className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-1 text-xs 2xl:text-sm font-bold text-emerald-300">
                                    <ShieldCheck className="h-4 w-4" />
                                    <span>Registered Charity No. #{charityNumber}</span>
                                </span>

                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => trusteeCarousel.manualStep("prev")}
                                        aria-label="Scroll Trustees Left"
                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-slate-200 hover:border-emerald-400 hover:text-emerald-300 transition"
                                    >
                                        <ChevronLeft className="h-4 w-4" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => trusteeCarousel.manualStep("next")}
                                        aria-label="Scroll Trustees Right"
                                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-slate-200 hover:border-emerald-400 hover:text-emerald-300 transition"
                                    >
                                        <ChevronRight className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Horizontal Stepped Scroll Track */}
                        <div
                            ref={trusteeCarousel.containerRef}
                            className="no-scrollbar flex items-start gap-5 overflow-x-auto pb-4 2xl:gap-7"
                        >
                            {loopedTrustees.map((trustee, index) => {
                                const uniqueKey = `${trustee.id}-${index}`;
                                const isExpanded = !!expandedTrusteeIds[uniqueKey];
                                return (
                                    <div
                                        key={uniqueKey}
                                        className="group w-[285px] sm:w-[325px] 2xl:w-[375px] shrink-0 overflow-hidden rounded-tl-[2.5rem] rounded-br-[2.5rem] rounded-tr-xl rounded-bl-xl border border-white/15 border-l-4 border-l-emerald-400 bg-gradient-to-br from-[#0b1f18]/90 via-[#071410]/95 to-[#040a08]/98 shadow-xl backdrop-blur-md md:backdrop-blur-xl transition-all duration-300 hover:border-amber-400/50 hover:border-l-amber-400"
                                    >
                                        {/* Large Portrait Image */}
                                        <div className="relative h-68 sm:h-76 2xl:h-88 w-full overflow-hidden bg-slate-900">
                                            {trustee.image ? (
                                                <Image
                                                    src={trustee.image}
                                                    alt={trustee.name}
                                                    fill
                                                    sizes="(max-width: 640px) 285px, (max-width: 1536px) 325px, 375px"
                                                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                                                />
                                            ) : (
                                                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0f261e] to-[#040a08] text-emerald-300/60">
                                                    <Scale className="h-14 w-14" />
                                                </div>
                                            )}
                                            <div className="absolute inset-0 bg-gradient-to-t from-[#071410] via-transparent to-transparent" />
                                        </div>

                                        {/* Minimal Info: Name, Position & Read More Button */}
                                        <div className="p-6 2xl:p-7 pt-4">
                                            <span className="text-[11px] 2xl:text-xs font-extrabold uppercase tracking-wider text-amber-300">
                                                {trustee.position}
                                            </span>

                                            <h4 className="mt-1.5 text-lg sm:text-xl 2xl:text-2xl font-extrabold text-white">
                                                {trustee.name}
                                            </h4>

                                            {/* Expandable Details on Click */}
                                            {isExpanded && (
                                                <div className="mt-3.5 space-y-3 border-t border-white/15 pt-3.5">
                                                    <p className="text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-300">
                                                        {trustee.responsibility}
                                                    </p>

                                                    <div className="flex items-center gap-1.5 text-[11px] 2xl:text-xs font-bold text-emerald-300">
                                                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                                                        <span>{trustee.verified}</span>
                                                    </div>
                                                </div>
                                            )}

                                            <button
                                                type="button"
                                                onClick={() => toggleTrusteeDetails(uniqueKey)}
                                                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/10 px-4 py-2 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-emerald-300 transition hover:bg-emerald-400 hover:text-slate-950"
                                            >
                                                <span>{isExpanded ? "Show Less" : "Read More"}</span>
                                                {isExpanded ? (
                                                    <ChevronUp className="h-4 w-4" />
                                                ) : (
                                                    <ChevronDown className="h-4 w-4" />
                                                )}
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </div>

            {/* Custom Octagon Clip-Path & Hide Scrollbar */}
            <style jsx>{`
        .lead-octagon-outer {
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
        .lead-octagon-inner {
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
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
        </section>
    );
}