import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { UnifiedPageData } from "@/data/expandedPages";
import { getServiceGradientTheme } from "@/data/serviceThemes";
import { getServiceAnimationIdentity } from "@/data/serviceAnimationIdentities";
import { ServiceGradientBackdrop } from "@/components/motion/ServiceGradientBackdrop";
import { ServiceIdentityMotion } from "@/components/motion/ServiceIdentityMotion";
import { WebDevVideoBackground } from "@/components/motion/WebDevVideoBackground";
import { TechMarqueeStrip } from "@/components/motion/TechMarqueeStrip";
import {
  BlurTextReveal,
  FadeSlideIn,
  ScrollProgressBar,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";
import { NoomoParallaxFrame, NoomoReveal } from "@/components/motion/NoomoMotion";

interface ExpandedDetailViewProps {
  data: UnifiedPageData;
  heroVisual: React.ReactNode;
}

export function ExpandedDetailView({ data, heroVisual }: ExpandedDetailViewProps) {
  const theme = getServiceGradientTheme(data.themeSlug);
  const identity =
    data.kind === "service" ? getServiceAnimationIdentity(data.slug) : null;
  const parentHref = data.kind === "service" ? "/what-we-do" : "/technicals";
  const parentLabel = data.kind === "service" ? "What We Do" : "Technologies";
  const baseRoute = data.kind === "service" ? "/what-we-do" : "/technicals";
  const hasWebDevVideo = data.kind === "service" && data.category === "Web Development";

  return (
    <ServiceIdentityMotion
      identity={identity}
      className={`${
        hasWebDevVideo ? "bg-transparent" : "noomo-canvas"
      } text-[#181520] selection:bg-blue-600/15 selection:text-blue-900 relative`}
    >
      {hasWebDevVideo && <WebDevVideoBackground />}
      <ScrollProgressBar gradientClassName={theme.progressBar} />

      {/* Section 1: Hero Section */}
      <section className="relative z-10 py-16 sm:py-24 overflow-hidden border-b border-[#181520]/10">
        <ServiceGradientBackdrop slug={data.themeSlug} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <FadeSlideIn trigger="mount" y={8}>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5d606e] mb-5">
                  <Link href="/" className={`transition-colors ${theme.accentText} hover:opacity-80`}>
                    Home
                  </Link>
                  <span>/</span>
                  <Link href={parentHref} className={`transition-colors ${theme.accentText} hover:opacity-80`}>
                    {parentLabel}
                  </Link>
                  <span>/</span>
                  <span className="text-[#181520] font-bold">{data.title}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] bg-white/85 text-[#181520] border border-[#181520]/10 shadow-2xs backdrop-blur-sm">
                    <span className={`w-2 h-2 rounded-full ${theme.accentDot} service-pulse-dot`} />
                    <span>{data.category}</span>
                  </div>
                  {identity && (
                    <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-gradient-to-r from-blue-50/90 to-violet-50/90 text-indigo-700 border border-indigo-200/70 shadow-2xs backdrop-blur-sm">
                      <span>{identity.creativeEffectName}</span>
                      <span className="text-indigo-400">&middot;</span>
                      <span className="text-blue-700">{identity.identity}</span>
                    </div>
                  )}
                </div>
              </FadeSlideIn>

              <div className="flex items-center gap-4 mb-4">
                {data.deviconClass && (
                  <FadeSlideIn trigger="mount" delay={0.05}>
                    <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/90 border border-[#181520]/10 shadow-2xs flex items-center justify-center shrink-0">
                      <i className={`${data.deviconClass} text-2xl sm:text-3xl`} aria-hidden="true" />
                    </div>
                  </FadeSlideIn>
                )}
                <BlurTextReveal
                  text={data.title}
                  as="h1"
                  className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06]"
                />
              </div>

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className={`text-lg sm:text-xl font-bold mb-5 tracking-tight ${theme.accentText}`}>
                  {data.tagline}
                </p>

                <p className="text-[#5d606e] leading-relaxed mb-8 font-normal text-base sm:text-lg">
                  {data.heroSummary}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className={`w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm shadow-md transition-all duration-300 hover:scale-[1.02] ${theme.accentBg}`}
                  >
                    Start a Project
                  </Link>
                  <Link
                    href={parentHref}
                    className={`w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/85 border border-[#181520]/12 text-[#181520] font-bold text-sm hover:bg-white shadow-2xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02] ${theme.accentBorder}`}
                  >
                    All {parentLabel}
                  </Link>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[300px] sm:h-[380px] lg:h-[440px] relative flex items-center justify-center">
                {heroVisual}
              </div>
            </NoomoParallaxFrame>
          </div>
        </div>
      </section>

      {/* Right-to-Left Devicon Marquee (Technical Pages) or Capability Strip (Non-Technical Pages) */}
      {data.isTechnical && data.marqueeRow1 && data.marqueeRow1.length > 0 ? (
        <TechMarqueeStrip
          eyebrow={data.marqueeEyebrow}
          title={data.marqueeTitle}
          row1={data.marqueeRow1}
          row2={data.marqueeRow2}
        />
      ) : (
        data.nonTechCapabilities &&
        data.nonTechCapabilities.length > 0 && (
          <section className="py-8 relative overflow-hidden bg-white/60 backdrop-blur-xl border-b border-[#181520]/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
              {data.nonTechCapabilities.map((cap) => (
                <span
                  key={cap}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/90 border border-[#181520]/10 text-xs font-bold text-[#181520] shadow-2xs"
                >
                  <span className={`w-2 h-2 rounded-full ${theme.accentDot}`} />
                  <span>{cap}</span>
                </span>
              ))}
            </div>
          </section>
        )
      )}

      {/* Main Content Sections 2–8 */}
      <section
        className={`py-16 sm:py-24 relative z-10 overflow-hidden ${
          hasWebDevVideo ? "bg-white/35" : "bg-white/45"
        } backdrop-blur-sm`}
      >
        <ServiceGradientBackdrop slug={data.themeSlug} />
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 space-y-16 sm:space-y-20">
          {/* Section 2 + Section 9: Understanding & High-Res Visual Content */}
          <div className="space-y-8">
            <FadeSlideIn>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                Overview
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-4 tracking-tight">
                {data.understandingTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#5d606e] leading-relaxed font-normal max-w-4xl">
                {data.understandingBody}
              </p>
            </FadeSlideIn>

            <NoomoReveal>
              <div
                data-service-media
                className="rounded-3xl overflow-hidden border border-[#181520]/10 bg-white/85 shadow-sm"
              >
                <div className="relative w-full aspect-video bg-[#eef2fa]">
                  <Image
                    src={data.showcaseImage}
                    alt={data.showcaseAlt}
                    width={1600}
                    height={900}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 sm:px-6 py-3.5 border-t border-[#181520]/10 bg-white/80 text-xs text-[#5d606e] font-medium">
                  {data.showcaseCaption}
                </div>
              </div>
            </NoomoReveal>
          </div>

          {/* Section 3: Why We Use It */}
          <div>
            <FadeSlideIn>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                Technical Rationale
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-4 tracking-tight">
                {data.whyWeUseTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#5d606e] leading-relaxed font-normal max-w-4xl mb-6">
                {data.whyWeUseBody}
              </p>
            </FadeSlideIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {data.whyWeUsePoints.map((pt, i) => (
                <NoomoReveal key={i} delay={i * 0.05} className="h-full">
                  <SpotlightGlassCard className="p-5 h-full noomo-glass rounded-2xl">
                    <div data-service-card className="flex items-start gap-3">
                      <span className="w-7 h-7 rounded-full bg-white/90 text-[#2563eb] border border-[#181520]/10 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        0{i + 1}
                      </span>
                      <span className="text-sm font-semibold text-[#181520] leading-snug">
                        {pt}
                      </span>
                    </div>
                  </SpotlightGlassCard>
                </NoomoReveal>
              ))}
            </div>
          </div>

          {/* Section 4: Our Working Process */}
          <div>
            <FadeSlideIn>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                Execution Workflow
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-3 tracking-tight">
                {data.workflowTitle}
              </h2>
              <p className="text-sm sm:text-base text-[#5d606e] leading-relaxed font-normal mb-8">
                {data.workflowSubtitle}
              </p>
            </FadeSlideIn>

            <div className="border-t border-[#181520]/12">
              {data.stages.map((stage, idx) => (
                <NoomoReveal key={stage.phase} delay={idx * 0.05}>
                  <div data-service-card className="noomo-row py-6 px-3 sm:px-5 rounded-xl group">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
                      <div className="md:col-span-5 flex items-center space-x-3">
                        <span className="w-8 h-8 rounded-full bg-white/90 text-[#2563eb] border border-[#181520]/12 text-xs font-mono font-bold tabular-nums flex items-center justify-center shrink-0">
                          {stage.phase}
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#181520] tracking-tight group-hover:text-[#2563eb] transition-colors">
                          {stage.title}
                        </h3>
                      </div>
                      <div className="md:col-span-7 pl-11 md:pl-0 space-y-3">
                        <p className="text-sm text-[#5d606e] leading-relaxed font-normal">
                          {stage.description}
                        </p>
                        {stage.highlights.length > 0 && (
                          <div className="flex flex-wrap gap-1.5">
                            {stage.highlights.map((h) => (
                              <span
                                key={h}
                                className="text-xs bg-white/85 text-[#181520] px-2.5 py-0.5 rounded-full border border-[#181520]/10 font-medium"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </NoomoReveal>
              ))}
            </div>
          </div>

          {/* Section 5: How We Deliver Projects */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <NoomoReveal className="h-full">
              <SpotlightGlassCard className="p-6 sm:p-7 h-full noomo-glass rounded-2xl">
                <span className={`text-2xs font-bold uppercase tracking-[0.12em] ${theme.accentText}`}>
                  Project Management
                </span>
                <h3 className="font-display text-lg font-bold text-[#181520] mt-2 mb-2">
                  {data.managementTitle}
                </h3>
                <p className="text-sm text-[#5d606e] leading-relaxed">
                  {data.managementBody}
                </p>
              </SpotlightGlassCard>
            </NoomoReveal>

            <NoomoReveal delay={0.06} className="h-full">
              <SpotlightGlassCard className="p-6 sm:p-7 h-full noomo-glass rounded-2xl">
                <span className="text-2xs font-bold uppercase tracking-[0.12em] text-emerald-700">
                  Project Delivery
                </span>
                <h3 className="font-display text-lg font-bold text-[#181520] mt-2 mb-2">
                  {data.deliveryTitle}
                </h3>
                <p className="text-sm text-[#5d606e] leading-relaxed">
                  {data.deliveryBody}
                </p>
              </SpotlightGlassCard>
            </NoomoReveal>
          </div>

          {/* Section 6 & Section 7: Benefits & Expected Results */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <FadeSlideIn>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                  Business Value
                </span>
                <h2 className="font-display text-2xl font-bold text-[#181520] mt-4 mb-5 tracking-tight">
                  Benefits &amp; Strategic Impact
                </h2>
              </FadeSlideIn>
              <div className="space-y-3">
                {data.benefits.map((b, i) => (
                  <SpotlightGlassCard key={i} className="p-4 noomo-glass rounded-2xl">
                    <div className="flex items-start gap-3">
                      <svg className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm font-semibold text-[#181520]">{b}</span>
                    </div>
                  </SpotlightGlassCard>
                ))}
              </div>
            </div>

            <div>
              <FadeSlideIn>
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                  Expected Output
                </span>
                <h2 className="font-display text-2xl font-bold text-[#181520] mt-4 mb-5 tracking-tight">
                  Expected Results &amp; Handover
                </h2>
              </FadeSlideIn>
              <div className="space-y-3">
                {data.expectedResults.map((res, i) => (
                  <SpotlightGlassCard key={i} className="p-4 noomo-glass rounded-2xl">
                    <div className="flex items-start gap-3">
                      <span className={`w-2 h-2 rounded-full mt-2 shrink-0 ${theme.accentDot}`} />
                      <span className="text-sm font-semibold text-[#181520]">{res}</span>
                    </div>
                  </SpotlightGlassCard>
                ))}
              </div>
            </div>
          </div>

          {/* Section 8: Why Our Quality Matters */}
          <div>
            <FadeSlideIn>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                Engineering Standards
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-6 tracking-tight">
                Why Our Quality Standards Matter
              </h2>
            </FadeSlideIn>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {data.qualityStandards.map((qs, idx) => (
                <NoomoReveal key={qs.title} delay={idx * 0.04} className="h-full">
                  <SpotlightGlassCard className="p-5 h-full noomo-glass rounded-2xl">
                    <h3 className="font-display text-base font-bold text-[#181520] mb-2">
                      {qs.title}
                    </h3>
                    <p className="text-xs text-[#5d606e] leading-relaxed">
                      {qs.detail}
                    </p>
                  </SpotlightGlassCard>
                </NoomoReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Capabilities */}
      <section
        className={`py-16 sm:py-24 relative z-10 overflow-hidden border-t border-[#181520]/10 ${
          hasWebDevVideo ? "bg-white/25 backdrop-blur-[2px]" : "noomo-canvas"
        }`}
      >
        <ServiceGradientBackdrop slug={data.themeSlug} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <FadeSlideIn>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mb-8 tracking-tight">
              Explore Related {parentLabel}
            </h2>
          </FadeSlideIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {data.relatedSlugs.map((rel, idx) => (
              <FadeSlideIn key={rel.slug} delay={idx * 0.06} className="h-full">
                <Link href={`${baseRoute}/${rel.slug}`} className="block h-full group">
                  <SpotlightGlassCard className="p-6 h-full noomo-glass rounded-2xl">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb] bg-white/85 px-2.5 py-1 rounded-full border border-[#181520]/10">
                        {rel.category}
                      </span>
                      <h3 className="font-display text-lg font-bold text-[#181520] mt-3 group-hover:text-[#2563eb] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[#5d606e] mt-2 line-clamp-2 leading-relaxed">
                        {rel.shortDesc}
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-[#181520]/10 flex items-center justify-between text-xs font-bold text-[#181520] group-hover:text-[#2563eb]">
                      <span>Explore details</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                    </div>
                  </SpotlightGlassCard>
                </Link>
              </FadeSlideIn>
            ))}
          </div>
        </div>
      </section>
    </ServiceIdentityMotion>
  );
}
