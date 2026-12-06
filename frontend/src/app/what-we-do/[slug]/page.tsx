import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Services3DCanvas } from "@/components/canvas3d/Services3DCanvas";
import { SERVICES_CATALOG, COMPANY_CONTACT } from "@/data/company";
import {
  AnimatedGridBackdrop,
  BlurTextReveal,
  FadeSlideIn,
  ScrollProgressBar,
  SpotlightGlassCard,
} from "@/components/motion/LightMotionPrimitives";
import {
  NoomoParallaxFrame,
  NoomoReveal,
} from "@/components/motion/NoomoMotion";

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return SERVICES_CATALOG.filter((s) => s.slug !== "web-development").map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const service = SERVICES_CATALOG.find((s) => s.slug === decodedSlug || s.slug === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} | WebNote Technologies`,
    description: service.fullDesc,
  };
}

export default async function ServiceDetailPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const service = SERVICES_CATALOG.find((s) => s.slug === decodedSlug || s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedServices = SERVICES_CATALOG.filter((s) => s.slug !== service.slug).slice(0, 3);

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
                  <Link href="/what-we-do" className="hover:text-blue-600 transition-colors">What We Do</Link>
                  <span>/</span>
                  <span className="text-blue-700 font-bold">{service.title}</span>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/90 text-blue-700 border border-blue-200/70 shadow-xs mb-4 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-blue-600" />
                  <span>{service.category}</span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text={service.title}
                as="h1"
                className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.1] mb-4"
              />

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className="text-lg sm:text-xl text-blue-700 font-bold mb-5 tracking-tight">
                  {service.tagline}
                </p>

                <p className="text-slate-600 leading-relaxed mb-8 font-normal text-base sm:text-lg">
                  {service.fullDesc}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#151514] text-white font-bold text-sm hover:bg-blue-600 shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    Schedule Engineering Discovery
                  </Link>
                  <Link
                    href="/what-we-do"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white/95 border border-slate-200/90 text-slate-700 font-bold text-sm hover:bg-white hover:border-blue-300 shadow-xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    All Services
                  </Link>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[280px] sm:h-[360px] lg:h-[420px] rounded-3xl glass-surface p-3 shadow-xl relative overflow-hidden flex items-center justify-center">
                <Services3DCanvas className="w-full h-full" />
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
                    Execution Roadmap
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-8 tracking-tight">
                    Sprint Delivery Methodology
                  </h2>
                </FadeSlideIn>
                <div className="space-y-4">
                  {service.process.map((step, idx) => (
                    <NoomoReveal key={idx} delay={idx * 0.06}>
                      <SpotlightGlassCard className="p-5 sm:p-6">
                        <div className="flex items-center space-x-3 mb-2">
                          <span className="w-8 h-8 rounded-xl bg-blue-50 text-blue-700 border border-blue-200/80 text-xs font-extrabold tabular-nums flex items-center justify-center shadow-2xs shrink-0">
                            0{idx + 1}
                          </span>
                          <h3 className="text-base font-extrabold text-slate-900 tracking-tight">
                            {step.step}
                          </h3>
                        </div>
                        <p className="text-sm text-slate-600 pl-11 leading-relaxed font-normal">
                          {step.desc}
                        </p>
                      </SpotlightGlassCard>
                    </NoomoReveal>
                  ))}
                </div>
              </div>

              <div>
                <FadeSlideIn>
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-700 bg-white/90 px-3.5 py-1.5 rounded-full border border-blue-200/70 shadow-xs backdrop-blur-md">
                    Strategic Advantages
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-4 mb-6 tracking-tight">
                    Measurable Business Outcomes
                  </h2>
                </FadeSlideIn>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map((b, i) => (
                    <NoomoReveal key={i} delay={(i % 2) * 0.06} className="h-full">
                      <SpotlightGlassCard className="p-5 h-full">
                        <div className="flex items-start space-x-3">
                          <svg
                            className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm font-semibold text-slate-800">
                            {b}
                          </span>
                        </div>
                      </SpotlightGlassCard>
                    </NoomoReveal>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:sticky lg:top-24 lg:self-start space-y-8">
              <FadeSlideIn delay={0.1}>
                <SpotlightGlassCard shimmerBorder hoverLift={false} className="p-6 sm:p-8 rounded-3xl space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Deliverables Checklist
                    </h3>
                    <ul className="space-y-2.5">
                      {service.deliverables.map((d, i) => (
                        <li key={i} className="text-xs font-semibold text-slate-700 flex items-center">
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mr-2 shrink-0 shadow-xs" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-6 border-t border-slate-200/70">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Supported Sub-Services
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {service.subServices.map((sub, i) => (
                        <span
                          key={i}
                          className="text-xs bg-white/85 text-slate-800 px-3 py-1 rounded-lg border border-slate-200/80 font-medium shadow-2xs"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-slate-200/70">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                      Direct Line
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
                    <span>Book Consultation</span>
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
              Explore Related Capabilities
            </h2>
          </FadeSlideIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel, idx) => (
              <FadeSlideIn key={rel.slug} delay={idx * 0.06} className="h-full">
                <Link href={`/what-we-do/${rel.slug}`} className="block h-full group">
                  <SpotlightGlassCard className="p-6 h-full">
                    <div>
                      <span className="text-xs font-bold text-blue-700 bg-blue-50/90 px-2.5 py-1 rounded-md border border-blue-200/60 shadow-2xs">
                        {rel.category}
                      </span>
                      <h3 className="text-lg font-extrabold text-slate-900 mt-3 group-hover:text-blue-600 transition-colors">
                        {rel.title}
                      </h3>
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                        {rel.shortDesc}
                      </p>
                    </div>
                    <div className="mt-4 pt-4 border-t border-slate-200/70 flex items-center justify-between text-xs font-bold text-blue-600">
                      <span>Learn more</span>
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
