"use client";

import React, { useState } from "react";
import {
    HelpCircle,
    ChevronDown,
    Sparkles,
    Footprints,
    Users,
    CalendarCheck,
    PhoneCall,
    BookOpen,
    ShieldCheck,
} from "lucide-react";
import useSectionInView from "@/hooks/useSectionInView";
import { resolveIcon } from "@/lib/iconMap";

const DEFAULT_FAQS = [
    {
        id: "faq-1",
        category: "Visiting & Etiquette",
        question: "Can non-Muslim neighbours or school groups visit the mosque?",
        answer:
            "Yes, everyone is warmly welcome. We host guided mosque tours for local schools, faith groups, and neighbours throughout the week. Please dress modestly (covering shoulders and knees) and remove shoes at the entrance shoe racks before stepping onto the prayer hall carpet.",
    },
    {
        id: "faq-2",
        category: "Jumu'ah & Parking",
        question: "What time should I arrive for Jumu'ah prayer and where can I park?",
        answer:
            "We recommend arriving at least 20 minutes before the Khutbah. Our rear mosque car park provides 45 free spaces for worshippers. During peak Friday hours, please use nearby public pay-and-display bays and never block neighbours' driveways or bus lanes.",
    },
    {
        id: "faq-3",
        category: "Sisters & Families",
        question: "Are there dedicated facilities for sisters and mothers with young children?",
        answer:
            "Yes. Sisters have a dedicated entrance, private Wudu (ablution) area, and spacious prayer hall on the first floor with step-free lift access and live audio-visual relay from the main Mihrab.",
    },
    {
        id: "faq-4",
        category: "Madrasah & Education",
        question: "How do I enrol my child in the Evening or Weekend Madrasah?",
        answer:
            "Children aged 5 to 16 can join our structured Qa'idah, Qur'an Tajweed, and Islamic Studies classes. You can submit an online enquiry through our Services section or visit the Madrasah office Monday to Friday between 5:00 PM and 7:00 PM.",
    },
    {
        id: "faq-5",
        category: "Nikah & Janazah",
        question: "Does the mosque issue official Islamic Nikah certificates and handle Janazah?",
        answer:
            "Yes. Our resident Imams conduct Islamic Nikah ceremonies with official mosque certification and pre-marital guidance. For bereavement and Janazah arrangements, our 24/7 funeral helpline coordinates Ghusl, Kafan, prayer, and local UK Muslim burial logistics.",
    },
    {
        id: "faq-6",
        category: "Donations & Zakat",
        question: "Is my Zakat kept separate from general mosque funds and eligible for Gift Aid?",
        answer:
            "Yes, we operate a strict 100% Zakat distribution policy in a ring-fenced fund for eligible recipients. If you are a UK taxpayer, selecting Gift Aid allows us to reclaim an extra 25p from HMRC on every £1 donated at zero extra cost to you.",
    },
];

const VISITOR_STEPS = [
    {
        icon: Footprints,
        title: "Shoes Off at Entrance",
        detail: "Use the numbered shoe racks in the foyer before entering carpeted areas.",
    },
    {
        icon: Users,
        title: "Modest Dress & Welcome Desk",
        detail: "Loose, modest attire is appreciated; scarves are available at reception.",
    },
    {
        icon: BookOpen,
        title: "Quiet & Respectful Atmosphere",
        detail: "Switch mobile phones to silent and feel free to observe Salah from the back.",
    },
];

