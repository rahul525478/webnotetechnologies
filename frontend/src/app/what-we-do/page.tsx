import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Services3DCanvas } from "@/components/canvas3d/Services3DCanvas";
import { SERVICES_CATALOG } from "@/data/company";
import {
  AnimatedGridBackdrop,
  BlurTextReveal,
  FadeSlideIn,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";
import { WhatWeDoCatalogClient } from "@/components/sections/WhatWeDoCatalogClient";

export const metadata: Metadata = {
  title: "What We Do | Enterprise Services & Solutions | WebNote Technologies",
  description:
    "Comprehensive digital engineering, web development, mobile apps, AI automation, SEO, and US digital marketing solutions.",
};

export default function WhatWeDoPage() {
  return (
    <div className="bg-[#FAF9F6] text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <section className="relative py-16 sm:py-20 overflow-hidden bg-gradient-to-b from-white via-[#F5F8FF] to-[#FAF9F6] border-b border-slate-200/80">
        <AnimatedGridBackdrop variant="indigo" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <FadeSlideIn trigger="mount" y={10}>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold text-blue-700 bg-white/95 border border-blue-200/80 mb-6 shadow-xs backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  <span>Enterprise Service Directory</span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text="Full-Lifecycle Digital Engineering & Strategic Growth"
                as="h1"
                className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-6"
              />

              <FadeSlideIn trigger="mount" delay={0.18}>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 font-normal">
                  From scalable cloud architectures and mission-critical web applications to automated AI agent workflows and high-conversion US digital marketing campaigns, we engineer software that drives real enterprise revenue.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#151514] text-white font-bold text-sm hover:bg-black shadow-md transition-all hover:scale-[1.01]"
                  >
                    Request Technical Proposal
                  </Link>
                  <a
                    href="#services-grid"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-white/95 border border-slate-200/90 text-slate-700 font-bold text-sm hover:bg-white shadow-xs backdrop-blur-sm transition-all hover:scale-[1.01]"
                  >
                    Browse 9 Core Services
                  </a>
                </div>
              </FadeSlideIn>
            </div>

            <FadeSlideIn trigger="mount" delay={0.12}>
              <div className="h-[280px] sm:h-[360px] lg:h-[420px] rounded-3xl glass-surface p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <Services3DCanvas className="w-full h-full" />
              </div>
            </FadeSlideIn>
          </div>
        </div>
      </section>

      <section id="services-grid" className="py-20 sm:py-24 relative overflow-hidden gradient-mesh-cyan">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeSlideIn className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-white/95 px-3.5 py-1.5 rounded-full border border-blue-200/70 shadow-xs backdrop-blur-md">
              Complete Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 mt-4 tracking-tight">
              Specialized Engineering Disciplines
            </h2>
            <p className="text-slate-600 mt-4 leading-relaxed font-normal text-base sm:text-lg">
              Explore our domain-specific capabilities built to scale seamlessly from seed to multinational enterprise operations.
            </p>
          </FadeSlideIn>

          <WhatWeDoCatalogClient services={SERVICES_CATALOG} />
        </div>
      </section>

      <section className="py-16 sm:py-20 relative overflow-hidden gradient-mesh-warm border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <FadeSlideIn>
            <SpotlightGlassCard
              shimmerBorder
              hoverLift={false}
              className="max-w-3xl mx-auto p-7 sm:p-12 lg:p-14 rounded-3xl bg-gradient-to-br from-white/95 via-blue-50/50 to-indigo-50/50"
            >
              <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">
                Need a Dedicated Engineering Pod or Cross-Functional Team?
              </h2>
              <p className="text-slate-600 max-w-2xl mx-auto mb-8 leading-relaxed font-normal text-sm sm:text-base">
                We assemble dedicated sprint teams within 5 business days, aligned to your timezone, tools, and technical requirements.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-8 py-3.5 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all hover:scale-[1.01]"
                >
                  <span>Discuss Engagement Models</span>
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </SpotlightGlassCard>
          </FadeSlideIn>
        </div>
      </section>
    </div>
  );
}
