import React from "react";
import Link from "next/link";
import { Metadata } from "next";
import { Technicals3DCanvas } from "@/components/canvas3d/Technicals3DCanvas";
import { TECHNICALS_CATALOG } from "@/data/company";
import { getTechDeviconClass } from "@/lib/devicon";
import { TechnologyDirectorySection } from "@/components/sections/TechnologyDirectorySection";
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

export const metadata: Metadata = {
  title: "Technicals & Engineering Architecture | WebNote Technologies",
  description:
    "Explore our full technology stack: Next.js 16, TypeScript, Python AI, Node.js microservices, Flutter, AWS, and Cloudflare edge networks.",
};

export default function TechnicalsPage() {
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
                  <span>Technology Directory</span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text="Enterprise Engineering Stack & Multi-Cloud Architecture"
                as="h1"
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06] mb-6"
              />

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className="text-base sm:text-lg text-[#5d606e] leading-relaxed mb-8 font-normal">
                  We engineer scalable, secure, and maintainable systems using industry-standard open source frameworks and enterprise cloud platforms. Explore our tested capabilities across frontend, backend, AI, and distributed cloud computing.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    Consult an Architect
                  </Link>
                  <a
                    href="#tech-grid"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/85 border border-[#181520]/12 text-[#181520] font-bold text-sm hover:bg-white hover:border-[#2563eb] shadow-2xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    Explore Technologies
                  </a>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[280px] sm:h-[360px] lg:h-[420px] rounded-3xl noomo-glass p-3 relative overflow-hidden flex items-center justify-center">
                <Technicals3DCanvas className="w-full h-full" />
              </div>
            </NoomoParallaxFrame>
          </div>
        </div>
      </section>

      <section id="tech-grid" className="py-16 sm:py-24 relative overflow-hidden bg-white/45 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <NoomoSectionHeader
            indexLabel="01"
            eyebrow="Technology Directory"
            title="Global Engineering Stack Directory"
            description="Explore our organized technology directory across Frontend, Backend, and Database categories. Select a category on the left to inspect industry-standard frameworks, runtimes, and persistence engines."
          />

          <FadeSlideIn delay={0.08}>
            <TechnologyDirectorySection />
          </FadeSlideIn>

          <div className="mt-16 sm:mt-24 pt-14 sm:pt-16 border-t border-[#181520]/12">
            <FadeSlideIn className="text-center max-w-2xl mx-auto mb-10">
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-700 bg-emerald-50/90 px-3.5 py-1 rounded-full border border-emerald-200/80">
                Verified Production Toolchains
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-3 tracking-tight">
                Architectural Deep-Dive Specifications
              </h3>
              <p className="text-xs sm:text-sm text-[#5d606e] mt-2">
                Detailed runtime benchmarks and architectural roles for our verified core production stack.
              </p>
            </FadeSlideIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {TECHNICALS_CATALOG.map((tech, idx) => (
                <FadeSlideIn key={tech.slug} delay={(idx % 3) * 0.05} className="h-full">
                  <Link href={`/technicals/${tech.slug}`} className="block h-full group">
                    <SpotlightGlassCard className="p-5 sm:p-6 h-full noomo-glass rounded-2xl">
                      <div>
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-3xs font-bold uppercase tracking-wider text-[#2563eb] bg-white/85 px-2.5 py-0.5 rounded-full border border-[#181520]/10">
                            {tech.category}
                          </span>
                          <span className="text-[#5d606e] group-hover:text-[#2563eb] group-hover:translate-x-0.5 text-xs transition-all">
                            &rarr;
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mb-2.5">
                          <div className="w-9 h-9 rounded-xl bg-white/90 border border-[#181520]/10 flex items-center justify-center shrink-0">
                            <i className={`${getTechDeviconClass(tech.slug)} text-lg`} />
                          </div>
                          <h4 className="font-display font-bold text-[#181520] text-sm sm:text-base group-hover:text-[#2563eb] transition-colors">
                            {tech.name}
                          </h4>
                        </div>
                        <p className="text-xs text-[#5d606e] line-clamp-2 leading-relaxed">
                          {tech.description}
                        </p>
                      </div>
                      <div className="mt-4 pt-3 border-t border-[#181520]/10 flex items-center justify-between text-3xs font-bold text-[#181520] group-hover:text-[#2563eb]">
                        <span>View Technical Spec</span>
                        <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                      </div>
                    </SpotlightGlassCard>
                  </Link>
                </FadeSlideIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 relative overflow-hidden noomo-canvas border-t border-[#181520]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 text-center relative z-10">
          <FadeSlideIn>
            <SpotlightGlassCard hoverLift={false} className="max-w-3xl mx-auto p-8 sm:p-12 lg:p-14 rounded-3xl noomo-glass">
              <h2 className="font-display text-2xl sm:text-4xl font-bold text-[#181520] mb-4 tracking-[-0.03em]">
                Evaluating a Complex Cloud Migration or Architecture Audit?
              </h2>
              <p className="text-[#5d606e] max-w-2xl mx-auto mb-8 leading-relaxed font-normal text-sm sm:text-base">
                Our principal software engineers perform thorough codebase evaluations, security audits, and latency profiling for enterprise applications.
              </p>
              <div className="flex justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all hover:scale-[1.02]"
                >
                  <span>Request Architecture Audit</span>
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
