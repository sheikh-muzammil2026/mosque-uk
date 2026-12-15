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
} from "lucide-react";

export default function MosqueLocationAndFooter({
    mosqueName = "Al-Noor Grand Mosque & Islamic Centre",
    streetAddress = "142 Whitechapel High Street",
    city = "London",
    postcode = "E1 7PT",
    phone = "020 7946 0821",
    email = "info@alnoor-mosque.org.uk",
    charityNumber = "1184920",
    googleMapsEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2482.823934406152!2d-0.0725!3d51.5155!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNTHCsDMwJzU1LjgiTiAwwrAwNCcyMS4wIlc!5e0!3m2!1sen!2suk!4v1700000000000",
    directionsUrl = "https://maps.google.com/?q=E1+7PT",
}) {
    const [copiedPostcode, setCopiedPostcode] = useState(false);

    const handleCopyPostcode = () => {
        navigator.clipboard.writeText(postcode);
        setCopiedPostcode(true);
        setTimeout(() => setCopiedPostcode(false), 2000);
    };

    const [currentYear, setCurrentYear] = useState(2026);

    useEffect(() => {
        const timer = setTimeout(() => setCurrentYear(new Date().getFullYear()), 0);
        return () => clearTimeout(timer);
    }, []);

    return (
        <footer
            id="visit-us"
            className="relative w-full bg-[#040907] pt-14 sm:pt-20 2xl:pt-24 text-white border-t border-white/10"
        >
            {/* Ambient Subtle Glow */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 25% 20%, rgba(16, 185, 129, 0.08) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(217, 167, 74, 0.08) 0%, transparent 50%)",
                }}
            />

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

                    {/* Quick SatNav Postcode Copy Pill */}
                    <div className="inline-flex items-center gap-3 self-start lg:self-auto rounded-2xl border border-amber-400/30 bg-amber-400/10 px-4 py-2.5 2xl:px-6 2xl:py-3.5">
                        <MapPin className="h-5 w-5 2xl:h-6 2xl:w-6 text-amber-400 shrink-0" />
                        <div className="text-xs sm:text-sm 2xl:text-base">
                            <span className="text-slate-300">UK SatNav Postcode: </span>
                            <strong className="font-mono text-base sm:text-lg 2xl:text-2xl font-extrabold text-amber-300">
                                {postcode}
                            </strong>
                        </div>
                        <button
                            type="button"
                            onClick={handleCopyPostcode}
                            className="ml-1 inline-flex items-center gap-1 rounded-xl border border-white/15 bg-black/40 px-3 py-1.5 text-xs 2xl:text-sm font-bold text-white transition hover:border-amber-400/50 hover:text-amber-300"
                        >
                            {copiedPostcode ? (
                                <>
                                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                                    <span>Copied</span>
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
                        {/* Friday & Peak Parking Notice (Crucial for UK Mosques) */}
                        <div className="rounded-3xl border border-amber-400/30 bg-gradient-to-br from-amber-400/[0.12] to-[#081511]/95 p-6 sm:p-7 2xl:p-9 shadow-xl">
                            <div className="flex items-start gap-3.5">
                                <span className="flex h-11 w-11 2xl:h-13 2xl:w-13 shrink-0 items-center justify-center rounded-2xl bg-amber-400/20 text-amber-300">
                                    <AlertTriangle className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                </span>
                                <div>
                                    <h3 className="text-lg sm:text-xl 2xl:text-2xl font-extrabold text-amber-200">
                                        Jumu&apos;ah &amp; Taraweeh Parking Etiquette
                                    </h3>
                                    <p className="mt-2 text-xs sm:text-sm 2xl:text-lg leading-relaxed text-slate-200">
                                        Please do not block neighbours&apos; driveways, double yellow
                                        lines, or bus lanes. Respecting our neighbours is part of our
                                        Islamic character.
                                    </p>
                                </div>
                            </div>

                            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs sm:text-sm 2xl:text-base">
                                <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/35 p-3.5 2xl:p-4">
                                    <Car className="mt-0.5 h-4 w-4 2xl:h-5 2xl:w-5 shrink-0 text-amber-400" />
                                    <div>
                                        <p className="font-bold text-white">Mosque Rear Car Park</p>
                                        <p className="mt-0.5 text-slate-400">
                                            45 spaces available • Free for worshippers during Salah
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-2.5 rounded-2xl border border-white/10 bg-black/35 p-3.5 2xl:p-4">
                                    <Train className="mt-0.5 h-4 w-4 2xl:h-5 2xl:w-5 shrink-0 text-emerald-400" />
                                    <div>
                                        <p className="font-bold text-white">Public Transport</p>
                                        <p className="mt-0.5 text-slate-400">
                                            4 mins walk from Underground &amp; High Street Bus Stops
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Accessibility & Mosque Facilities */}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                            <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-5 sm:p-6 2xl:p-8">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-300">
                                        <Accessibility className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                    </span>
                                    <h4 className="text-base sm:text-lg 2xl:text-2xl font-bold text-white">
                                        Full Accessibility
                                    </h4>
                                </div>
                                <p className="mt-3 text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-300">
                                    Step-free ground floor entrance, lift access to all floors,
                                    accessible Wudu facilities, and dedicated Blue Badge bays.
                                </p>
                            </div>

                            <div className="rounded-3xl border border-white/12 bg-white/[0.04] p-5 sm:p-6 2xl:p-8">
                                <div className="flex items-center gap-3">
                                    <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 items-center justify-center rounded-xl bg-amber-400/15 text-amber-300">
                                        <Clock className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                    </span>
                                    <h4 className="text-base sm:text-lg 2xl:text-2xl font-bold text-white">
                                        Opening Hours
                                    </h4>
                                </div>
                                <p className="mt-3 text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-300">
                                    Open daily from 30 minutes before Fajr until 30 minutes after
                                    Isha Jama&apos;ah. Separate Sisters&apos; Wudu &amp; Prayer Hall.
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
                                className="inline-flex items-center gap-2 rounded-xl bg-amber-400 px-4 py-2.5 2xl:px-5 2xl:py-3 text-xs sm:text-sm 2xl:text-base font-extrabold text-slate-950 transition hover:bg-amber-300"
                            >
                                <span>Get Directions</span>
                                <ExternalLink className="h-4 w-4" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Footer Links & UK Charity Registration Bar */}
                <div className="mt-14 2xl:mt-20 border-t border-white/10 pt-10 pb-8">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 2xl:gap-12">
                        {/* Brand Column */}
                        <div className="lg:col-span-2">
                            <div className="flex items-center gap-3">
                                <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/15 text-amber-300">
                                    <Compass className="h-5 w-5 2xl:h-6 2xl:w-6" />
                                </span>
                                <div>
                                    <p className="text-base sm:text-lg 2xl:text-2xl font-extrabold text-white">
                                        {mosqueName}
                                    </p>
                                    <p className="text-xs 2xl:text-sm text-amber-300/90">
                                        UK Registered Charity No. {charityNumber}
                                    </p>
                                </div>
                            </div>

                            <p className="mt-4 max-w-xl text-xs sm:text-sm 2xl:text-base leading-relaxed text-slate-400">
                                Serving the British Muslim community through daily congregational
                                prayers, Qur&apos;anic education, family welfare, and open
                                interfaith dialogue.
                            </p>
                        </div>

                        {/* Quick Navigation */}
                        <div>
                            <h5 className="text-xs 2xl:text-sm font-bold uppercase tracking-wider text-amber-400">
                                Quick Links
                            </h5>
                            <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm 2xl:text-base text-slate-300">
                                <li>
                                    <a href="#" className="hover:text-amber-300 transition">
                                        Daily Salah Timetable
                                    </a>
                                </li>
                                <li>
                                    <a href="#announcements" className="hover:text-amber-300 transition">
                                        Live Mosque Announcements
                                    </a>
                                </li>
                                <li>
                                    <a href="#services" className="hover:text-amber-300 transition">
                                        Madrasah &amp; Nikah Services
                                    </a>
                                </li>
                                <li>
                                    <a href="#donate" className="hover:text-amber-300 transition">
                                        Donate &amp; Gift Aid
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href="/dashboard/tv-control"
                                        className="text-slate-400 hover:text-amber-300 transition"
                                    >
                                        Committee Login
                                    </a>
                                </li>
                            </ul>
                        </div>

                        {/* Direct Contact */}
                        <div>
                            <h5 className="text-xs 2xl:text-sm font-bold uppercase tracking-wider text-amber-400">
                                Contact Office
                            </h5>
                            <ul className="mt-3.5 space-y-2.5 text-xs sm:text-sm 2xl:text-base text-slate-300">
                                <li className="flex items-center gap-2">
                                    <MapPin className="h-4 w-4 text-amber-400 shrink-0" />
                                    <span>
                                        {streetAddress}, {city} {postcode}
                                    </span>
                                </li>
                                <li>
                                    <a
                                        href={`tel:${phone.replace(/\s+/g, "")}`}
                                        className="flex items-center gap-2 hover:text-amber-300 transition"
                                    >
                                        <Phone className="h-4 w-4 text-amber-400 shrink-0" />
                                        <span>{phone}</span>
                                    </a>
                                </li>
                                <li>
                                    <a
                                        href={`mailto:${email}`}
                                        className="flex items-center gap-2 hover:text-amber-300 transition"
                                    >
                                        <Mail className="h-4 w-4 text-amber-400 shrink-0" />
                                        <span>{email}</span>
                                    </a>
                                </li>

                            </ul>
                        </div>
                    </div>

                    {/* Copyright Bottom Strip */}
                    <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs 2xl:text-sm text-slate-400 sm:flex-row">
                        <p>
                            © {currentYear} {mosqueName}. All rights reserved.
                        </p>
                        <div className="flex items-center gap-5">
                            <a href="#safeguarding" className="hover:text-white transition">
                                Safeguarding Policy
                            </a>
                            <a href="#privacy" className="hover:text-white transition">
                                Privacy &amp; GDPR
                            </a>
                            <a href="#monthly-timetable" className="hover:text-white transition">
                                Monthly Salah PDF
                            </a>

                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}