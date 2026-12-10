"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlobalGlobe3DCanvas } from "@/components/canvas3d/GlobalGlobe3DCanvas";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import { TechIcon } from "@/components/ui/TechIcon";
import { HomepageHeroComposition3D } from "./HomepageHeroComposition3D";
import {
  EngineeringArchitectureVisual,
  MarketingGeoAnalyticsVisual,
} from "./HomepageVisualModules";
import "./homepage-12.css";
import type { HomeFeedItem } from "@/app/api/home-feed/route";
import {
  COMPANY_CONTACT,
  CUSTOMER_REVIEWS,
  ENTERPRISE_SHOWCASE_PROJECTS,
  SERVICES_CATALOG,
} from "@/data/company";

gsap.registerPlugin(ScrollTrigger);

interface HomepageExperienceProps {
  marqueeTechs: { name: string; icon: string }[];
  techSlugs: string[];
}

const SERVICE_PREVIEW_IMAGES: Record<string, { src: string; alt: string }> = {
  "web-development": {
    src: "/images/web-development.png",
    alt: "Enterprise Website Development Architecture",
  },
  "mobile-app-development": {
    src: "/images/services/mobile-figma-workflow.jpg",
    alt: "Mobile App Development & Prototyping",
  },
  "digital-marketing": {
    src: "/images/services/digital-marketing-growth.jpg",
    alt: "Digital Marketing & Growth Campaigns",
  },
  "seo-services": {
    src: "/images/services/seo-aeo-geo-authority.jpg",
    alt: "Comprehensive SEO & GEO Authority",
  },
  "ai-automation": {
    src: "/images/services/ai-automation-agents.jpg",
    alt: "AI Agents & Enterprise Automation",
  },
  "custom-software-saas": {
    src: "/images/services/custom-software-saas.jpg",
    alt: "Custom Software & SaaS Platforms",
  },
};

const TRUST_METRICS = [
  {
    target: 99.98,
    decimals: 2,
    prefix: "",
    suffix: "%",
    label: "Production SLA Guarantee",
    indicator: "bg-[#84cc16]",
  },
  {
    target: 120,
    decimals: 0,
    prefix: "",
    suffix: "+",
    label: "Global Enterprise Deployments",
    indicator: "bg-[#2563eb]",
  },
  {
    target: 0.8,
    decimals: 1,
    prefix: "< ",
    suffix: "s",
    label: "Core Web Vitals Benchmark",
    indicator: "bg-[#0d9488]",
  },
  {
    target: 24,
    decimals: 0,
    prefix: "",
    suffix: "/7",
    label: "Enterprise Support & Uptime",
    indicator: "bg-[#84cc16]",
  },
];

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

const REVIEWER_COLORS = [
  "from-[#2563eb] to-[#1d4ed8]",
  "from-[#0d9488] to-[#0f766e]",
  "from-[#2563eb] to-[#0d9488]",
  "from-[#1d4ed8] to-[#0284c7]",
  "from-[#0f766e] to-[#2563eb]",
  "from-[#0284c7] to-[#2563eb]",
];

const DUPLICATED_REVIEWS = [...CUSTOMER_REVIEWS, ...CUSTOMER_REVIEWS];

