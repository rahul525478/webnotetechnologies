import React from "react";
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

export default async function PortfolioDetailPage({ params }: PortfolioPageProps) {
  const { slug } = await params;
  const project = PORTFOLIO_CASES.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  const relatedCases = PORTFOLIO_CASES.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <div className="bg-[#FAF9F6] text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
      <ScrollProgressBar />
      <section className="relative py-16 sm:py-20 overflow-hidden bg-gradient-to-b from-white via-[#F5F8FF] to-[#FAF9F6] border-b border-slate-200/80">
        <AnimatedGridBackdrop variant="indigo" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-center">
            <div>
              <FadeSlideIn trigger="mount" y={8}>
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-500 mb-5">
                  <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
                  <span>/</span>
                  <Link href="/portfolio" className="hover:text-blue-600 transition-colors">Portfolio</Link>
                  <span>/</span>
                  <span className="text-blue-700 font-bold">{project.title}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2 mb-4">
                  <span className="inline-flex items-center px-3.5 py-1 rounded-full text-xs font-bold bg-white/90 text-blue-700 border border-blue-200/70 shadow-xs backdrop-blur-sm">
                    {project.deliverableType}
                  </span>
                  <span className="text-xs text-slate-600 font-semibold bg-white/85 border border-slate-200/80 px-3 py-1 rounded-full shadow-2xs">
                    {project.clientCategory}
                  </span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text={project.title}
                as="h1"
                className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-4"
              />

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className="text-lg sm:text-xl text-blue-700 font-bold mb-5 tracking-tight">
                  {project.tagline}
                </p>

                <p className="text-slate-600 leading-relaxed mb-8 font-normal text-base sm:text-lg">
                  {project.summary}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#151514] text-white font-bold text-sm hover:bg-blue-600 shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    Request Similar Architecture
                  </Link>
                  <Link
                    href="/portfolio"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/95 border border-slate-200/90 text-slate-700 font-bold text-sm hover:bg-white hover:border-blue-300 shadow-xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    All Case Studies
                  </Link>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[280px] sm:h-[360px] lg:h-[420px] rounded-3xl glass-surface p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <GlobalGlobe3DCanvas className="w-full h-full" />
              </div>
            </NoomoParallaxFrame>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20 relative overflow-hidden gradient-mesh-blue">
        <div className="absolute top-10 left-10 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] bg-blue-300/25 rounded-full blur-3xl pointer-events-none animate-ambient-glow" />
        <div className="absolute bottom-10 right-10 w-[400px] sm:w-[500px] h-[400px] sm:h-[500px] bg-cyan-300/25 rounded-full blur-3xl pointer-events-none animate-ambient-pulse" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-14 sm:space-y-16">
              <div>
                <FadeSlideIn>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-white/90 px-3.5 py-1.5 rounded-full border border-blue-200/70 shadow-xs backdrop-blur-md">
                    Production Impact
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-8 tracking-tight">
                    Validated Performance Metrics
                  </h2>
                </FadeSlideIn>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6">
                  {project.metrics.map((m, idx) => (
                    <FadeSlideIn key={idx} delay={idx * 0.06} className="h-full">
                      <SpotlightGlassCard className="p-6 text-center h-full">
                        <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600 mb-1 tabular-nums">
                          {m.value}
                        </div>
                        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
                          {m.label}
                        </div>
                      </SpotlightGlassCard>
                    </FadeSlideIn>
                  ))}
                </div>
              </div>

              <div>
                <FadeSlideIn>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-white/90 px-3.5 py-1.5 rounded-full border border-blue-200/70 shadow-xs backdrop-blur-md">
                    Key Capabilities
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-6 tracking-tight">
                    System Features &amp; Engineering Highlights
                  </h2>
                </FadeSlideIn>
                <div className="space-y-3">
                  {project.features.map((feat, i) => (
                    <FadeSlideIn key={i} delay={i * 0.05}>
                      <SpotlightGlassCard className="p-5">
                        <div className="flex items-start space-x-3.5">
                          <svg
                            className="w-5 h-5 text-blue-700 shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm font-semibold text-slate-800">
                            {feat}
                          </span>
                        </div>
                      </SpotlightGlassCard>
                    </FadeSlideIn>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:sticky lg:top-24 lg:self-start space-y-8">
              <FadeSlideIn delay={0.1}>
                <SpotlightGlassCard shimmerBorder hoverLift={false} className="p-6 sm:p-8 rounded-3xl space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Technology Stack
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((t, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-1.5 text-xs bg-white/85 text-slate-800 px-3 py-1.5 rounded-lg border border-slate-200/80 font-medium shadow-2xs"
                        >
                          <i className={`${getTechDeviconClass(t)} text-xs`} />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200/70">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Project Governance
                    </h3>
                    <div className="text-xs text-slate-600 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-500">Ownership:</span>
                        <span className="font-bold text-slate-900">100% Client IP</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-500">Security Standard:</span>
                        <span className="font-bold text-emerald-600">Enterprise Grade</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-500">Code Coverage:</span>
                        <span className="font-bold text-blue-600">&gt;85% Tested</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Direct Inquiries
                    </div>
                    <a
                      href={`tel:${COMPANY_CONTACT.usPhone}`}
                      className="block text-sm font-bold text-blue-700 hover:underline"
                    >
                      {COMPANY_CONTACT.usPhoneDisplay}
                    </a>
                    <a
                      href={`mailto:${COMPANY_CONTACT.email}`}
                      className="block text-xs font-semibold text-slate-600 hover:text-blue-700 mt-1"
                    >
                      {COMPANY_CONTACT.email}
                    </a>
                  </div>

                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center py-3.5 px-4 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all hover:scale-[1.01]"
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

      <section className="py-16 sm:py-20 relative overflow-hidden gradient-mesh-cyan border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeSlideIn>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-8 tracking-tight">
              More Case Studies
            </h2>
          </FadeSlideIn>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {relatedCases.map((rel, idx) => (
              <FadeSlideIn key={rel.slug} delay={idx * 0.06} className="h-full">
                <Link href={`/portfolio/${rel.slug}`} className="block h-full group">
                  <SpotlightGlassCard className="p-6 sm:p-8 h-full">
                    <div>
                      <span className="text-xs font-bold text-blue-700 bg-blue-50/90 px-2.5 py-1 rounded-md border border-blue-200/60 shadow-2xs">
                        {rel.deliverableType}
                      </span>
                      <h3 className="text-xl font-extrabold text-slate-900 mt-3 group-hover:text-blue-600 transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {rel.summary}
                      </p>
                    </div>
                    <div className="mt-6 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-blue-600">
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
