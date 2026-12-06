import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { GlobalGlobe3DCanvas } from "@/components/canvas3d/GlobalGlobe3DCanvas";
import { PORTFOLIO_CASES, COMPANY_CONTACT } from "@/data/company";
import { getTechDeviconClass } from "@/lib/devicon";
import {
  AnimatedGridBackdrop,
  BlurTextReveal,
  FadeSlideIn,
  ScrollProgressBar,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";
import { NoomoParallaxFrame } from "@/components/motion/NoomoMotion";

interface PortfolioPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PORTFOLIO_CASES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PortfolioPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = PORTFOLIO_CASES.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} | Case Study | WebNote Technologies`,
    description: project.summary,
  };
}

export default function PortfolioDetailPage({ params }: PortfolioPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[75vh] noomo-canvas" />}>
      <PortfolioDetailContent params={params} />
    </Suspense>
  );
}

async function PortfolioDetailContent({ params }: PortfolioPageProps) {
  const { slug } = await params;
  const project = PORTFOLIO_CASES.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedCases = PORTFOLIO_CASES.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="noomo-canvas text-[#181520] selection:bg-blue-600/15 selection:text-blue-900">
      <ScrollProgressBar />
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-[#181520]/10">
        <AnimatedGridBackdrop variant="indigo" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
            <div>
              <FadeSlideIn trigger="mount" y={8}>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#5d606e] mb-5">
                  <Link href="/" className="hover:text-[#2563eb] transition-colors">Home</Link>
                  <span>/</span>
                  <Link href="/portfolio" className="hover:text-[#2563eb] transition-colors">Portfolio</Link>
                  <span>/</span>
                  <span className="text-[#181520] font-bold">{project.title}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-white/85 text-[#2563eb] border border-[#181520]/10 shadow-2xs backdrop-blur-sm">
                    {project.deliverableType}
                  </span>
                  <span className="text-xs text-[#5d606e] font-semibold bg-white/80 border border-[#181520]/10 px-3 py-1 rounded-full">
                    {project.clientCategory}
                  </span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text={project.title}
                as="h1"
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06] mb-4"
              />

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className="text-lg sm:text-xl text-[#2563eb] font-bold mb-5 tracking-tight">
                  {project.tagline}
                </p>

                <p className="text-[#5d606e] leading-relaxed mb-8 font-normal text-base sm:text-lg">
                  {project.summary}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    Request Similar Architecture
                  </Link>
                  <Link
                    href="/portfolio"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/85 border border-[#181520]/12 text-[#181520] font-bold text-sm hover:bg-white hover:border-[#2563eb] shadow-2xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    All Case Studies
                  </Link>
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

      <section className="py-16 sm:py-24 relative overflow-hidden bg-white/45 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-14 sm:space-y-16">
              <div>
                <FadeSlideIn>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                    Production Impact
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-8 tracking-tight">
                    Validated Performance Metrics
                  </h2>
                </FadeSlideIn>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
                  {project.metrics.map((m, idx) => (
                    <FadeSlideIn key={idx} delay={idx * 0.06} className="h-full">
                      <SpotlightGlassCard className="p-6 text-center h-full noomo-glass rounded-2xl">
                        <div className="font-display text-2xl sm:text-3xl font-bold text-emerald-600 mb-1 tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-xs font-bold uppercase tracking-wider text-[#5d606e]">
                          {m.label}
                        </div>
                      </SpotlightGlassCard>
                    </FadeSlideIn>
                  ))}
                </div>
              </div>

              <div>
                <FadeSlideIn>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                    Key Capabilities
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-6 tracking-tight">
                    System Features &amp; Engineering Highlights
                  </h2>
                </FadeSlideIn>
                <div className="border-t border-[#181520]/12">
                  {project.features.map((feat, i) => (
                    <FadeSlideIn key={i} delay={i * 0.05}>
                      <div className="noomo-row py-5 px-3 sm:px-4 rounded-xl">
                        <div className="flex items-start space-x-3.5">
                          <svg
                            className="w-5 h-5 text-[#2563eb] shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm sm:text-base font-semibold text-[#181520]">
                            {feat}
                          </span>
                        </div>
                      </div>
                    </FadeSlideIn>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:sticky lg:top-24 lg:self-start space-y-8">
              <FadeSlideIn delay={0.1}>
                <SpotlightGlassCard shimmerBorder hoverLift={false} className="p-6 sm:p-8 rounded-3xl noomo-glass space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-3">
                      Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((t, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 text-xs bg-white/85 text-[#181520] px-3 py-1.5 rounded-full border border-[#181520]/10 font-medium"
                        >
                          <i className={`${getTechDeviconClass(t)} text-xs`} />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#181520]/10">
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-3">
                      Project Governance
                    </h3>
                    <div className="text-xs text-[#5d606e] space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Ownership:</span>
                        <span className="font-bold text-[#181520]">100% Client IP</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Security Standard:</span>
                        <span className="font-bold text-emerald-600">Enterprise Grade</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Code Coverage:</span>
                        <span className="font-bold text-[#2563eb]">&gt;85% Tested</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#181520]/10">
                    <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-2">
                      Direct Inquiries
                    </div>
                    <a
                      href={`tel:${COMPANY_CONTACT.usPhone}`}
                      className="block text-sm font-bold text-[#2563eb] hover:underline"
                    >
                      {COMPANY_CONTACT.usPhoneDisplay}
                    </a>
                    <a
                      href={`mailto:${COMPANY_CONTACT.email}`}
                      className="block text-xs font-semibold text-[#5d606e] hover:text-[#2563eb] mt-1"
                    >
                      {COMPANY_CONTACT.email}
                    </a>
                  </div>

                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center py-3.5 px-5 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all hover:scale-[1.01]"
                  >
                    <span>Inquire for Similar Build</span>
                    <span className="ml-1.5">&rarr;</span>
                  </Link>
                </SpotlightGlassCard>
              </FadeSlideIn>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 relative overflow-hidden noomo-canvas border-t border-[#181520]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <FadeSlideIn>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mb-8 tracking-tight">
              More Case Studies
            </h2>
          </FadeSlideIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {relatedCases.map((rel, idx) => (
              <FadeSlideIn key={rel.slug} delay={idx * 0.06} className="h-full">
                <Link href={`/portfolio/${rel.slug}`} className="block h-full group">
                  <SpotlightGlassCard className="p-6 sm:p-8 h-full noomo-glass rounded-2xl">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb] bg-white/85 px-2.5 py-1 rounded-full border border-[#181520]/10">
                        {rel.deliverableType}
                      </span>
                      <h3 className="font-display text-xl font-bold text-[#181520] mt-3 group-hover:text-[#2563eb] transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-[#5d606e] mt-2 line-clamp-2 leading-relaxed">
                        {rel.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-[#181520]/10 flex items-center justify-between text-xs font-bold text-[#181520] group-hover:text-[#2563eb]">
                      <span>View case breakdown</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">&rarr;</span>
                    </div>
                  </SpotlightGlassCard>
                </Link>
              </FadeSlideIn>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
