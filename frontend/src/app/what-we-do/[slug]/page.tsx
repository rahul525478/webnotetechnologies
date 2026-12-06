import React, { Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { Services3DCanvas } from "@/components/canvas3d/Services3DCanvas";
import { MobileApp3DCanvas } from "@/components/canvas3d/MobileApp3DCanvas";
import { DigitalMarketing3DCanvas } from "@/components/canvas3d/DigitalMarketing3DCanvas";
import { SeoServices3DCanvas } from "@/components/canvas3d/SeoServices3DCanvas";
import { AiAutomation3DCanvas } from "@/components/canvas3d/AiAutomation3DCanvas";
import { CustomSoftware3DCanvas } from "@/components/canvas3d/CustomSoftware3DCanvas";
import { CloudMaintenance3DCanvas } from "@/components/canvas3d/CloudMaintenance3DCanvas";
import { UiUxQa3DCanvas } from "@/components/canvas3d/UiUxQa3DCanvas";
import { CreativeMedia3DCanvas } from "@/components/canvas3d/CreativeMedia3DCanvas";
import { SERVICES_CATALOG, COMPANY_CONTACT } from "@/data/company";
import { SERVICE_EXTENDED_CONTENT } from "@/data/serviceExtended";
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

export default function ServiceDetailPage({ params }: ServicePageProps) {
  return (
    <Suspense fallback={<div className="min-h-[75vh] noomo-canvas" />}>
      <ServiceDetailContent params={params} />
    </Suspense>
  );
}

async function ServiceDetailContent({ params }: ServicePageProps) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);
  const service = SERVICES_CATALOG.find((s) => s.slug === decodedSlug || s.slug === slug);

  if (!service) {
    notFound();
  }

  const relatedServices = SERVICES_CATALOG.filter((s) => s.slug !== service.slug).slice(0, 3);
  const extended = SERVICE_EXTENDED_CONTENT[service.slug];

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
                  <Link href="/what-we-do" className="hover:text-[#2563eb] transition-colors">What We Do</Link>
                  <span>/</span>
                  <span className="text-[#181520] font-bold">{service.title}</span>
                </div>

                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] bg-white/85 text-[#181520] border border-[#181520]/10 shadow-2xs mb-4 backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                  <span>{service.category}</span>
                </div>
              </FadeSlideIn>

              <BlurTextReveal
                text={service.title}
                as="h1"
                className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06] mb-4"
              />

              <FadeSlideIn trigger="mount" delay={0.16}>
                <p className="text-lg sm:text-xl text-[#2563eb] font-bold mb-5 tracking-tight">
                  {service.tagline}
                </p>

                <p className="text-[#5d606e] leading-relaxed mb-8 font-normal text-base sm:text-lg">
                  {service.fullDesc}
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    href="/contact"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all duration-300 hover:scale-[1.02]"
                  >
                    Schedule Engineering Discovery
                  </Link>
                  <Link
                    href="/what-we-do"
                    className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/85 border border-[#181520]/12 text-[#181520] font-bold text-sm hover:bg-white hover:border-[#2563eb] shadow-2xs backdrop-blur-sm transition-all duration-300 hover:scale-[1.02]"
                  >
                    All Services
                  </Link>
                </div>
              </FadeSlideIn>
            </div>

            <NoomoParallaxFrame speed={3}>
              <div className="h-[300px] sm:h-[380px] lg:h-[440px] relative flex items-center justify-center">
                {service.slug === "mobile-app-development" ? (
                  <MobileApp3DCanvas className="w-full h-full" />
                ) : service.slug === "digital-marketing" ? (
                  <DigitalMarketing3DCanvas className="w-full h-full" />
                ) : service.slug === "seo-services" ? (
                  <SeoServices3DCanvas className="w-full h-full" />
                ) : service.slug === "ai-automation" ? (
                  <AiAutomation3DCanvas className="w-full h-full" />
                ) : service.slug === "custom-software-saas" ? (
                  <CustomSoftware3DCanvas className="w-full h-full" />
                ) : service.slug === "cloud-hosting-maintenance" ? (
                  <CloudMaintenance3DCanvas className="w-full h-full" />
                ) : service.slug === "ui-ux-design-qa" ? (
                  <UiUxQa3DCanvas className="w-full h-full" />
                ) : service.slug === "creative-media" ? (
                  <CreativeMedia3DCanvas className="w-full h-full" />
                ) : (
                  <Services3DCanvas className="w-full h-full" />
                )}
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
                    Execution Roadmap
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-8 tracking-tight">
                    Sprint Delivery Methodology
                  </h2>
                </FadeSlideIn>
                <div className="border-t border-[#181520]/12">
                  {service.process.map((step, idx) => (
                    <NoomoReveal key={idx} delay={idx * 0.06}>
                      <div className="noomo-row py-6 px-3 sm:px-5 rounded-xl group">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-6 items-start">
                          <div className="md:col-span-5 flex items-center space-x-3">
                            <span className="w-8 h-8 rounded-full bg-white/90 text-[#2563eb] border border-[#181520]/12 text-xs font-mono font-bold tabular-nums flex items-center justify-center shrink-0">
                              0{idx + 1}
                            </span>
                            <h3 className="font-display text-lg font-bold text-[#181520] tracking-tight group-hover:text-[#2563eb] transition-colors">
                              {step.step}
                            </h3>
                          </div>
                          <p className="md:col-span-7 text-sm text-[#5d606e] leading-relaxed font-normal pl-11 md:pl-0">
                            {step.desc}
                          </p>
                        </div>
                      </div>
                    </NoomoReveal>
                  ))}
                </div>
              </div>

              {extended && (
                <div className="space-y-14 sm:space-y-16">
                  <div>
                    <FadeSlideIn>
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                        {extended.overviewEyebrow}
                      </span>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-4 tracking-tight">
                        {extended.overviewTitle}
                      </h2>
                      <p className="text-sm sm:text-base text-[#5d606e] leading-relaxed font-normal mb-8">
                        {extended.overviewBody}
                      </p>
                    </FadeSlideIn>

                    <NoomoReveal>
                      <div className="rounded-3xl overflow-hidden border border-[#181520]/10 bg-white/80 shadow-sm">
                        {service.slug === "mobile-app-development" && (
                          <div className="px-5 sm:px-6 py-3.5 border-b border-[#181520]/10 bg-white/90 flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-bold uppercase tracking-[0.12em] text-[#2563eb]">
                              Figma Design Workflow &rarr; Android &amp; iPhone
                            </span>
                            <span className="text-xs font-semibold text-[#5d606e]">
                              Component System &bull; Native Dual Output
                            </span>
                          </div>
                        )}
                        <div className="relative w-full aspect-video bg-[#eef2fa]">
                          <Image
                            src={extended.showcaseImage}
                            alt={extended.showcaseAlt}
                            width={1600}
                            height={900}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="px-5 sm:px-6 py-3.5 border-t border-[#181520]/10 bg-white/75 text-xs text-[#5d606e] font-medium">
                          {extended.showcaseCaption}
                        </div>
                      </div>
                    </NoomoReveal>
                  </div>

                  <div>
                    <FadeSlideIn>
                      <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                        {extended.workflowEyebrow}
                      </span>
                      <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-3 tracking-tight">
                        {extended.workflowTitle}
                      </h2>
                      <p className="text-sm sm:text-base text-[#5d606e] leading-relaxed font-normal mb-8">
                        {extended.workflowSubtitle}
                      </p>
                    </FadeSlideIn>

                    <div className="border-t border-[#181520]/12">
                      {extended.stages.map((stage, idx) => (
                        <NoomoReveal key={stage.phase} delay={idx * 0.05}>
                          <div className="noomo-row py-6 px-3 sm:px-5 rounded-xl group">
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
                              </div>
                            </div>
                          </div>
                        </NoomoReveal>
                      ))}
                    </div>
                  </div>

                  {extended.practicalExamples && extended.practicalExamples.length > 0 && (
                    <div>
                      <FadeSlideIn>
                        <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                          Real-World Use Cases
                        </span>
                        <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-6 tracking-tight">
                          {extended.practicalExamplesTitle}
                        </h2>
                      </FadeSlideIn>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {extended.practicalExamples.map((ex, i) => (
                          <NoomoReveal key={i} delay={i * 0.05} className="h-full">
                            <SpotlightGlassCard className="p-5 h-full noomo-glass rounded-2xl">
                              <h3 className="font-display text-base font-bold text-[#181520] mb-2">
                                {ex.title}
                              </h3>
                              <p className="text-xs text-[#5d606e] leading-relaxed">
                                {ex.detail}
                              </p>
                            </SpotlightGlassCard>
                          </NoomoReveal>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <NoomoReveal className="h-full">
                      <SpotlightGlassCard className="p-6 h-full noomo-glass rounded-2xl">
                        <span className="text-2xs font-bold uppercase tracking-[0.12em] text-[#2563eb]">
                          Project Management
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#181520] mt-2 mb-2">
                          {extended.managementTitle}
                        </h3>
                        <p className="text-sm text-[#5d606e] leading-relaxed">
                          {extended.managementBody}
                        </p>
                      </SpotlightGlassCard>
                    </NoomoReveal>
                    <NoomoReveal delay={0.06} className="h-full">
                      <SpotlightGlassCard className="p-6 h-full noomo-glass rounded-2xl">
                        <span className="text-2xs font-bold uppercase tracking-[0.12em] text-emerald-700">
                          Project Delivery
                        </span>
                        <h3 className="font-display text-lg font-bold text-[#181520] mt-2 mb-2">
                          {extended.deliveryTitle}
                        </h3>
                        <p className="text-sm text-[#5d606e] leading-relaxed">
                          {extended.deliveryBody}
                        </p>
                      </SpotlightGlassCard>
                    </NoomoReveal>
                  </div>
                </div>
              )}

              <div>
                <FadeSlideIn>
                  <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs backdrop-blur-md">
                    Strategic Advantages
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#181520] mt-4 mb-6 tracking-tight">
                    Measurable Business Outcomes
                  </h2>
                </FadeSlideIn>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.benefits.map((b, i) => (
                    <NoomoReveal key={i} delay={(i % 2) * 0.06} className="h-full">
                      <SpotlightGlassCard className="p-5 h-full noomo-glass rounded-2xl">
                        <div className="flex items-start space-x-3">
                          <svg
                            className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-sm font-semibold text-[#181520]">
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
                <SpotlightGlassCard shimmerBorder hoverLift={false} className="p-6 sm:p-8 rounded-3xl noomo-glass space-y-6">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-3">
                      Supported Sub-Services
                    </h3>
                    <div className="flex flex-wrap gap-1.5">
                      {service.subServices.map((sub, i) => (
                        <span
                          key={i}
                          className="text-xs bg-white/85 text-[#181520] px-3 py-1 rounded-full border border-[#181520]/10 font-medium"
                        >
                          {sub}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 border-t border-[#181520]/10">
                    <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#5d606e] mb-2">
                      Direct Line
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
                    <span>Book Consultation</span>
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
              Explore Related Capabilities
            </h2>
          </FadeSlideIn>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedServices.map((rel, idx) => (
              <FadeSlideIn key={rel.slug} delay={idx * 0.06} className="h-full">
                <Link href={`/what-we-do/${rel.slug}`} className="block h-full group">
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
