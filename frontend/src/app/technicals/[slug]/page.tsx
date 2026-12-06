import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Technicals3DCanvas } from "@/components/canvas3d/Technicals3DCanvas";
import { TECHNICALS_CATALOG, COMPANY_CONTACT } from "@/data/company";
import { getTechDeviconClass } from "@/lib/devicon";
import {
  AnimatedGridBackdrop,
  BlurTextReveal,
  FadeSlideIn,
  ScrollProgressBar,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";
import { NoomoParallaxFrame } from "@/components/motion/NoomoMotion";

interface TechPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return TECHNICALS_CATALOG.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: TechPageProps): Promise<Metadata> {
  const { slug } = await params;
  const tech = TECHNICALS_CATALOG.find((t) => t.slug === slug);
  if (!tech) return { title: "Technology Not Found" };
  return {
    title: `${tech.name} | Technical Architecture | WebNote Technologies`,
    description: tech.description,
  };
}

export default async function TechnicalDetailPage({ params }: TechPageProps) {
  const { slug } = await params;
  const tech = TECHNICALS_CATALOG.find((t) => t.slug === slug);

  if (!tech) {
    notFound();
  }

  const relatedTechs = TECHNICALS_CATALOG.filter((t) => t.slug !== tech.slug).slice(0, 3);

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
                  <Link href="/technicals" className="hover:text-blue-600 transition-colors">Technicals</Link>
                  <span>/</span>
                  <span className="text-blue-700 font-bold">{tech.name}</span>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/90 text-blue-700 border border-blue-200/70 shadow-xs mb-4 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  <span>{tech.category}</span>
                </div>
              </FadeSlideIn>

              <div className="flex items-center gap-4 mb-4">
                <FadeSlideIn trigger="mount" delay={0.05}>
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/95 border border-slate-200/80 shadow-xs flex items-center justify-center shrink-0">
                    <i className={`${getTechDeviconClass(tech.slug)} text-2xl sm:text-3xl`} />
                  </div>
                </FadeSlideIn>
                <BlurTextReveal
                  text={tech.name}
                  as="h1"
                  className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1]"
                />
              </div>

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className="text-lg sm:text-xl text-blue-700 font-bold mb-5 tracking-tight">
                  {tech.architectureRole}
                </p>

                <p className="text-slate-600 leading-relaxed mb-8 font-normal text-base sm:text-lg">
                  {tech.description}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#151514] text-white font-bold text-sm hover:bg-blue-600 shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    Schedule Engineering Discovery
                  </Link>
                  <Link
                    href="/technicals"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/95 border border-slate-200/90 text-slate-700 font-bold text-sm hover:bg-white hover:border-blue-300 shadow-xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    All Technologies
                  </Link>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[280px] sm:h-[360px] lg:h-[420px] rounded-3xl glass-surface p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <Technicals3DCanvas className="w-full h-full" />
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
                    Engineering Benchmarks
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-8 tracking-tight">
                    Core Architectural Strengths
                  </h2>
                </FadeSlideIn>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  {tech.keyStrengths.map((str, idx) => (
                    <FadeSlideIn key={idx} delay={(idx % 2) * 0.06} className="h-full">
                      <SpotlightGlassCard className="p-5 sm:p-6 h-full">
                        <div>
                          <div className="flex items-center space-x-3 mb-3">
                            <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 border border-blue-200/80 text-xs font-extrabold tabular-nums flex items-center justify-center shadow-2xs shrink-0">
                              0{idx + 1}
                            </span>
                            <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                              {str}
                            </h3>
                          </div>
                          <p className="text-sm text-slate-600 pl-11 leading-relaxed font-normal">
                            Evaluated under high-concurrency production workloads for memory stability, clean error boundaries, and predictable horizontal autoscaling.
                          </p>
                        </div>
                      </SpotlightGlassCard>
                    </FadeSlideIn>
                  ))}
                </div>
              </div>

              <div>
                <FadeSlideIn>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-white/90 px-3.5 py-1.5 rounded-full border border-blue-200/70 shadow-xs backdrop-blur-md">
                    Integration Stack
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-6 tracking-tight">
                    Production Ecosystem &amp; Tooling
                  </h2>
                </FadeSlideIn>
                <FadeSlideIn delay={0.08}>
                  <SpotlightGlassCard hoverLift={false} className="p-6 sm:p-8">
                    <div className="flex flex-wrap gap-3">
                      {tech.ecosystem.map((pkg, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/90 text-slate-800 text-xs sm:text-sm font-bold border border-slate-200/80 shadow-xs backdrop-blur-sm hover:border-blue-300 transition-colors"
                        >
                          <i className={`${getTechDeviconClass(pkg)} text-base`} />
                          <span>{pkg}</span>
                        </span>
                      ))}
                    </div>
                  </SpotlightGlassCard>
                </FadeSlideIn>
              </div>
            </div>

            <div className="lg:sticky lg:top-24 lg:self-start space-y-8">
              <FadeSlideIn delay={0.1}>
                <SpotlightGlassCard shimmerBorder hoverLift={false} className="p-6 sm:p-8 rounded-3xl space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Architecture Role
                    </h3>
                    <div className="p-4 rounded-xl bg-white/85 border border-slate-200/80 text-sm font-bold text-slate-800 shadow-2xs">
                      {tech.architectureRole}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200/70">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Deployment SLA
                    </h3>
                    <div className="text-xs text-slate-600 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-500">Uptime Guarantee:</span>
                        <span className="font-bold text-slate-900 tabular-nums">99.98%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-500">Telemetry Monitoring:</span>
                        <span className="font-bold text-emerald-600">24/7 Real-Time</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-slate-500">CI/CD Pipeline:</span>
                        <span className="font-bold text-blue-600">Automated</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Inquiries
                    </div>
                    <a
                      href={`tel:${COMPANY_CONTACT.usPhone}`}
                      className="block text-sm font-bold text-blue-700 hover:underline"
                    >
                      International: {COMPANY_CONTACT.usPhoneDisplay}
                    </a>
                    <a
                      href={`tel:${COMPANY_CONTACT.indiaPhone1}`}
                      className="block text-xs font-semibold text-slate-600 hover:text-blue-700 mt-1"
                    >
                      India: {COMPANY_CONTACT.indiaPhone1Display}
                    </a>
                  </div>

                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center py-3.5 px-4 rounded-xl bg-blue-600 text-white font-bold text-sm hover:bg-blue-700 shadow-md shadow-blue-500/20 transition-all hover:scale-[1.01]"
                  >
                    <span>Consult Engineering Team</span>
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
              Complementary Technologies
            </h2>
          </FadeSlideIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTechs.map((rel, idx) => (
              <FadeSlideIn key={rel.slug} delay={idx * 0.06} className="h-full">
                <Link href={`/technicals/${rel.slug}`} className="block h-full group">
                  <SpotlightGlassCard className="p-6 h-full">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold text-blue-700 bg-blue-50/90 px-2.5 py-1 rounded-md border border-blue-200/60 shadow-2xs">
                          {rel.category}
                        </span>
                        <i className={`${getTechDeviconClass(rel.slug)} text-xl`} />
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900 group-hover:text-blue-600 transition-colors">
                        {rel.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {rel.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-blue-600">
                      <span>Explore stack details</span>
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