export default function MosqueFaqAndVisitorSection({
    faqs = DEFAULT_FAQS,
    visitorSteps = VISITOR_STEPS,
    officePhone = "020 7946 0821",
    visitBookingHref = "#visit-us",
}) {
    const activeFaqs =
        Array.isArray(faqs) && faqs.length > 0 ? faqs : DEFAULT_FAQS;
    const activeVisitorSteps =
        Array.isArray(visitorSteps) && visitorSteps.length > 0
            ? visitorSteps
            : VISITOR_STEPS;

    const { ref: sectionRef, isInView } = useSectionInView();
    const [openId, setOpenId] = useState(activeFaqs[0]?.id || "faq-1");

    const toggleFaq = (id) => {
        setOpenId((prev) => (prev === id ? "" : id));
    };

    return (
        <section
            ref={sectionRef}
            id="faqs"
            className={`relative w-full overflow-hidden bg-[#040908] py-16 sm:py-24 2xl:py-28 text-white border-t border-white/10${!isInView ? " section-paused" : ""}`}
        >
            {/* Ambient Radial Lighting */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/4 right-1/5 h-[480px] w-[480px] rounded-full bg-amber-400/[0.09] blur-[75px] md:blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1/4 left-1/5 h-[480px] w-[480px] rounded-full bg-emerald-500/[0.08] blur-[75px] md:blur-[140px]"
            />

            <div className="relative z-10 mx-auto w-full max-w-[94vw] 2xl:max-w-[1760px] px-4">
                {/* Top Editorial Header */}
                <div className="mb-12 2xl:mb-16 flex flex-col justify-between gap-6 border-b border-white/10 pb-7 lg:flex-row lg:items-end">
                    <div className="max-w-3xl 2xl:max-w-4xl">
                        <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/30 bg-amber-400/[0.08] px-4 py-1 text-xs sm:text-sm 2xl:text-base font-bold uppercase tracking-[0.24em] text-amber-300">
                            <Sparkles className="h-3.5 w-3.5" />
                            <span>Visitor Guide &amp; Helpdesk</span>
                        </div>
                        <h2 className="mt-2.5 text-3xl sm:text-5xl 2xl:text-6xl font-black tracking-tight text-white">
                            Frequently Asked{" "}
                            <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300 bg-clip-text text-transparent">
                                Questions
                            </span>
                        </h2>
                        <p className="mt-3 text-sm sm:text-base 2xl:text-xl leading-relaxed text-slate-300">
                            Helpful guidance for worshippers, families, new Muslims, and
                            community guests visiting our mosque.
                        </p>
                    </div>

                    <a
                        href={`tel:${officePhone.replace(/\s+/g, "")}`}
                        className="inline-flex items-center gap-2.5 self-start lg:self-auto rounded-full border border-emerald-400/35 bg-emerald-500/10 px-5 py-2.5 2xl:px-6 2xl:py-3 text-xs sm:text-sm 2xl:text-base font-bold text-emerald-200 backdrop-blur-md transition hover:border-emerald-300 hover:bg-emerald-500/20"
                    >
                        <PhoneCall className="h-4 w-4 text-emerald-400" />
                        <span>Need Help? Call {officePhone}</span>
                    </a>
                </div>

                {/* 12-COLUMN SPLIT: Left 5 Cols Visitor Etiquette Shield | Right 7 Cols Interactive Leaf Accordion */}
                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 2xl:gap-12">
                    {/* LEFT 5 COLS: First-Time Visitor Etiquette Card (Octagonal Shield) */}
                    <div className="lg:col-span-5 p-[1.5px] faq-octagon-outer bg-gradient-to-br from-amber-300/70 via-amber-500/30 to-emerald-400/55 shadow-[0_25px_75px_rgba(0,0,0,0.85)]">
                        <div className="relative faq-octagon-inner bg-gradient-to-b from-[#102820]/95 via-[#071510]/95 to-[#040a08]/98 p-7 sm:p-9 2xl:p-11 backdrop-blur-md md:backdrop-blur-2xl">
                            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1 text-xs 2xl:text-sm font-extrabold uppercase tracking-wider text-emerald-300">
                                <ShieldCheck className="h-4 w-4" />
                                <span>New Visitor Etiquette</span>
                            </div>

                            <h3 className="mt-4 text-2xl sm:text-3xl 2xl:text-4xl font-black text-white leading-tight">
                                First Time Visiting a Mosque?
                            </h3>

                            <p className="mt-2.5 text-xs sm:text-sm 2xl:text-lg leading-relaxed text-slate-300">
                                Whether you are attending prayer, exploring Islam, or visiting
                                with a local school group, our volunteers are here to make you
                                feel at home.
                            </p>

                            {/* 3 Etiquette Steps */}
                            <div className="mt-6 space-y-3.5">
                                {activeVisitorSteps.map((step, idx) => {
                                    const IconComp = resolveIcon(
                                        step.icon || step.iconKey,
                                        BookOpen
                                    );
                                    return (
                                        <div
                                            key={step.id || idx}
                                            className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-black/45 p-4 2xl:p-5"
                                        >
                                            <span className="flex h-10 w-10 2xl:h-12 2xl:w-12 shrink-0 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-400/15 text-amber-300">
                                                <IconComp className="h-5 w-5" />
                                            </span>
                                            <div>
                                                <p className="text-sm sm:text-base 2xl:text-xl font-extrabold text-white">
                                                    {step.title}
                                                </p>
                                                <p className="mt-0.5 text-xs sm:text-sm 2xl:text-base text-slate-400">
                                                    {step.detail}
                                                </p>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Book a Guided Mosque Visit CTA */}
                            <a
                                href={visitBookingHref}
                                className="mt-7 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 px-6 py-3.5 2xl:py-4 text-xs sm:text-sm 2xl:text-base font-black uppercase tracking-wider text-slate-950 shadow-lg shadow-amber-400/20 transition hover:scale-[1.01] hover:brightness-110"
                            >
                                <CalendarCheck className="h-4 w-4 2xl:h-5 2xl:w-5" />
                                <span>Plan Your Visit &amp; Directions</span>
                            </a>
                        </div>
                    </div>

                    {/* RIGHT 7 COLS: Interactive Accordion FAQs (Asymmetric Leaf Items) */}
                    <div className="lg:col-span-7 space-y-3.5 2xl:space-y-4">
                        {activeFaqs.map((item, idx) => {
                            const isOpen = openId === item.id;

                            return (
                                <div
                                    key={item.id}
                                    className={`overflow-hidden rounded-tl-[2.25rem] rounded-br-[2.25rem] rounded-tr-xl rounded-bl-xl border transition-all duration-300 backdrop-blur-md md:backdrop-blur-xl ${isOpen
                                            ? "border-amber-400/60 border-l-4 border-l-amber-400 bg-gradient-to-br from-[#0e241d]/95 via-[#071410]/95 to-[#040a08]/98 shadow-[0_18px_50px_rgba(0,0,0,0.75)]"
                                            : "border-white/12 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]"
                                        }`}
                                >
                                    <button
                                        type="button"
                                        onClick={() => toggleFaq(item.id)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-4 px-6 py-5 2xl:px-8 2xl:py-6 text-left focus:outline-none"
                                    >
                                        <div className="flex items-start sm:items-center gap-3.5">
                                            <span
                                                className={`mt-0.5 sm:mt-0 flex h-8 w-8 2xl:h-10 2xl:w-10 shrink-0 items-center justify-center rounded-full font-mono text-xs 2xl:text-sm font-black transition-colors ${isOpen
                                                        ? "bg-amber-400 text-slate-950"
                                                        : "border border-white/15 bg-black/50 text-amber-300"
                                                    }`}
                                            >
                                                0{idx + 1}
                                            </span>

                                            <div>
                                                <span className="block text-[10px] 2xl:text-xs font-extrabold uppercase tracking-widest text-emerald-300 mb-0.5">
                                                    {item.category}
                                                </span>
                                                <h4
                                                    className={`text-base sm:text-lg 2xl:text-2xl font-extrabold leading-snug transition-colors ${isOpen ? "text-amber-200" : "text-white"
                                                        }`}
                                                >
                                                    {item.question}
                                                </h4>
                                            </div>
                                        </div>

                                        <span
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen
                                                    ? "rotate-180 border-amber-400/50 bg-amber-400/20 text-amber-300"
                                                    : "border-white/15 bg-black/40 text-slate-300"
                                                }`}
                                        >
                                            <ChevronDown className="h-5 w-5" />
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div className="px-6 pb-6 pt-1 pl-[4.25rem] 2xl:px-8 2xl:pb-7 2xl:pl-[5rem]">
                                            <div className="border-t border-white/10 pt-3.5 text-xs sm:text-sm 2xl:text-lg leading-relaxed text-slate-200">
                                                {item.answer}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Custom Octagon Clip-Path */}
            <style jsx>{`
        .faq-octagon-outer {
          clip-path: polygon(
            22px 0%,
            calc(100% - 22px) 0%,
            100% 22px,
            100% calc(100% - 22px),
            calc(100% - 22px) 100%,
            22px 100%,
            0% calc(100% - 22px),
            0% 22px
          );
        }
        .faq-octagon-inner {
          clip-path: polygon(
            21px 0%,
            calc(100% - 21px) 0%,
            100% 21px,
            100% calc(100% - 21px),
            calc(100% - 21px) 100%,
            21px 100%,
            0% calc(100% - 21px),
            0% 21px
          );
        }
      `}</style>
        </section>
    );
}