import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { GlobalGlobe3DCanvas } from "@/components/canvas3d/GlobalGlobe3DCanvas";
import { PORTFOLIO_CASES } from "@/data/company";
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
import { PortfolioCatalogClient } from "@/components/sections/PortfolioCatalogClient";

export const metadata: Metadata = {
  title: "Portfolio & Engineering Case Studies | WebNote Technologies",
  description:
    "Explore our enterprise architecture case studies and concept demonstration platforms across Fintech, Healthtech, E-commerce, and AI Logistics.",
};

export default function PortfolioPage() {
  return (
    <div className="noomo-canvas text-[#181520] selection:bg-blue-600/15 selection:text-blue-900">
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#181520]/10">
        <AnimatedGridBackdrop variant="cyan" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <FadeSlideIn trigger="mount" y={10}>
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] text-[#181520] bg-white/85 border border-[#181520]/10 mb-6 shadow-2xs backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                  <span>Selected Architectural Work</span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text="Enterprise Case Studies & Digital Proof of Concepts"
                as="h1"
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06] mb-6"
              />

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className="text-base sm:text-lg text-[#5d606e] leading-relaxed mb-8 font-normal">
                  Explore in-depth architecture breakdowns and demonstration platforms engineered by WebNote Technologies. Each project showcases our rigorous adherence to low-latency protocols, high-frequency throughput, and conversion-focused design.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    Propose Your Project
                  </Link>
                  <a
                    href="#cases-grid"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/85 border border-[#181520]/12 text-[#181520] font-bold text-sm hover:bg-white hover:border-[#2563eb] shadow-2xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    View 4 Showcase Studies
                  </a>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[280px] sm:h-[360px] lg:h-[420px] rounded-3xl noomo-glass p-3 relative overflow-hidden flex items-center justify-center">
                <GlobalGlobe3DCanvas className="w-full h-full" />
              </div>
            </NoomoParallaxFrame>
          </div>
        </div>
      </section>

      <section id="cases-grid" className="py-20 sm:py-28 relative overflow-hidden bg-white/45 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <NoomoSectionHeader
            indexLabel="01"
            eyebrow="Featured Demonstrations"
            title="Systems Engineered for High Complexity"
            description="Transparent, measurable performance benchmarks demonstrating full-stack engineering across sectors."
          />

          <PortfolioCatalogClient projects={PORTFOLIO_CASES} />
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
                Have a Specific Industry Requirement or Custom Architecture?
              </h2>
              <p className="text-[#5d606e] max-w-2xl mx-auto mb-8 leading-relaxed font-normal text-sm sm:text-base">
                We sign mutual NDAs before initial discovery calls, protecting your intellectual property from day one.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all hover:scale-[1.02]"
                >
                  <span>Book Discovery Call</span>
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
