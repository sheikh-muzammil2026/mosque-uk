"use client";

import React from "react";
import Link from "next/link";
import {
    Compass,
    Wrench,
    Home,
    Clock,
    Sparkles,
    ArrowLeft,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export default function NotFoundPage() {
    return (
        <main className="relative min-h-screen w-full overflow-hidden bg-[#040908] text-white flex flex-col items-center justify-center px-4 py-12 select-none selection:bg-amber-400/30">
            {/* Custom Octagon Shield & Orbital Glow Animations */}
            <style jsx>{`
        .octagon-shield-outer {
          clip-path: polygon(
            24px 0%,
            calc(100% - 24px) 0%,
            100% 24px,
            100% calc(100% - 24px),
            calc(100% - 24px) 100%,
            24px 100%,
            0% calc(100% - 24px),
            0% 24px
          );
        }
        .octagon-shield-inner {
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
        @keyframes spinSlow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes floatGentle {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-8px);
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
        .anim-spin-slow {
          animation: spinSlow 32s linear infinite;
        }
        .anim-float {
          animation: floatGentle 4.5s ease-in-out infinite;
        }
        .anim-shimmer {
          animation: shimmerSweep 3.8s ease-in-out infinite;
        }
      `}</style>

            {/* Ambient Emerald & Gold Radial Lighting */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/4 left-1/4 h-[420px] w-[420px] rounded-full bg-emerald-500/15 blur-[140px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1/4 right-1/4 h-[420px] w-[420px] rounded-full bg-amber-400/15 blur-[140px]"
            />

            {/* Decorative Rotating Geometric Star Frame Behind Card */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute h-[340px] w-[340px] sm:h-[460px] sm:w-[460px] opacity-20"
            >
                <div className="anim-spin-slow absolute inset-4 rounded-3xl border border-amber-300/60" />
                <div
                    className="anim-spin-slow absolute inset-4 rounded-3xl border border-emerald-400/60"
                    style={{ animationDirection: "reverse", transform: "rotate(45deg)" }}
                />
            </div>

            {/* Main Chamfered Octagon Shield Card */}
            <div className="relative z-10 w-full max-w-2xl p-[1.5px] octagon-shield-outer bg-gradient-to-br from-amber-300/70 via-amber-500/35 to-emerald-400/55 shadow-[0_30px_100px_rgba(0,0,0,0.9)]">
                <div className="relative w-full octagon-shield-inner overflow-hidden bg-gradient-to-b from-[#0e261e]/95 via-[#071510]/95 to-[#040a08]/98 px-6 py-10 sm:px-12 sm:py-14 text-center backdrop-blur-2xl">
                    {/* Shimmer Sweep Line */}
                    <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-amber-200/15 to-transparent anim-shimmer"
                    />

                    {/* Top Mosque Identity Pill */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/45 px-4 py-1.5 text-xs sm:text-sm font-bold text-slate-200">
                        <Compass className="h-4 w-4 text-amber-400" />
                        <span>{siteConfig?.mosqueName || "Mosque Digital Portal"}</span>
                    </div>

                    {/* Floating Maintenance Icon Badge */}
                    <div className="anim-float mx-auto mt-7 flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-400/40 bg-amber-400/15 text-amber-300 shadow-[0_0_35px_rgba(251,191,36,0.25)]">
                        <Wrench className="h-9 w-9" />
                    </div>

                    {/* Status Pill */}
                    <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/15 px-4 py-1 text-xs sm:text-sm font-extrabold uppercase tracking-[0.2em] text-amber-300">
                        <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                        <span>Page Under Maintenance</span>
                    </div>

                    {/* Main English Headline */}
                    <h1 className="mt-4 text-3xl sm:text-5xl font-black tracking-tight text-white">
                        This Page is Currently{" "}
                        <span className="bg-gradient-to-r from-amber-200 via-amber-400 to-emerald-300 bg-clip-text text-transparent">
                            Under Construction
                        </span>
                    </h1>

                    {/* Clear English Sub-message */}
                    <p className="mx-auto mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-slate-300">
                        We are actively working on this section to serve our community
                        better. Please check back shortly—in the meantime, you can view live
                        Salah timings or return to the homepage.
                    </p>

                    {/* Animated Progress Indicator */}
                    <div className="mx-auto mt-7 max-w-md">
                        <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                            <span>Development Status</span>
                            <span className="text-emerald-300">In Progress...</span>
                        </div>
                        <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                            <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400 animate-pulse" />
                        </div>
                    </div>

                    {/* Action Navigation Buttons */}
                    <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500 px-6 py-3 text-xs sm:text-sm font-extrabold uppercase tracking-wider text-slate-950 shadow-lg shadow-amber-400/25 transition hover:scale-105 hover:brightness-110"
                        >
                            <Home className="h-4 w-4" />
                            <span>Back to Homepage</span>
                        </Link>

                        <Link
                            href="/tv"
                            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-6 py-3 text-xs sm:text-sm font-bold uppercase tracking-wider text-emerald-200 transition hover:border-emerald-300 hover:bg-emerald-500/25"
                        >
                            <Clock className="h-4 w-4 text-emerald-300" />
                            <span>Live Salah Display</span>
                        </Link>

                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-xs sm:text-sm font-semibold text-slate-300 transition hover:border-white/35 hover:text-white"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            <span>Go Back</span>
                        </button>
                    </div>
                </div>
            </div>
        </main>
    );
}