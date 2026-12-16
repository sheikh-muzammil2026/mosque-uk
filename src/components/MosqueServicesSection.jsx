"use client";

import React, { useState, useEffect } from "react";
import {
    BookOpen,
    HeartHandshake,
    Users,
    ShieldCheck,
    Sparkles,
    MessageSquareHeart,
    Clock,
    ArrowUpRight,
    PhoneCall,
} from "lucide-react";
import useSectionInView from "@/hooks/useSectionInView";
import { DynamicIcon } from "@/lib/iconMap";

const DEFAULT_SERVICES = [
    {
        id: "maktab",
        icon: BookOpen,
        shortName: "Madrasah",
        tag: "Ages 5 – 16",
        title: "Evening & Weekend Madrasah",
        description:
            "Structured Qa'idah, Qur'an recitation with Tajweed, Hifz classes, and essential Islamic manners taught by qualified UK-based teachers.",
        schedule: "Mon–Fri: 5:00 PM – 7:00 PM • Sat–Sun: 10:00 AM – 1:00 PM",
        actionText: "Enrol Child",
        href: "#enrol-maktab",
    },
    {
        id: "nikah",
        icon: HeartHandshake,
        shortName: "Nikah",
        tag: "Marriage Service",
        title: "Islamic Nikah & Pre-Marital Guidance",
        description:
            "Official Islamic marriage ceremonies conducted at the mosque with certified Nikah certificates, pre-marital counselling, and family guidance.",
        schedule: "By Appointment • Certificate Issued",
        actionText: "Book Nikah",
        href: "#book-nikah",
    },
    {
        id: "janazah",
        icon: ShieldCheck,
        shortName: "Janazah",
        tag: "24/7 Urgent Support",
        title: "Janazah & Bereavement Care",
        description:
            "Complete funeral arrangements including Ghusl facilities, shroud (Kafan), Janazah prayer coordination, and liaison with local UK Muslim cemeteries.",
        schedule: "Emergency Helpline Available 24/7",
        actionText: "Funeral Desk",
        href: "#janazah-support",
    },
    {
        id: "new-muslims",
        icon: Sparkles,
        shortName: "Shahadah",
        tag: "Welcome & Support",
        title: "New Muslim Shahadah & Mentoring",
        description:
            "A warm, confidential space for those exploring Islam or taking their Shahadah, paired with one-to-one foundational learning and community support.",
        schedule: "Every Saturday • 2:30 PM – 4:00 PM",
        actionText: "Speak to an Imam",
        href: "#new-muslim",
    },
    {
        id: "youth",
        icon: Users,
        shortName: "Youth",
        tag: "Brothers & Sisters",
        title: "Youth Halaqah & Study Circles",
        description:
            "Weekly interactive discussions, Seerah nights, and mentorship programmes empowering British Muslim youth in faith, education, and character.",
        schedule: "Friday After Isha • Youth Lounge",
        actionText: "View Schedule",
        href: "#youth-programme",
    },
    {
        id: "counselling",
        icon: MessageSquareHeart,
        shortName: "Imam Advice",
        tag: "Confidential",
        title: "Imam Surgery & Family Advice",
        description:
            "Private consultations with our resident Imams for religious rulings (Fatwa), family reconciliation, and spiritual wellbeing.",
        schedule: "Tue & Thu: 6:00 PM – 8:00 PM",
        actionText: "Request Slot",
        href: "#imam-surgery",
    },
];

