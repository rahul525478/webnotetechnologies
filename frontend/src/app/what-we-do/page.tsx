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
import {
  NoomoParallaxFrame,
  NoomoSectionHeader,
} from "@/components/motion/NoomoMotion";
import { WhatWeDoCatalogClient } from "@/components/sections/WhatWeDoCatalogClient";

export const metadata: Metadata = {
  title: "What We Do | Enterprise Services & Solutions | WebNote Technologies",
  description:
    "Comprehensive digital engineering, web development, mobile apps, AI automation, SEO, and US digital marketing solutions.",
};

export default function WhatWeDoPage() {
  return (
    <div className="noomo-canvas text-[#181520] selection:bg-blue-600/15 selection:text-blue-900">
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#181520]/10">
        <AnimatedGridBackdrop variant="indigo" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <FadeSlideIn trigger="mount" y={10}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] text-[#181520] bg-white/85 border border-[#181520]/10 mb-6 shadow-2xs backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                  <span>Enterprise Service Directory</span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text="Full-Lifecycle Digital Engineering & Strategic Growth"
                as="h1"
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06] mb-6"
              />

              <FadeSlideIn trigger="mount" delay={0.18}>
                <p className="text-base sm:text-lg text-[#5d606e] leading-relaxed mb-8 font-normal">
                  From scalable cloud architectures and mission-critical web applications to automated AI agent workflows and high-conversion US digital marketing campaigns, we engineer software that drives real enterprise revenue.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    Request Technical Proposal
                  </Link>
                  <a
                    href="#services-grid"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/85 border border-[#181520]/12 text-[#181520] font-bold text-sm hover:bg-white hover:border-[#2563eb] shadow-2xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    Browse 9 Core Services
                  </a>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[280px] sm:h-[360px] lg:h-[420px] rounded-3xl noomo-glass p-3 relative overflow-hidden flex items-center justify-center">
                <Services3DCanvas className="w-full h-full" />
              </div>
            </NoomoParallaxFrame>
          </div>
        </div>
      </section>

      <section id="services-grid" className="py-20 sm:py-28 relative overflow-hidden bg-white/45 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <NoomoSectionHeader
            indexLabel="01"
            eyebrow="Complete Capabilities"
            title="Specialized Engineering Disciplines"
            description="Explore our domain-specific capabilities built to scale seamlessly from seed to multinational enterprise operations."
          />

          <WhatWeDoCatalogClient services={SERVICES_CATALOG} />
        </div>
      </section>

      <section className="py-16 sm:py-24 relative overflow-hidden noomo-canvas border-t border-[#181520]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center relative z-10">
          <FadeSlideIn>
            <SpotlightGlassCard
              shimmerBorder
              hoverLift={false}
              className="max-w-3xl mx-auto p-8 sm:p-12 lg:p-14 rounded-3xl noomo-glass"
            >
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#181520] mb-4 tracking-[-0.03em]">
                Need a Dedicated Engineering Pod or Cross-Functional Team?
              </h2>
              <p className="text-[#5d606e] max-w-2xl mx-auto mb-8 leading-relaxed font-normal text-sm sm:text-base">
                We assemble dedicated sprint teams within 5 business days, aligned to your timezone, tools, and technical requirements.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all hover:scale-[1.02]"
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