export function HomepageExperience({
  marqueeTechs,
  techSlugs,
}: HomepageExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const feedSentinelRef = useRef<HTMLDivElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  // Infinite Scroll state: initialized with SSR showcase items
  const [feedItems, setFeedItems] = useState<HomeFeedItem[]>(() =>
    ENTERPRISE_SHOWCASE_PROJECTS.map((p) => ({
      id: `showcase-${p.id}`,
      kind: "Showcase",
      category: p.category,
      title: p.title,
      description: p.description,
      image: p.image,
      tags: p.technologies,
      href: "/contact",
      ctaLabel: "Discuss Similar System",
    }))
  );
  const [nextPage, setNextPage] = useState(3);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasMoreFeed, setHasMoreFeed] = useState(true);

  const featuredServices = SERVICES_CATALOG.slice(0, 6);
  const activeService = featuredServices[activeServiceIdx] ?? featuredServices[0];
  const activePreview =
    SERVICE_PREVIEW_IMAGES[activeService.slug] ??
    SERVICE_PREVIEW_IMAGES["web-development"];

  const loadMoreFeed = useCallback(async () => {
    if (isLoadingMore || !hasMoreFeed) return;
    setIsLoadingMore(true);
    try {
      const res = await fetch(`/api/home-feed?page=${nextPage}&limit=3`);
      if (!res.ok) throw new Error("Failed to load feed");
      const data = await res.json();
      if (Array.isArray(data.items) && data.items.length > 0) {
        setFeedItems((prev) => {
          const seen = new Set(prev.map((x) => x.id));
          const unique = data.items.filter((x: HomeFeedItem) => !seen.has(x.id));
          return [...prev, ...unique];
        });
      }
      setHasMoreFeed(Boolean(data.hasMore));
      setNextPage((p) => p + 1);
    } catch {
      setHasMoreFeed(false);
    } finally {
      setIsLoadingMore(false);
    }
  }, [isLoadingMore, hasMoreFeed, nextPage]);

  useEffect(() => {
    const sentinel = feedSentinelRef.current;
    if (!sentinel || !hasMoreFeed) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          loadMoreFeed();
        }
      },
      { rootMargin: "240px 0px" }
    );
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, [hasMoreFeed, loadMoreFeed]);

  // Unified GSAP + ScrollTrigger Motion Language
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Hero Entrance: Line-by-line upward mask reveal + staggered fade/rise
      gsap.fromTo(
        "[data-hero-line]",
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        "[data-hero-stagger]",
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.1,
          delay: 0.25,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      // 2. Trust Metrics Count-Up on Scroll
      gsap.utils.toArray<HTMLElement>("[data-count-target]").forEach((el) => {
        const target = Number(el.dataset.countTarget || "0");
        const decimals = Number(el.dataset.countDecimals || "0");
        const prefix = el.dataset.countPrefix || "";
        const suffix = el.dataset.countSuffix || "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${prefix}${counter.val.toFixed(decimals)}${suffix}`;
          },
        });
      });

      // 3. Restrained Fade & Rise Reveals
      gsap.utils.toArray<HTMLElement>("[data-home-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 22 },
          {
            opacity: 1,
            y: 0,
            duration: 0.68,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 89%",
              once: true,
            },
          }
        );
      });

      // 4. Portfolio Image Mask Reveal
      gsap.utils.toArray<HTMLElement>("[data-home-mask]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 100% 0 0 round 1rem)", opacity: 0.5 },
          {
            clipPath: "inset(0 0% 0 0 round 1rem)",
            opacity: 1,
            duration: 0.85,
            ease: "power3.inOut",
            clearProps: "clipPath",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // 5. Marketing Analytics SVG Line Draw
      gsap.utils.toArray<SVGPathElement>("[data-chart-line]").forEach((path) => {
        const len = path.getTotalLength ? path.getTotalLength() : 460;
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.4,
          ease: "power2.out",
          scrollTrigger: {
            trigger: path,
            start: "top 88%",
            once: true,
          },
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className="home-ivory-root relative selection:bg-blue-600/15 selection:text-blue-900 overflow-x-clip"
    >
      {/* SECTION 1: HERO (Warm Ivory + Expressive Sora Headline + Cohesive 3D Composition) */}
      <section className="relative overflow-hidden bg-[#faf8f5] pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24 px-4 sm:px-6 lg:px-10">
        {/* Soft Blue & Teal Radial Glow */}
        <div
          aria-hidden="true"
          className="hero-radial-glow pointer-events-none absolute -top-24 right-0 w-[540px] h-[540px] rounded-full bg-gradient-to-br from-blue-400/20 via-sky-300/15 to-teal-300/20 blur-[90px]"
        />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Editorial Copy & CTAs */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <div
                data-hero-stagger
                className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.08em] uppercase text-[#141820] bg-white border border-[#141820]/10 shadow-2xs mb-7"
              >
                <span className="w-2 h-2 rounded-full bg-[#84cc16]" />
                <span>International Technology &amp; Growth Agency</span>
              </div>

              <h1 className="font-sora text-4xl sm:text-5xl lg:text-[4.25rem] xl:text-[4.75rem] font-bold text-[#141820] tracking-[-0.03em] leading-[1.06] mb-6">
                <span data-hero-line className="block">
                  We Build Digital
                </span>
                <span data-hero-line className="block">
                  Experiences
                </span>
                <span
                  data-hero-line
                  className="block bg-gradient-to-r from-[#2563eb] via-[#0284c7] to-[#0d9488] bg-clip-text text-transparent"
                >
                  That Drive Growth
                </span>
              </h1>

              <p
                data-hero-stagger
                className="text-base sm:text-lg text-[#525866] max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-9 font-normal"
              >
                WebNote Technologies is a leading global digital engineering
                agency. We specialize in enterprise-grade web development,
                scalable mobile applications, and strategic digital marketing
                solutions designed to accelerate business growth and drive
                measurable results for industry leaders.
              </p>

              <div
                data-hero-stagger
                className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
              >
                <Link
                  href="/contact"
                  className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] shadow-md shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
                >
                  <span>Schedule Consultation</span>
                  <svg
                    className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </Link>
                <Link
                  href="/what-we-do"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm sm:text-base font-semibold text-[#141820] bg-white hover:bg-[#eef4fb] border border-[#141820]/15 hover:border-[#2563eb]/40 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563eb]"
                >
                  <span>Explore Capabilities</span>
                </Link>
              </div>
            </div>

            {/* Right: Cohesive Translucent Blue Glass + Teal Orbital 3D Composition */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-full h-[280px] sm:h-[360px] lg:h-[440px] rounded-3xl bg-[#eef4fb]/75 border border-[#2563eb]/15 shadow-[0_24px_60px_-20px_rgba(37,99,235,0.18)] overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_55%_45%,rgba(37,99,235,0.14),rgba(13,148,136,0.08)_50%,transparent_75%)]"
                />
                <HomepageHeroComposition3D className="w-full h-full" />
                <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between px-3.5 py-1.5 rounded-full bg-white/85 backdrop-blur-md border border-[#141820]/10 font-ibm-mono text-[11px] text-[#525866]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#141820]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
                    Digital Engineering Core
                  </span>
                  <span className="text-[#2563eb] font-semibold">Interactive 3D</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST & STATISTICS (Soft Sky Blue #eef4fb + Count-Up + Thin Separators) */}
      <section className="bg-[#eef4fb] border-y border-[#141820]/10 py-10 sm:py-12 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-[#141820]/10">
            {TRUST_METRICS.map((m, idx) => (
              <div
                key={m.label}
                className={`py-4 lg:py-2 ${
                  idx % 2 === 1 ? "pl-5 sm:pl-8" : "pr-4"
                } lg:px-8 first:lg:pl-0 last:lg:pr-0`}
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <span className={`w-2 h-2 rounded-full ${m.indicator}`} />
                  <span className="font-ibm-mono text-[11px] uppercase tracking-[0.1em] text-[#525866]">
                    Benchmark 0{idx + 1}
                  </span>
                </div>
                <div
                  data-count-target={m.target}
                  data-count-decimals={m.decimals}
                  data-count-prefix={m.prefix}
                  data-count-suffix={m.suffix}
                  className="font-ibm-mono text-2xl sm:text-3xl font-bold text-[#141820] tabular-nums"
                >
                  {m.prefix}
                  {m.target.toFixed(m.decimals)}
                  {m.suffix}
                </div>
                <div className="text-xs sm:text-sm text-[#525866] font-medium mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: TECHNOLOGY STACK MARQUEE (Warm Ivory + Pause on Hover + Touch Scroll on Mobile) */}
      <section className="py-10 sm:py-12 bg-[#faf8f5] border-b border-[#141820]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-5">
          <p className="text-center font-ibm-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#525866]">
            Powering Modern Digital Architectures Across High-Growth Enterprises
          </p>
        </div>

        {/* Mobile/Tablet Touch-Friendly Scroll Strip */}
        <div className="lg:hidden overflow-x-auto home-touch-scroll px-4">
          <div className="flex items-center gap-3 w-max py-2">
            {marqueeTechs.slice(0, 18).map((tech, idx) => (
              <div
                key={`mob-${idx}`}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#141820]/10 shadow-2xs whitespace-nowrap shrink-0"
              >
                <i className={`${tech.icon} text-lg`} aria-hidden="true" />
                <span className="text-xs font-semibold text-[#141820]">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop Continuous Marquee with Pause on Hover */}
        <div className="hidden lg:block relative w-full overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#faf8f5] to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#faf8f5] to-transparent z-10 pointer-events-none" />
          <div className="animate-marquee-infinite flex items-center gap-6 py-2 hover:[animation-play-state:paused]">
            {marqueeTechs.map((tech, idx) => (
              <div
                key={`desk-${idx}`}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#141820]/10 shadow-2xs hover:border-[#2563eb]/40 transition-colors select-none whitespace-nowrap shrink-0"
              >
                <i className={`${tech.icon} text-lg`} aria-hidden="true" />
                <span className="text-xs font-semibold text-[#141820]">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: CORE SERVICES (Pale Blue-Gray #e6eef7 + Editorial Cards + Hover Visual Preview) */}
      <section className="py-20 sm:py-28 bg-[#e6eef7] relative overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div
            data-home-reveal
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="font-ibm-mono text-xs font-bold text-[#2563eb]">
                  01
                </span>
                <span className="h-px w-6 bg-[#2563eb]/35" />
                <span className="font-ibm-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0d9488]">
                  Core Capabilities
                </span>
              </div>
              <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141820] tracking-[-0.03em] leading-[1.08]">
                Engineered for High-Stakes Performance
              </h2>
            </div>

            <Link
              href="/what-we-do"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#141820]/12 text-sm font-semibold text-[#141820] hover:text-[#2563eb] hover:border-[#2563eb] shadow-2xs transition-all duration-300 hover:-translate-y-0.5 group self-start md:self-auto"
            >
              <span>View All Services</span>
              <span className="group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Structured Editorial Service Cards */}
            <div className="lg:col-span-7 space-y-3.5">
              {featuredServices.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <div
                    key={service.slug}
                    data-home-reveal
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                  >
                    <Link
                      href={`/what-we-do/${service.slug}`}
                      onFocus={() => setActiveServiceIdx(idx)}
                      className={`group block p-5 sm:p-6 rounded-2xl border transition-all duration-300 ${
                        isActive
                          ? "bg-white border-[#2563eb] shadow-[0_18px_40px_-15px_rgba(37,99,235,0.2)]"
                          : "bg-[#faf8f5]/90 border-[#141820]/10 hover:bg-white hover:border-[#2563eb]/45"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span
                            className={`font-ibm-mono text-xs font-bold shrink-0 ${
                              isActive ? "text-[#2563eb]" : "text-[#0d9488]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <span className="inline-block font-ibm-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0d9488] mb-1">
                              {service.category}
                            </span>
                            <h3 className="font-space text-xl sm:text-2xl font-bold text-[#141820] tracking-[-0.02em] group-hover:text-[#2563eb] transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#525866] mt-1.5 line-clamp-2">
                              {service.shortDesc}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#141820] group-hover:text-[#2563eb] px-4 py-2 rounded-full border border-[#141820]/15 group-hover:border-[#2563eb] bg-[#eef4fb]/70 transition-all shrink-0 self-start sm:self-center">
                          <span>Explore</span>
                          <span className="group-hover:translate-x-1 transition-transform">
                            &rarr;
                          </span>
                        </span>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>

            {/* Right: Sticky Active Service Visual Preview Panel */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
              <div className="rounded-3xl bg-white border border-[#2563eb]/20 p-6 shadow-[0_24px_60px_-18px_rgba(37,99,235,0.16)] overflow-hidden">
                <div className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden bg-[#eef4fb] border border-[#141820]/10 mb-5">
                  <Image
                    key={activePreview.src}
                    src={activePreview.src}
                    alt={activePreview.alt}
                    width={960}
                    height={600}
                    className="w-full h-full object-cover transition-all duration-500 animate-in fade-in"
                  />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 backdrop-blur-md border border-[#141820]/10 font-ibm-mono text-[11px] font-semibold text-[#141820]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
                    <span>{activeService.category}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-space text-2xl font-bold text-[#141820] tracking-tight">
                    {activeService.title}
                  </h3>
                  <span className="font-ibm-mono text-xs font-bold text-[#2563eb]">
                    0{activeServiceIdx + 1} / 06
                  </span>
                </div>

                <p className="text-sm text-[#525866] leading-relaxed mb-5">
                  {activeService.shortDesc}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {activeService.deliverables.slice(0, 3).map((d, i) => (
                    <span
                      key={i}
                      className="text-xs text-[#141820] bg-[#eef4fb] border border-[#2563eb]/15 px-3 py-1 rounded-full font-medium"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/what-we-do/${activeService.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white text-xs font-semibold uppercase tracking-[0.08em] transition-all duration-300 hover:-translate-y-0.5 shadow-sm"
                >
                  <span>Explore {activeService.title}</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 5: ENGINEERING & TECHNOLOGY (Warm Ivory #faf8f5 + Connected Architecture + IconCloud) */}
      <section className="py-20 sm:py-28 bg-[#faf8f5] border-t border-[#141820]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div data-home-reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#eef4fb] border border-[#2563eb]/20 font-ibm-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#2563eb] mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-[#0d9488]" />
              Engineering &amp; Architecture
            </span>
            <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141820] tracking-[-0.03em] leading-[1.08] mb-5">
              Modern Full-Stack Architecture Built on Tested Standards
            </h2>
            <p className="text-base sm:text-lg text-[#525866] leading-relaxed">
              We design and engineer resilient platforms that eliminate
              technical debt. Every technology in our stack is evaluated for
              memory efficiency, security compliance, and long-term maintenance
              cost.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div data-home-reveal className="lg:col-span-6">
              <EngineeringArchitectureVisual />
            </div>

            <div data-home-reveal className="lg:col-span-6 flex items-center justify-center">
              <div className="relative flex w-full items-center justify-center rounded-3xl bg-[#eef4fb]/65 border border-[#141820]/10 p-4">
                <React.Suspense fallback={<div className="h-[340px] w-full" />}>
                  <IconCloud iconSlugs={techSlugs} />
                </React.Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 6: DIGITAL MARKETING & GEO (Soft Sky Blue #eef4fb + Animated Analytics Visual) */}
      <section className="py-20 sm:py-28 bg-[#eef4fb] border-t border-[#141820]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div data-home-reveal className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#0d9488]/25 font-ibm-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0d9488] mb-5">
                <span className="w-2 h-2 rounded-full bg-[#84cc16]" />
                Enterprise Growth &amp; GEO
              </span>
              <h2 className="font-sora text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-[#141820] tracking-[-0.03em] leading-[1.1] mb-5">
                Digital Marketing &amp; GEO Built for Measurable Revenue
              </h2>
              <p className="text-base sm:text-lg text-[#525866] leading-relaxed mb-8">
                From technical SEO and Google Ads management to Generative Engine
                Optimization (GEO) for ChatGPT and Gemini, our multi-channel
                marketing campaigns drive high-intent customer acquisition across
                North America and global markets.
              </p>

              <div className="flex flex-col sm:flex-row gap-3.5">
                <Link
                  href="/what-we-do/digital-marketing"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#2563eb] hover:bg-[#1d4ed8] text-white font-semibold text-sm shadow-sm transition-all duration-300 hover:-translate-y-0.5"
                >
                  Explore Digital Marketing
                </Link>
                <Link
                  href="/what-we-do/seo-services"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-white hover:bg-[#faf8f5] text-[#141820] font-semibold text-sm border border-[#141820]/15 shadow-2xs transition-all duration-300 hover:-translate-y-0.5"
                >
                  SEO &amp; GEO Solutions
                </Link>
              </div>
            </div>

            <div data-home-reveal className="lg:col-span-6">
              <MarketingGeoAnalyticsVisual />
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: PORTFOLIO SHOWCASE + INFINITE SCROLL (Warm Ivory #faf8f5 + Varied Proportions) */}
      <section className="py-20 sm:py-28 bg-[#faf8f5] border-t border-[#141820]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div
            data-home-reveal
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="font-ibm-mono text-xs font-bold text-[#2563eb]">
                  03
                </span>
                <span className="h-px w-6 bg-[#2563eb]/35" />
                <span className="font-ibm-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0d9488]">
                  Selected Work
                </span>
              </div>
              <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141820] tracking-[-0.03em] leading-[1.08] mb-3">
                Digital Solutions That Deliver Enterprise Value
              </h2>
              <p className="text-sm sm:text-base text-[#525866] leading-relaxed">
                Explore our proven track record of delivering enterprise-grade
                web and mobile applications that drive measurable business growth
                and digital transformation for global industry leaders.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white border border-[#141820]/12 text-sm font-semibold text-[#141820] hover:text-[#2563eb] hover:border-[#2563eb] shadow-2xs transition-all duration-300 hover:-translate-y-0.5 group shrink-0 self-start md:self-auto"
            >
              <span>Consult on Custom Solutions</span>
              <span className="group-hover:translate-x-1 transition-transform">
                &rarr;
              </span>
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
            {feedItems.map((project, idx) => {
              const isFeaturedLead = idx === 0;
              return (
                <div
                  key={project.id}
                  className={`group h-full flex flex-col justify-between p-4 sm:p-5 rounded-3xl bg-white border border-[#141820]/10 hover:border-[#2563eb]/40 shadow-xs hover:shadow-[0_20px_50px_-18px_rgba(37,99,235,0.16)] transition-all duration-300 hover:-translate-y-1 ${
                    isFeaturedLead ? "md:col-span-2 lg:col-span-2" : ""
                  }`}
                >
                  <div>
                    <div
                      data-home-mask={idx < 6 ? "" : undefined}
                      className={`relative w-full ${
                        isFeaturedLead ? "h-60 sm:h-72" : "h-52 sm:h-56"
                      } bg-[#eef4fb] overflow-hidden rounded-2xl border border-[#141820]/10 mb-5`}
                    >
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={900}
                        height={520}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="font-ibm-mono text-[11px] font-semibold uppercase tracking-wider text-[#141820] bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-[#141820]/10 shadow-2xs">
                          {project.category}
                        </span>
                      </div>
                    </div>

                    <div className="px-1">
                      <h3 className="font-space text-xl sm:text-2xl font-bold text-[#141820] mb-2.5 tracking-tight group-hover:text-[#2563eb] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#525866] mb-5 leading-relaxed">
                        {project.description}
                      </p>

                      <div className="space-y-2 mb-5">
                        <div className="font-ibm-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#0d9488]">
                          {project.kind === "Engineering Insight"
                            ? "Article Details"
                            : "Integrated Toolchain"}
                        </div>
                        <div className="flex flex-wrap gap-1.5">
                          {project.tags.map((tech) => (
                            <span
                              key={tech}
                              className="inline-flex items-center gap-1.5 text-xs bg-[#eef4fb] border border-[#2563eb]/12 text-[#141820] px-2.5 py-1 rounded-full font-medium"
                            >
                              {project.kind !== "Engineering Insight" && (
                                <TechIcon name={tech} className="text-sm" />
                              )}
                              <span>{tech}</span>
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#141820]/10 flex items-center justify-between px-1">
                    <span className="font-ibm-mono text-[11px] font-medium text-[#525866]">
                      {project.kind === "Showcase"
                        ? "Enterprise Reference Architecture"
                        : project.kind}
                    </span>
                    <Link
                      href={project.href}
                      className="text-xs font-bold text-[#2563eb] hover:text-[#1d4ed8] flex items-center gap-1"
                    >
                      <span>{project.ctaLabel}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        &rarr;
                      </span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Infinite Scroll Sentinel */}
          <div
            ref={feedSentinelRef}
            className="mt-10 flex flex-col items-center justify-center text-center min-h-[56px]"
          >
            {isLoadingMore && (
              <div
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white border border-[#141820]/10 text-xs font-semibold text-[#141820] shadow-xs"
              >
                <span className="w-4 h-4 rounded-full border-2 border-[#2563eb] border-t-transparent animate-spin" />
                <span>Loading more solutions &amp; insights...</span>
              </div>
            )}
            {!hasMoreFeed && !isLoadingMore && (
              <p className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#eef4fb] border border-[#2563eb]/20 font-ibm-mono text-xs font-medium text-[#525866]">
                <span className="w-2 h-2 rounded-full bg-[#84cc16]" />
                <span>
                  All {feedItems.length} featured solutions, case studies &amp;
                  engineering insights loaded.
                </span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION 8: ABOUT & CAPABILITIES (Pale Blue-Gray #e6eef7 + Verified Architect Visual) */}
      <section className="py-20 sm:py-24 bg-[#e6eef7] border-t border-[#141820]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div data-home-reveal className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-[420px] rounded-3xl bg-[#faf8f5] border border-[#141820]/10 p-6 shadow-sm">
                <Image
                  src="/images/smiling-professional-laptop.png"
                  alt="WebNote Technologies Solutions Architect"
                  width={1239}
                  height={1269}
                  className="w-full h-auto object-contain select-none"
                />
              </div>
            </div>

            <div data-home-reveal className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#141820]/10 font-ibm-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#0d9488] mb-4">
                Engineering Precision
              </span>
              <h2 className="font-sora text-3xl sm:text-4xl font-bold text-[#141820] tracking-[-0.03em] leading-[1.1] mb-5">
                Built by Senior Engineers Focused on Long-Term Business Value
              </h2>
              <p className="text-base text-[#525866] leading-relaxed mb-6">
                Every architecture decision at WebNote Technologies is guided by
                reliability, maintainability, and measurable business outcomes.
                From initial technical scoping to production launch and 24/7
                support, our dedicated engineering pods operate as an extension
                of your product team.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-[#141820]/10">
                  <div className="font-ibm-mono text-xs font-bold text-[#2563eb] mb-1">
                    01 · CLEAN ARCHITECTURE
                  </div>
                  <div className="text-sm font-semibold text-[#141820]">
                    Strict TypeScript, modular APIs &amp; automated QA gates.
                  </div>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-[#141820]/10">
                  <div className="font-ibm-mono text-xs font-bold text-[#0d9488] mb-1">
                    02 · GLOBAL DELIVERY
                  </div>
                  <div className="text-sm font-semibold text-[#141820]">
                    Transparent milestones &amp; direct architect access.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 9: CLIENT FEEDBACK (Soft Sky Blue #eef4fb + Verified Google Reviews) */}
      <section className="py-20 sm:py-24 bg-[#eef4fb] border-t border-[#141820]/10 overflow-hidden">
        <div
          data-home-reveal
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 mb-12 text-center"
        >
          <span className="inline-block font-ibm-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#141820] bg-white px-4 py-1.5 rounded-full border border-[#141820]/10">
            Client Feedback
          </span>
          <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141820] mt-4 tracking-[-0.03em]">
            Trusted by Technical Leaders
          </h2>
          <p className="text-[#525866] mt-3 leading-relaxed text-sm sm:text-base lg:text-lg max-w-2xl mx-auto">
            Genuine verified customer reviews and experiences working with
            WebNote Technologies.
          </p>
        </div>

        <div className="relative w-full overflow-hidden select-none">
          <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-r from-[#eef4fb] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-24 bg-gradient-to-l from-[#eef4fb] to-transparent z-20 pointer-events-none" />

          <div className="animate-marquee-slow flex items-stretch gap-5 sm:gap-7 py-3 hover:[animation-play-state:paused]">
            {DUPLICATED_REVIEWS.map((r, idx) => {
              const colorClass = REVIEWER_COLORS[idx % REVIEWER_COLORS.length];
              return (
                <div
                  key={idx}
                  className="w-[280px] sm:w-[350px] md:w-[380px] p-6 sm:p-7 rounded-2xl bg-white border border-[#141820]/10 shadow-xs flex flex-col justify-between shrink-0 min-h-[230px]"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5" aria-label="5 out of 5 stars">
                        {[...Array(5)].map((_, starIdx) => (
                          <svg
                            key={starIdx}
                            className="w-4 h-4 fill-amber-400 text-amber-400 shrink-0"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="font-ibm-mono text-[11px] font-semibold text-[#0d9488] bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200/70">
                        5.0 ★
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#141820]/85 italic leading-relaxed">
                      &ldquo;{r.review}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-[#141820]/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 rounded-full bg-gradient-to-br ${colorClass} text-white font-bold text-xs flex items-center justify-center shrink-0`}
                        aria-hidden="true"
                      >
                        {getInitials(r.reviewer)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-[#141820] text-xs sm:text-sm truncate uppercase">
                          {r.reviewer}
                        </div>
                        <div className="text-[11px] text-[#0d9488] font-semibold">
                          Verified Client
                        </div>
                      </div>
                    </div>
                    <span className="font-ibm-mono text-[10px] font-semibold text-[#525866] bg-[#faf8f5] px-2.5 py-0.5 rounded-full border border-[#141820]/10 shrink-0">
                      Google Review
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 10: GLOBAL NETWORK & CONTACT (Warm Ivory #faf8f5 + Interactive 3D Globe) */}
      <section className="py-20 sm:py-28 bg-[#faf8f5] border-t border-[#141820]/10 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-home-reveal>
              <span className="inline-flex items-center gap-2 font-ibm-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#2563eb] bg-[#eef4fb] px-4 py-1.5 rounded-full border border-[#2563eb]/20">
                <span className="w-1.5 h-1.5 rounded-full bg-[#84cc16]" />
                Global Network
              </span>
              <h2 className="font-sora text-3xl sm:text-4xl lg:text-5xl font-bold text-[#141820] mt-4 mb-6 tracking-[-0.03em] leading-[1.08]">
                Ready to Accelerate Your Digital Roadmap?
              </h2>
              <p className="text-[#525866] leading-relaxed mb-8 text-base">
                Speak directly with our solutions architects. We provide
                comprehensive technical scoping, transparent delivery timelines,
                and dedicated engineering pods for enterprise clients globally.
              </p>

              <div className="space-y-3.5 mb-8 p-5 rounded-2xl bg-white border border-[#141820]/10 shadow-2xs">
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#141820]">
                  <span className="font-ibm-mono text-xs font-bold uppercase text-[#525866]">
                    International Desk:
                  </span>
                  <a
                    href={`tel:${COMPANY_CONTACT.usPhone}`}
                    className="text-[#2563eb] hover:underline font-semibold"
                  >
                    {COMPANY_CONTACT.usPhoneDisplay}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#141820]">
                  <span className="font-ibm-mono text-xs font-bold uppercase text-[#525866]">
                    India Desk:
                  </span>
                  <a
                    href={`tel:${COMPANY_CONTACT.indiaPhone1}`}
                    className="text-[#2563eb] hover:underline font-semibold"
                  >
                    {COMPANY_CONTACT.indiaPhone1Display}
                  </a>
                  <span>/</span>
                  <a
                    href={`tel:${COMPANY_CONTACT.indiaPhone2}`}
                    className="text-[#2563eb] hover:underline font-semibold"
                  >
                    {COMPANY_CONTACT.indiaPhone2Display}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#141820]">
                  <span className="font-ibm-mono text-xs font-bold uppercase text-[#525866]">
                    Official Email:
                  </span>
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="text-[#2563eb] hover:underline font-semibold"
                  >
                    {COMPANY_CONTACT.email}
                  </a>
                </div>
                <div className="flex flex-wrap items-start gap-2 text-xs text-[#525866] pt-1">
                  <span className="font-ibm-mono font-bold uppercase">Address:</span>
                  <span>{COMPANY_CONTACT.address.full}</span>
                </div>
              </div>

              <Link
                href="/contact"
                className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-semibold text-white bg-[#2563eb] hover:bg-[#1d4ed8] shadow-md shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5"
              >
                <span>Initiate Technical Consultation</span>
                <svg
                  className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                  />
                </svg>
              </Link>
            </div>

            <div className="h-[280px] sm:h-[380px] lg:h-[460px] rounded-3xl bg-[#eef4fb] border border-[#2563eb]/20 p-3 relative overflow-hidden flex items-center justify-center shadow-sm">
              <GlobalGlobe3DCanvas className="w-full h-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
