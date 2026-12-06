import React, { Suspense } from "react";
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

export default function TechnicalDetailPage({ params }: TechPageProps) {
  return (
    <Suspense fallback={<div className="min-h-[75vh] noomo-canvas" />}>
      <TechnicalDetailContent params={params} />
    </Suspense>
  );
}

async function TechnicalDetailContent({ params }: TechPageProps) {
  const { slug } = await params;
  const tech = TECHNICALS_CATALOG.find((t) => t.slug === slug);

  if (!tech) {
    notFound();
  }

  const relatedTechs = TECHNICALS_CATALOG.filter((t) => t.slug !== tech.slug).slice(0, 3);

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
                  <Link href="/technicals" className="hover:text-[#2563eb] transition-colors">Technicals</Link>
                  <span>/</span>
                  <span className="text-[#181520] font-bold">{tech.name}</span>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] bg-white/85 text-[#181520] border border-[#181520]/10 shadow-2xs mb-4 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                  <span>{tech.category}</span>
                </div>
              </FadeSlideIn>

              <div className="flex items-center gap-4 mb-4">
                <FadeSlideIn trigger="mount" delay={0.05}>
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/90 border border-[#181520]/10 shadow-2xs flex items-center justify-center shrink-0">
                    <i className={`${getTechDeviconClass(tech.slug)} text-2xl sm:text-3xl`} />
                  </div>
                </FadeSlideIn>
                <BlurTextReveal
                  text={tech.name}
                  as="h1"
                  className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06]"
                />
              </div>

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className="text-lg sm:text-xl text-[#2563eb] font-bold mb-5 tracking-tight">
                  {tech.architectureRole}
                </p>

                <p className="text-[#5d606e] leading-relaxed mb-8 font-normal text-base sm:text-lg">
                  {tech.description}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    Schedule Engineering Discovery
                  </Link>
                  <Link
                    href="/technicals"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/85 border border-[#181520]/12 text-[#181520] font-bold text-sm hover:bg-white hover:border-[#2563eb] shadow-2xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    All Technologies
                  </Link>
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

      <section className="py-16 sm:py-24 relative overflow-hidden bg-white/45 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
            <div className="lg:col-span-2 space-y-14 sm:space-y-16">
              <div>
                <FadeSlideIn>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                    Engineering Benchmarks
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-8 tracking-tight">
                    Core Architectural Strengths
                  </h2>
                </FadeSlideIn>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
                  {tech.keyStrengths.map((str, idx) => (
                    <FadeSlideIn key={idx} delay={(idx % 2) * 0.06} className="h-full">
                      <SpotlightGlassCard className="p-5 sm:p-6 h-full noomo-glass rounded-2xl">
                        <div>
                          <div className="flex items-center space-x-3 mb-3">
                            <span className="w-8 h-8 rounded-full bg-white/90 text-[#2563eb] border border-[#181520]/10 text-xs font-mono font-bold tabular-nums flex items-center justify-center shrink-0">
                              0{idx + 1}
                            </span>
                            <h3 className="font-display text-base font-bold text-[#181520] tracking-tight">
                              {str}
                            </h3>
                          </div>
                          <p className="text-sm text-[#5d606e] pl-11 leading-relaxed font-normal">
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
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                    Integration Stack
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-6 tracking-tight">
                    Production Ecosystem &amp; Tooling
                  </h2>
                </FadeSlideIn>
                <FadeSlideIn delay={0.08}>
                  <SpotlightGlassCard hoverLift={false} className="p-6 sm:p-8 noomo-glass rounded-2xl">
                    <div className="flex flex-wrap gap-3">
                      {tech.ecosystem.map((pkg, i) => (
                        <span
                          key={i}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/85 text-[#181520] text-xs sm:text-sm font-bold border border-[#181520]/10 hover:border-[#2563eb] transition-colors"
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
                <SpotlightGlassCard shimmerBorder hoverLift={false} className="p-6 sm:p-8 rounded-3xl noomo-glass space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-3">
                      Architecture Role
                    </h3>
                    <div className="p-4 rounded-2xl bg-white/85 border border-[#181520]/10 text-sm font-bold text-[#181520]">
                      {tech.architectureRole}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#181520]/10">
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-3">
                      Deployment SLA
                    </h3>
                    <div className="text-xs text-[#5d606e] space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Uptime Guarantee:</span>
                        <span className="font-bold text-[#181520] tabular-nums">99.98%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">Telemetry Monitoring:</span>
                        <span className="font-bold text-emerald-600">24/7 Real-Time</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">CI/CD Pipeline:</span>
                        <span className="font-bold text-[#2563eb]">Automated</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#181520]/10">
                    <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-2">
                      Inquiries
                    </div>
                    <a
                      href={`tel:${COMPANY_CONTACT.usPhone}`}
                      className="block text-sm font-bold text-[#2563eb] hover:underline"
                    >
                      International: {COMPANY_CONTACT.usPhoneDisplay}
                    </a>
                    <a
                      href={`tel:${COMPANY_CONTACT.indiaPhone1}`}
                      className="block text-xs font-semibold text-[#5d606e] hover:text-[#2563eb] mt-1"
                    >
                      India: {COMPANY_CONTACT.indiaPhone1Display}
                    </a>
                  </div>

                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center py-3.5 px-5 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all hover:scale-[1.01]"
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

      <section className="py-16 sm:py-24 relative overflow-hidden noomo-canvas border-t border-[#181520]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <FadeSlideIn>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mb-8 tracking-tight">
              Complementary Technologies
            </h2>
          </FadeSlideIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTechs.map((rel, idx) => (
              <FadeSlideIn key={rel.slug} delay={idx * 0.06} className="h-full">
                <Link href={`/technicals/${rel.slug}`} className="block h-full group">
                  <SpotlightGlassCard className="p-6 h-full noomo-glass rounded-2xl">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#2563eb] bg-white/85 px-2.5 py-1 rounded-full border border-[#181520]/10">
                          {rel.category}
                        </span>
                        <i className={`${getTechDeviconClass(rel.slug)} text-xl`} />
                      </div>
                      <h3 className="font-display text-lg font-bold text-[#181520] group-hover:text-[#2563eb] transition-colors">
                        {rel.name}
                      </h3>
                      <p className="text-xs text-[#5d606e] mt-2 line-clamp-2 leading-relaxed">
                        {rel.description}
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-[#181520]/10 flex items-center justify-between text-xs font-bold text-[#181520] group-hover:text-[#2563eb]">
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
