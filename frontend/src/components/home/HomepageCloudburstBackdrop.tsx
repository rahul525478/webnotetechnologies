"use client";

import React from "react";

/**
 * Element 1 (Cloudburst — Soft Gradient Morphing) & Element 4 (Glasswave — Glass-like Moving Elements).
 * Renders calm, continuous liquid gradient clouds and drifting frosted-glass panels behind the homepage.
 */
export function HomepageCloudburstBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#eef3fc]"
    >
      {/* Cloudburst: Flowing liquid pastel gradient clouds */}
      <div
        className="cloudburst-blob-a absolute -top-32 -left-24 w-[420px] sm:w-[680px] h-[420px] sm:h-[680px] opacity-65 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 35% 35%, rgba(96, 165, 250, 0.55), rgba(165, 180, 252, 0.35) 55%, transparent 78%)",
        }}
      />
      <div
        className="cloudburst-blob-b absolute top-1/4 -right-28 w-[380px] sm:w-[620px] h-[380px] sm:h-[620px] opacity-60 blur-3xl"
        style={{
          background:
            "radial-gradient(circle at 60% 40%, rgba(103, 232, 249, 0.48), rgba(196, 181, 253, 0.35) 55%, transparent 78%)",
        }}
      />
      <div
        className="cloudburst-blob-a absolute -bottom-32 left-1/4 w-[420px] sm:w-[700px] h-[420px] sm:h-[700px] opacity-55 blur-3xl"
        style={{
          animationDelay: "-7s",
          background:
            "radial-gradient(circle at 50% 50%, rgba(110, 231, 183, 0.38), rgba(147, 197, 253, 0.34) 55%, transparent 78%)",
        }}
      />

      {/* Glasswave: Drifting translucent frosted-glass panels */}
      <div
        className="glasswave-panel hidden md:block absolute top-28 left-[8%] w-44 h-28 rounded-3xl bg-white/35 backdrop-blur-xl border border-white/75 shadow-[0_14px_40px_-10px_rgba(37,99,235,0.12)]"
        style={{ animationDelay: "0s" }}
      />
      <div
        className="glasswave-panel hidden lg:block absolute top-[46%] right-[6%] w-52 h-32 rounded-3xl bg-white/30 backdrop-blur-xl border border-white/70 shadow-[0_14px_40px_-10px_rgba(99,102,241,0.12)]"
        style={{ animationDelay: "-4s" }}
      />
      <div
        className="glasswave-panel hidden md:block bottom-24 left-[12%] w-36 h-24 rounded-3xl bg-white/30 backdrop-blur-xl border border-white/70 shadow-[0_14px_40px_-10px_rgba(6,182,212,0.12)]"
        style={{ animationDelay: "-2s" }}
      />

      {/* Soft editorial light veil for guaranteed typography contrast */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f4f7fd]/55 via-[#eef2fa]/45 to-[#e8eef9]/65" />
    </div>
  );
}