export default function MosqueServicesSection({
    services = DEFAULT_SERVICES,
    emergencyPhone = "020 7946 0821",
    autoSlideSeconds = 5,
}) {
    const { ref: sectionRef, isInView } = useSectionInView();
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [rotation, setRotation] = useState(0);

    const visibleServices = (() => {
        const list = Array.isArray(services) ? services : DEFAULT_SERVICES;
        const activeOnly = list.filter((s) => s && s.active !== false);
        return activeOnly.length > 0 ? activeOnly : DEFAULT_SERVICES;
    })();

    // 1. Continuous Smooth Solar Orbit Rotation (auto-pauses off-screen & under reduced-motion)
    useEffect(() => {
        if (!isInView) return;
        const prefersReducedMotion =
            typeof window !== "undefined" &&
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (prefersReducedMotion) return;

        const interval = setInterval(() => {
            setRotation((prev) => (prev + 0.45) % 360);
        }, 45);
        return () => clearInterval(interval);
    }, [isInView]);

    // 2. Auto-Slide Each Service One by One into the Right Details Card
    useEffect(() => {
        if (isPaused || !isInView || visibleServices.length <= 1) return;

        const slideTimer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % visibleServices.length);
        }, autoSlideSeconds * 1000);

        return () => clearInterval(slideTimer);
    }, [isPaused, isInView, visibleServices.length, autoSlideSeconds]);

    const safeIndex = activeIndex % visibleServices.length;
    const selectedService = visibleServices[safeIndex] || visibleServices[0];

    return (
        <section
            ref={sectionRef}
            id="services"
            className={`relative w-full overflow-hidden bg-[#040a08] py-16 sm:py-24 2xl:py-28 text-white border-t border-white/10${!isInView ? " section-paused" : ""}`}
        >
            {/* Subtle Ambient Glow */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 28% 55%, rgba(16, 185, 129, 0.10) 0%, transparent 50%), radial-gradient(circle at 75% 50%, rgba(251, 191, 36, 0.10) 0%, transparent 55%)",
                }}
            />

            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4">
                {/* Top Heading + Emergency Line */}
                <div className="mb-12 2xl:mb-16 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl 2xl:max-w-4xl">
                        <p className="text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-[0.22em] text-amber-400">
                            Serving Our Community
                        </p>
                        <h2 className="mt-1.5 text-3xl sm:text-4xl 2xl:text-6xl font-black tracking-tight text-white">
                            Mosque Services &amp;{" "}
                            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300 bg-clip-text text-transparent">
                                Pastoral Care
                            </span>
                        </h2>
                        <p className="mt-3 text-sm sm:text-base 2xl:text-xl leading-relaxed text-slate-300">
                            Services automatically cycle in the showcase card, or select any
                            orbiting service to inspect immediately.
                        </p>
                    </div>

                    <div className="flex items-center gap-3.5 rounded-full border border-amber-400/30 bg-amber-400/10 px-5 py-2.5 2xl:px-7 2xl:py-3.5 shrink-0 self-start lg:self-auto">
                        <span className="flex h-9 w-9 2xl:h-11 2xl:w-11 items-center justify-center rounded-full bg-amber-400 text-slate-950">
                            <PhoneCall className="h-4 w-4 2xl:h-5 2xl:w-5" />
                        </span>
                        <div>
                            <p className="text-[10px] 2xl:text-xs font-bold uppercase tracking-wider text-amber-300">
                                Office &amp; Janazah 24/7
                            </p>
                            <a
                                href={`tel:${emergencyPhone.replace(/\s+/g, "")}`}
                                className="font-mono text-sm sm:text-base 2xl:text-xl font-extrabold text-white hover:text-amber-200 transition"
                            >
                                {emergencyPhone}
                            </a>
                        </div>
                    </div>
                </div>

                {/* SOLAR SYSTEM + LEAF DETAILS CARD STAGE (Cleanly separated with justify-between, NO overlap) */}
                <div className="py-14 sm:py-20 px-6 sm:px-10 lg:px-14 2xl:px-20 rounded-3xl bg-[#07130f]/55 border border-white/10 backdrop-blur-md md:backdrop-blur-xl flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12 2xl:gap-16 min-h-[580px] 2xl:min-h-[720px] relative overflow-hidden">
                    {/* LEFT SIDE: SOLAR SYSTEM ORBIT STAGE (Large Center Circle + Concentric Planet/Satellite Rings) */}
                    <div className="relative w-[380px] h-[380px] sm:w-[490px] sm:h-[490px] 2xl:w-[620px] 2xl:h-[620px] flex items-center justify-center shrink-0">
                        {/* Outer Ring 3 (Outer Satellite Orbit) */}
                        <div className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[470px] sm:h-[470px] 2xl:w-[600px] 2xl:h-[600px] rounded-full border border-amber-400/20 shadow-[0_0_50px_rgba(251,191,36,0.06)]" />

                        {/* Middle Ring 2 (Main Planet Orbit) */}
                        <div className="pointer-events-none absolute w-[275px] h-[275px] sm:w-[360px] sm:h-[360px] 2xl:w-[460px] 2xl:h-[460px] rounded-full border border-dashed border-emerald-400/35" />

                        {/* Inner Ring 1 (Inner Core Halo Around Center Circle) */}
                        <div className="pointer-events-none absolute w-[195px] h-[195px] sm:w-[250px] sm:h-[250px] 2xl:w-[320px] 2xl:h-[320px] rounded-full border border-amber-300/30" />

                        {/* LARGE CENTER SUN CIRCLE ("Services" — Sized for 36"+ Mosque TV Screens) */}
                        <div className="relative z-20 rounded-full bg-gradient-to-b from-amber-400/25 via-[#0d261e]/95 to-[#050d0a]/95 border-2 border-amber-400/60 text-amber-200 shadow-[0_0_60px_rgba(251,191,36,0.32)] flex flex-col items-center justify-center w-36 h-36 sm:w-44 sm:h-44 2xl:w-56 2xl:h-56 text-center backdrop-blur-md md:backdrop-blur-2xl">
                            <span className="text-[10px] sm:text-xs 2xl:text-sm font-bold uppercase tracking-[0.25em] text-amber-300/90 mb-1">
                                Mosque
                            </span>
                            <span className="text-base sm:text-xl 2xl:text-3xl font-black uppercase tracking-wider text-white">
                                Services
                            </span>
                            <span className="mt-1.5 font-mono text-[11px] 2xl:text-sm font-bold text-emerald-300">
                                {String(safeIndex + 1).padStart(2, "0")} / {String(visibleServices.length).padStart(2, "0")}
                            </span>
                        </div>

                        {/* ORBITING SERVICE PLANETS & SATELLITES (Smooth Circular Orbit) */}
                        {visibleServices.map((service, index) => {
                            const angle =
                                ((index / visibleServices.length) * 360 + rotation * 0.8) *
                                (Math.PI / 180);

                            const radius = index % 2 === 0 ? 158 : 215;
                            const x = Math.cos(angle) * radius;
                            const y = Math.sin(angle) * radius;
                            const isSelected = safeIndex === index;

                            return (
                                <button
                                    key={service.id}
                                    type="button"
                                    onMouseEnter={() => {
                                        setActiveIndex(index);
                                        setIsPaused(true);
                                    }}
                                    onMouseLeave={() => setIsPaused(false)}
                                    onClick={() => setActiveIndex(index)}
                                    style={{
                                        transform: `translate(${x}px, ${y}px)`,
                                        willChange: isInView ? "transform" : "auto",
                                    }}
                                    className="group absolute z-30 cursor-pointer flex flex-col items-center gap-1.5 focus:outline-none"
                                >
                                    <div
                                        className={`p-3.5 sm:p-4 2xl:p-5 rounded-full border backdrop-blur-md md:backdrop-blur-xl flex items-center justify-center transition-all duration-300 ${isSelected
                                                ? "bg-amber-400 text-slate-950 border-white scale-125 shadow-[0_0_30px_rgba(251,191,36,0.7)]"
                                                : "bg-[#06110e]/95 border-white/25 group-hover:scale-110 group-hover:border-amber-400 group-hover:shadow-md group-hover:shadow-amber-400/30"
                                            }`}
                                    >
                                        <DynamicIcon
                                            icon={service.icon}
                                            iconKey={service.iconKey}
                                            size={22}
                                            className={
                                                isSelected ? "text-slate-950" : "text-amber-300"
                                            }
                                        />
                                    </div>
                                    <span
                                        className={`whitespace-nowrap rounded-full px-2.5 py-0.5 text-[11px] sm:text-xs 2xl:text-sm font-extrabold tracking-wide transition-all duration-300 ${isSelected
                                                ? "bg-amber-400 text-slate-950 shadow-md"
                                                : "bg-black/80 text-slate-200 border border-white/15 group-hover:border-amber-400/50"
                                            }`}
                                    >
                                        {service.shortName}
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* RIGHT SIDE: LEAF DETAILS CARD (Separated cleanly via justify-between, no overlap) */}
                    <div
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                        className="relative z-20 w-full max-w-xl 2xl:max-w-2xl overflow-hidden rounded-tl-[4.5rem] rounded-br-[4.5rem] rounded-tr-2xl rounded-bl-2xl bg-gradient-to-br from-[#0b1f18]/95 via-[#071410]/95 to-[#040b08]/95 border border-amber-400/35 border-l-4 border-l-amber-400 p-7 sm:p-9 2xl:p-12 shadow-2xl backdrop-blur-md md:backdrop-blur-xl"
                    >
                        {/* Top Auto-Slide Progress Bar */}
                        <div className="absolute inset-x-0 top-0 h-1 bg-white/10">
                            <div
                                key={`${safeIndex}-${isPaused}`}
                                className="h-full w-full origin-left bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400"
                                style={{
                                    transform: isPaused ? "scaleX(1)" : "scaleX(0)",
                                    willChange: "transform",
                                    animation: isPaused
                                        ? "none"
                                        : `serviceSlideTimer ${autoSlideSeconds}s linear forwards`,
                                }}
                            />
                        </div>

                        {/* Subtle Inner Corner Accent */}
                        <div className="pointer-events-none absolute inset-2.5 rounded-tl-[3.8rem] rounded-br-[3.8rem] rounded-tr-xl rounded-bl-xl border border-white/[0.06]" />

                        {/* Animated Service Slide Content */}
                        <div key={selectedService.id} className="animate-leafSlide relative z-10">
                            {/* Top Row: Icon + Title + Category Tag */}
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                                <h4 className="text-xl sm:text-2xl 2xl:text-3xl font-extrabold text-white flex items-center gap-3">
                                    <span className="flex h-11 w-11 2xl:h-14 2xl:w-14 shrink-0 items-center justify-center rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-amber-400/20 border border-amber-400/40 text-amber-300">
                                        <DynamicIcon
                                            icon={selectedService.icon}
                                            iconKey={selectedService.iconKey}
                                            size={24}
                                        />
                                    </span>
                                    <span>{selectedService.title}</span>
                                </h4>

                                <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs 2xl:text-sm font-bold text-emerald-300">
                                    {selectedService.tag}
                                </span>
                            </div>

                            {/* Service Description */}
                            <p className="text-slate-200 text-sm sm:text-base 2xl:text-xl leading-relaxed mb-6">
                                {selectedService.description}
                            </p>

                            {/* Footer Schedule + Action Button */}
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-4 text-xs sm:text-sm 2xl:text-base text-slate-300">
                                <div className="flex items-center gap-2">
                                    <Clock className="h-4 w-4 2xl:h-5 2xl:w-5 text-amber-400 shrink-0" />
                                    <span>{selectedService.schedule}</span>
                                </div>

                                <a
                                    href={selectedService.href}
                                    className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-tl-2xl rounded-br-2xl rounded-tr-md rounded-bl-md bg-amber-400 px-5 py-2.5 2xl:px-6 2xl:py-3 text-xs 2xl:text-sm font-extrabold uppercase tracking-wider text-slate-950 transition hover:bg-amber-300"
                                >
                                    <span>{selectedService.actionText}</span>
                                    <ArrowUpRight className="h-4 w-4" />
                                </a>
                            </div>

                            {/* Interactive Slide Dots at Bottom */}
                            <div className="mt-5 flex items-center gap-2">
                                {visibleServices.map((srv, idx) => (
                                    <button
                                        key={srv.id || idx}
                                        type="button"
                                        onClick={() => setActiveIndex(idx)}
                                        aria-label={`Show ${srv.shortName}`}
                                        className={`h-2 rounded-full transition-all duration-300 ${idx === safeIndex
                                                ? "w-8 bg-amber-400"
                                                : "w-2 bg-white/25 hover:bg-white/50"
                                            }`}
                                    />
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
        @keyframes serviceSlideTimer {
          from {
            transform: scaleX(0);
          }
          to {
            transform: scaleX(1);
          }
        }
        @keyframes leafSlide {
          0% {
            opacity: 0;
            transform: translateX(18px);
          }
          100% {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .animate-leafSlide {
          animation: leafSlide 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          will-change: transform, opacity;
        }
      `}</style>
        </section>
    );
}