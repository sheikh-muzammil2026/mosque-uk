"use client";

import React from "react";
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

const DEFAULT_SERVICES = [
    {
        id: "maktab",
        icon: BookOpen,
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
}) {
    return (
        <section
            id="services"
            className="relative w-full bg-[#060e0b] py-14 sm:py-20 2xl:py-24 text-white border-t border-white/10"
        >
            {/* Subtle Ambient Background Lighting */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 50% 0%, rgba(217, 167, 74, 0.09) 0%, transparent 55%)",
                }}
            />

            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4">
                {/* Top Section Heading + UK Helpline Pill */}
                <div className="mb-10 2xl:mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                    <div className="max-w-3xl 2xl:max-w-4xl">
                        <p className="text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-[0.22em] text-amber-400">
                            Serving Our Community
                        </p>
                        <h2 className="mt-1.5 text-2xl sm:text-4xl 2xl:text-5xl font-extrabold tracking-tight text-white">
                            Mosque Services, Madrasah &amp; Pastoral Care
                        </h2>
                        <p className="mt-3 text-sm sm:text-base 2xl:text-xl leading-relaxed text-slate-300">
                            Dedicated to nurturing faith, education, and family welfare across
                            every stage of life in our local community.
                        </p>
                    </div>

                    {/* Emergency Janazah / Office Quick Call Card */}
                    <div className="flex items-center gap-3.5 rounded-2xl border border-amber-400/25 bg-amber-400/10 px-5 py-3.5 2xl:px-7 2xl:py-4 shrink-0">
                        <span className="flex h-11 w-11 2xl:h-13 2xl:w-13 items-center justify-center rounded-xl bg-amber-400 text-slate-950">
                            <PhoneCall className="h-5 w-5 2xl:h-6 2xl:w-6" />
                        </span>
                        <div>
                            <p className="text-[11px] 2xl:text-xs font-bold uppercase tracking-wider text-amber-300">
                                Mosque Office &amp; Janazah Line
                            </p>
                            <a
                                href={`tel:${emergencyPhone.replace(/\s+/g, "")}`}
                                className="font-mono text-lg sm:text-xl 2xl:text-2xl font-extrabold text-white hover:text-amber-200 transition"
                            >
                                {emergencyPhone}
                            </a>
                        </div>
                    </div>
                </div>

                {/* 6-Card Services Grid (3 Columns on Desktop & Large TV Screens) */}
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 2xl:gap-8">
                    {services.map((service) => {
                        const IconComponent = service.icon;

                        return (
                            <div
                                key={service.id}
                                className="group relative flex flex-col justify-between rounded-3xl border border-white/12 bg-gradient-to-b from-white/[0.06] to-[#081511]/90 p-6 sm:p-7 2xl:p-10 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:border-amber-400/45 hover:shadow-[0_20px_50px_rgba(0,0,0,0.6)]"
                            >
                                <div>
                                    {/* Icon + Category Badge */}
                                    <div className="flex items-center justify-between gap-3">
                                        <span className="flex h-12 w-12 2xl:h-15 2xl:w-15 items-center justify-center rounded-2xl border border-amber-400/30 bg-amber-400/15 text-amber-300 transition-colors group-hover:bg-amber-400 group-hover:text-slate-950">
                                            <IconComponent className="h-6 w-6 2xl:h-7 2xl:w-7" />
                                        </span>

                                        <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-1 2xl:px-4 2xl:py-1.5 text-xs 2xl:text-sm font-semibold text-emerald-200">
                                            {service.tag}
                                        </span>
                                    </div>

                                    {/* Title & Description */}
                                    <h3 className="mt-5 text-xl sm:text-2xl 2xl:text-3xl font-extrabold text-white group-hover:text-amber-200 transition-colors">
                                        {service.title}
                                    </h3>

                                    <p className="mt-3 text-sm sm:text-base 2xl:text-lg leading-relaxed text-slate-300">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Bottom Schedule + Link */}
                                <div className="mt-6 border-t border-white/10 pt-4">
                                    <div className="flex items-start gap-2 text-xs sm:text-sm 2xl:text-base font-medium text-slate-300">
                                        <Clock className="mt-0.5 h-4 w-4 2xl:h-5 2xl:w-5 shrink-0 text-amber-400" />
                                        <span>{service.schedule}</span>
                                    </div>

                                    <a
                                        href={service.href}
                                        className="mt-4 inline-flex items-center gap-1.5 text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-wider text-amber-300 transition hover:text-amber-200"
                                    >
                                        <span>{service.actionText}</span>
                                        <ArrowUpRight className="h-4 w-4 2xl:h-5 2xl:w-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                    </a>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}