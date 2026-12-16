"use client";

import React from "react";
import { Compass, Sparkles } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export default function LoadingPage() {
    return (
        <div
            role="status"
            aria-live="polite"
            className="relative min-h-screen w-full overflow-hidden bg-[#040908] text-white flex flex-col items-center justify-center px-4 select-none"
        >
            {/* Custom Geometric Star & Orbital Loader Animations */}
            <style jsx>{`
        .octagon-loader-outer {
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
        .octagon-loader-inner {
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
        @keyframes spinClockwise {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }
        @keyframes spinCounterClockwise {
          0% {
            transform: rotate(360deg);
          }
          100% {
            transform: rotate(0deg);
          }
        }
        @keyframes loadingSweep {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(250%);
          }
        }
        @keyframes corePulse {
          0%, 100% {
            transform: scale(1);
            opacity: 0.9;
          }
          50% {
            transform: scale(1.08);
            opacity: 1;
          }
        }
        .anim-star-cw {
          animation: spinClockwise 12s linear infinite;
        }
        .anim-star-ccw {
          animation: spinCounterClockwise 16s linear infinite;
        }
        .anim-sweep {
          animation: loadingSweep 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
        .anim-core {
          animation: corePulse 2.4s ease-in-out infinite;
        }
      `}</style>

            {/* Ambient Emerald & Gold Radial Glow */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/3 left-1/3 h-[380px] w-[380px] rounded-full bg-emerald-500/15 blur-[130px]"
            />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1/3 right-1/3 h-[380px] w-[380px] rounded-full bg-amber-400/15 blur-[130px]"
            />

            {/* Chamfered Octagon Shield Loader Frame */}
            <div className="relative z-10 w-full max-w-md p-[1.5px] octagon-loader-outer bg-gradient-to-br from-amber-300/70 via-amber-500/35 to-emerald-400/55 shadow-[0_25px_80px_rgba(0,0,0,0.9)]">
                <div className="relative w-full octagon-loader-inner bg-gradient-to-b from-[#0e261e]/95 via-[#071510]/95 to-[#040a08]/98 px-8 py-10 text-center backdrop-blur-2xl">
                    {/* Bismillah Header */}
                    <p className="text-xs sm:text-sm font-medium tracking-[0.25em] text-amber-300/90">
                        بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيم
                    </p>

                    {/* Sacred 8-Point Geometric Star Spinner */}
                    <div className="relative mx-auto my-7 flex h-28 w-28 items-center justify-center">
                        {/* Outer Rotating Square */}
                        <div
                            aria-hidden="true"
                            className="anim-star-cw absolute inset-1 rounded-2xl border-2 border-amber-400/65 shadow-[0_0_25px_rgba(251,191,36,0.25)]"
                        />
                        {/* Counter-Rotating Diamond Square (Forms 8-Point Islamic Star) */}
                        <div
                            aria-hidden="true"
                            className="anim-star-ccw absolute inset-1 rounded-2xl border-2 border-emerald-400/65"
                            style={{ transform: "rotate(45deg)" }}
                        />
                        {/* Inner Orbit Ring */}
                        <div
                            aria-hidden="true"
                            className="absolute inset-4 rounded-full border border-dashed border-amber-200/40"
                        />
                        {/* Center Glowing Compass Core */}
                        <div className="anim-core relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-amber-300/50 bg-gradient-to-br from-amber-400/25 to-emerald-500/20 text-amber-300 shadow-[0_0_30px_rgba(251,191,36,0.35)]">
                            <Compass className="h-7 w-7" />
                        </div>
                    </div>

                    {/* Mosque Name */}
                    <h2 className="text-lg sm:text-xl font-extrabold tracking-wide text-white">
                        {siteConfig?.mosqueName || "Al-Noor Grand Mosque"}
                    </h2>

                    {/* Status Text */}
                    <div className="mt-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-amber-300">
                        <Sparkles className="h-3.5 w-3.5 animate-pulse" />
                        <span>Loading Live Timetable &amp; Portal...</span>
                    </div>

                    {/* Smooth Shimmer Progress Bar */}
                    <div className="mx-auto mt-6 h-1.5 w-56 overflow-hidden rounded-full bg-white/10">
                        <div className="anim-sweep h-full w-24 rounded-full bg-gradient-to-r from-emerald-400 via-amber-300 to-amber-500" />
                    </div>
                </div>
            </div>
        </div>
    );
}