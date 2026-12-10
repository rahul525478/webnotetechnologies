"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GlobalGlobe3DCanvas } from "@/components/canvas3d/GlobalGlobe3DCanvas";
import { IconCloud } from "@/components/ui/interactive-icon-cloud";
import { TechIcon } from "@/components/ui/TechIcon";
import { HomepageCloudburstBackdrop } from "./HomepageCloudburstBackdrop";
import { HomepageFloatopiaOrbital3D } from "./HomepageFloatopiaOrbital3D";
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

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** Element 2: Wordflow — Staggered word-by-word text reveal */
function WordflowText({
  text,
  className = "",
  immediate = false,
}: {
  text: string;
  className?: string;
  immediate?: boolean;
}) {
  const words = text.split(" ");
  return (
    <span
      className={className}
      data-wordflow={immediate ? "immediate" : "scroll"}
    >
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          data-wordflow-word=""
          className="inline-block will-change-transform"
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </span>
      ))}
    </span>
  );
}

const REVIEWER_COLORS = [
  "from-blue-600 to-indigo-700",
  "from-indigo-600 to-purple-700",
  "from-sky-600 to-blue-700",
  "from-emerald-600 to-teal-700",
  "from-amber-600 to-orange-700",
  "from-rose-600 to-pink-700",
  "from-violet-600 to-indigo-800",
  "from-teal-600 to-emerald-800",
];

const DUPLICATED_REVIEWS = [...CUSTOMER_REVIEWS, ...CUSTOMER_REVIEWS];

export function HomepageExperience({
  marqueeTechs,
  techSlugs,
}: HomepageExperienceProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const feedSentinelRef = useRef<HTMLDivElement>(null);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);

  // Infinite Scroll state: initialized with SSR showcase items (pages 1 & 2 = 6 items)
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

  // GSAP + ScrollTrigger orchestration for Wordflow, Scrollscape, Imageveil, Bluehorizon, Softglide & Revealcraft
  useEffect(() => {
    const container = rootRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const mobileView = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      // Element 2: Wordflow — Immediate hero word stagger
      gsap.utils.toArray<HTMLElement>('[data-wordflow="immediate"]').forEach((block) => {
        const words = block.querySelectorAll<HTMLElement>("[data-wordflow-word]");
        if (!words.length) return;
        gsap.fromTo(
          words,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.55,
            stagger: 0.045,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      });

      // Element 2: Wordflow — Scroll-triggered word stagger for section headings
      gsap.utils.toArray<HTMLElement>('[data-wordflow="scroll"]').forEach((block) => {
        const words = block.querySelectorAll<HTMLElement>("[data-wordflow-word]");
        if (!words.length) return;
        gsap.fromTo(
          words,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.04,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: block,
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      // Element 9: Softglide — Smooth section transitions
      gsap.utils.toArray<HTMLElement>("[data-softglide]").forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0.85, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            ease: "power2.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: section,
              start: "top 92%",
              once: true,
            },
          }
        );
      });

      // Element 12: Revealcraft — Scroll-triggered content reveals
      gsap.utils.toArray<HTMLElement>("[data-revealcraft]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24, scale: 0.985 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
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

      // Element 7: Imageveil — Mask-based image reveal via clip-path
      gsap.utils.toArray<HTMLElement>("[data-imageveil]").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 100% 0 0 round 1rem)", opacity: 0.4 },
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

      // Element 8: Bluehorizon — Expanding gradient background on scroll
      gsap.utils.toArray<HTMLElement>("[data-bluehorizon]").forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.38, opacity: 0.35 },
          {
            scale: 1.04,
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: el.parentElement ?? el,
              start: "top 90%",
              end: "center 45%",
              scrub: 0.6,
            },
          }
        );
      });

      // Element 5: Scrollscape — Layered parallax scrolling (desktop/tablet)
      if (!mobileView) {
        gsap.utils.toArray<HTMLElement>("[data-scrollscape]").forEach((el) => {
          const speed = Number(el.dataset.scrollscape || "24");
          gsap.to(el, {
            y: -speed,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        });
      }
    }, container);

    return () => ctx.revert();
  }, []);

  // Cursor spotlight via CSS variables (zero re-renders)
  const handleSpotlightMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <div
      ref={rootRef}
      className="relative text-[#181520] selection:bg-blue-600/15 selection:text-blue-900 overflow-x-clip"
    >
      {/* ELEMENTS 1 & 4: Cloudburst (Soft Gradient Morphing) + Glasswave (Moving Frosted Glass Panels) */}
      <HomepageCloudburstBackdrop />

      {/* HERO: Wordflow + Typepulse + Floatopia 3D Objects + KPI Cards */}
      <section className="relative z-10 overflow-x-clip py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center pb-12">
            {/* Hero Copy & CTAs */}
            <div className="lg:col-span-7 text-center lg:text-left relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-[0.12em] text-[#181520] bg-white/85 border border-[#181520]/10 mb-7 shadow-2xs backdrop-blur-md transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:scale-[1.03]">
                <span className="w-2 h-2 rounded-full bg-[#2563eb]" />
                <span>International Technology &amp; Growth Agency</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[4.5rem] xl:text-[5rem] font-bold text-[#181520] tracking-[-0.035em] leading-[1.04] mb-6">
                <WordflowText text="We Build Digital" immediate />
                <br />
                <WordflowText text="Experiences" immediate />
                <br />
                {/* Element 10: Typepulse animated typography */}
                <span className="typepulse-text">
                  <WordflowText text="That Drive Growth" immediate />
                </span>
              </h1>

              <p className="text-base sm:text-xl text-[#5d606e] max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-9 font-normal">
                WebNote Technologies is a leading global digital engineering
                agency. We specialize in enterprise-grade web development,
                scalable mobile applications, and strategic digital marketing
                solutions designed to accelerate business growth and drive
                measurable results for industry leaders.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link
                  href="/contact"
                  className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-4 rounded-full text-sm sm:text-base font-semibold text-white bg-[#181520] hover:bg-[#2563eb] shadow-lg shadow-[#181520]/10 hover:shadow-blue-500/25 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.02]"
                >
                  <span>Schedule Consultation</span>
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
                <Link
                  href="/what-we-do"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-4 rounded-full text-sm sm:text-base font-semibold text-[#181520] bg-white/85 hover:bg-white border border-[#181520]/12 shadow-xs backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.02] hover:border-[#2563eb]"
                >
                  <span>Explore Capabilities</span>
                </Link>
              </div>
            </div>

            {/* Element 3: Floatopia — Floating 3D Objects Stage */}
            <div
              data-scrollscape="18"
              className="lg:col-span-5 relative h-[280px] sm:h-[360px] lg:h-[440px] rounded-3xl noomo-glass border border-white/85 shadow-[0_24px_60px_-18px_rgba(37,99,235,0.16)] overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-cyan-400/10"
              />
              <HomepageFloatopiaOrbital3D
                mode="floatopia"
                className="w-full h-full"
              />
              <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-semibold text-[#5d606e] bg-white/75 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#181520]/10">
                <span>Interactive 3D Engineering Core</span>
                <span className="text-[#2563eb]">Move pointer to tilt</span>
              </div>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="pt-8 border-t border-[#181520]/12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-5 text-left">
            <div className="p-4 sm:p-5 noomo-glass rounded-2xl transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1">
              <div className="font-display text-xl sm:text-2xl font-bold text-[#181520] tabular-nums">
                99.98%
              </div>
              <div className="text-2xs sm:text-xs text-[#5d606e] font-medium mt-0.5">
                Production SLA Guarantee
              </div>
            </div>
            <div className="p-4 sm:p-5 noomo-glass rounded-2xl transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1">
              <div className="font-display text-xl sm:text-2xl font-bold text-[#2563eb] tabular-nums">
                120+
              </div>
              <div className="text-2xs sm:text-xs text-[#5d606e] font-medium mt-0.5">
                Global Enterprise Deployments
              </div>
            </div>
            <div className="p-4 sm:p-5 noomo-glass rounded-2xl transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1">
              <div className="font-display text-xl sm:text-2xl font-bold text-[#181520] tabular-nums">
                &lt; 0.8s
              </div>
              <div className="text-2xs sm:text-xs text-[#5d606e] font-medium mt-0.5">
                Core Web Vitals Benchmark
              </div>
            </div>
            <div className="p-4 sm:p-5 noomo-glass rounded-2xl transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1">
              <div className="font-display text-xl sm:text-2xl font-bold text-emerald-600">
                24/7
              </div>
              <div className="text-2xs sm:text-xs text-[#5d606e] font-medium mt-0.5">
                Enterprise Support &amp; Uptime
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: Continuous Devicon Marquee */}
      <section
        data-softglide
        className="py-8 relative z-10 overflow-hidden bg-white/55 backdrop-blur-md border-y border-[#181520]/10"
      >
        <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-r from-[#e8eef9] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-28 bg-gradient-to-l from-[#e8eef9] to-transparent z-20 pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 mb-5">
          <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-[#5d606e]">
            Powering Modern Digital Architectures Across High-Growth Enterprises
          </p>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="animate-marquee-infinite flex items-center gap-4 sm:gap-7 py-2">
            {marqueeTechs.map((tech, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/90 border border-[#181520]/10 shadow-2xs backdrop-blur-sm hover:border-[#2563eb]/40 hover:bg-white transition-all duration-200 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 select-none whitespace-nowrap shrink-0"
              >
                <i className={`${tech.icon} text-lg`} aria-hidden="true" />
                <span className="text-xs font-bold text-[#181520] tracking-tight">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 01: Cardflow Stacking Service Cards + Sticky Preview */}
      <section
        data-softglide
        className="py-20 sm:py-28 relative z-10 overflow-x-clip bg-white/35 backdrop-blur-[2px]"
      >
        <div
          aria-hidden="true"
          data-scrollscape="28"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-blue-300/20 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div
            data-revealcraft
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="text-xs font-mono font-bold text-[#2563eb]">
                  01
                </span>
                <span className="h-px w-6 bg-[#181520]/20" />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5d606e]">
                  Core Capabilities
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06]">
                <WordflowText text="Engineered for" />{" "}
                <span className="typepulse-text">
                  <WordflowText text="High-Stakes Performance" />
                </span>
              </h2>
            </div>

            <Link
              href="/what-we-do"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 border border-[#181520]/12 text-sm font-bold text-[#181520] hover:text-[#2563eb] hover:border-[#2563eb] shadow-2xs transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 group self-start md:self-auto"
            >
              <span>View All Services</span>
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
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

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Element 6: Cardflow — Stacking Service Cards */}
            <div className="lg:col-span-7 space-y-4">
              {featuredServices.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                return (
                  <div
                    key={service.slug}
                    data-revealcraft
                    onMouseEnter={() => setActiveServiceIdx(idx)}
                    style={{
                      top: `${96 + idx * 14}px`,
                      zIndex: idx + 1,
                    }}
                    className="lg:sticky transition-transform duration-300"
                  >
                    <Link
                      href={`/what-we-do/${service.slug}`}
                      onFocus={() => setActiveServiceIdx(idx)}
                      className={`group block py-6 px-5 sm:px-6 rounded-3xl border transition-all duration-300 backdrop-blur-xl ${
                        isActive
                          ? "bg-white/95 border-[#2563eb]/35 shadow-[0_20px_50px_-15px_rgba(37,99,235,0.2)]"
                          : "bg-white/85 border-[#181520]/10 shadow-sm hover:border-[#2563eb]/30"
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-baseline gap-4 min-w-0">
                          <span
                            className={`text-xs font-mono font-bold transition-colors shrink-0 ${
                              isActive
                                ? "text-[#2563eb]"
                                : "text-[#5d606e] group-hover:text-[#2563eb]"
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <div className="min-w-0">
                            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563eb] mb-1">
                              {service.category}
                            </span>
                            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#181520] tracking-[-0.02em] group-hover:text-[#2563eb] transition-colors">
                              {service.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-[#5d606e] mt-1.5 line-clamp-2 lg:hidden">
                              {service.shortDesc}
                            </p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.1em] text-[#181520] group-hover:text-[#2563eb] px-4 py-2 rounded-full border border-[#181520]/15 group-hover:border-[#2563eb] bg-white/90 transition-all shrink-0 self-start sm:self-center">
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

            {/* Right Sticky Preview Card (Desktop) */}
            <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
              <div
                onPointerMove={handleSpotlightMove}
                className="relative rounded-3xl noomo-glass p-7 border border-white/90 shadow-[0_24px_60px_-15px_rgba(37,99,235,0.12)] overflow-hidden"
                style={{
                  backgroundImage:
                    "radial-gradient(280px circle at var(--mx, 50%) var(--my, 30%), rgba(37, 99, 235, 0.08), transparent 70%)",
                }}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#2563eb] bg-blue-50 px-3 py-1 rounded-full border border-blue-200/70">
                    {activeService.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-[#5d606e]">
                    0{activeServiceIdx + 1} / 06
                  </span>
                </div>

                <h3 className="font-display text-2xl font-bold text-[#181520] mb-3 tracking-tight">
                  {activeService.title}
                </h3>

                <p className="text-sm text-[#5d606e] leading-relaxed mb-6">
                  {activeService.shortDesc}
                </p>

                <div className="flex flex-wrap gap-2 mb-7">
                  {activeService.deliverables.slice(0, 3).map((d, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center text-xs text-[#181520]/85 bg-white/85 border border-[#181520]/10 px-3 py-1 rounded-full font-medium"
                    >
                      {d}
                    </span>
                  ))}
                </div>

                <Link
                  href={`/what-we-do/${activeService.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#181520] hover:bg-[#2563eb] text-white text-xs font-bold uppercase tracking-[0.1em] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 shadow-sm"
                >
                  <span>Explore {activeService.title}</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02: Full-Stack Architecture + Imageveil + IconCloud + Orbital Drift */}
      <section
        data-softglide
        className="py-20 sm:py-28 relative z-10 overflow-hidden bg-white/40 backdrop-blur-sm border-t border-[#181520]/10"
      >
        <div
          aria-hidden="true"
          data-scrollscape="30"
          className="pointer-events-none absolute top-12 left-10 w-80 h-80 bg-blue-300/20 rounded-full blur-3xl"
        />
        <div
          aria-hidden="true"
          data-scrollscape="18"
          className="pointer-events-none absolute bottom-10 right-10 w-[440px] h-[440px] bg-indigo-300/20 rounded-full blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div data-revealcraft className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.08] mb-5">
              <WordflowText text="Modern Full-Stack Architecture Built on Tested Standards" />
            </h2>
            <p className="text-base sm:text-lg text-[#5d606e] leading-relaxed font-normal max-w-2xl mx-auto">
              We design and engineer resilient platforms that eliminate
              technical debt. Every technology in our stack is evaluated for
              memory efficiency, security compliance, and long-term maintenance
              cost.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Element 7: Imageveil — Mask-based image reveal */}
            <div
              data-scrollscape="18"
              data-revealcraft
              className="lg:col-span-6 flex items-center justify-center relative"
            >
              <div
                data-imageveil
                className="relative w-full max-w-[440px] sm:max-w-[480px] lg:max-w-none flex flex-col items-center rounded-2xl overflow-hidden"
              >
                <Image
                  src="/images/smiling-professional-laptop.png"
                  alt="WebNote Technologies Solutions Architect"
                  width={1239}
                  height={1269}
                  className="w-full h-auto object-contain select-none pointer-events-none drop-shadow-2xl"
                />
                <div className="w-3/4 h-6 bg-blue-950/15 rounded-full blur-xl mx-auto -mt-3 pointer-events-none" />
              </div>
            </div>

            {/* IconCloud + Element 11: Orbital Drift ambient 3D satellites */}
            <div
              data-revealcraft
              className="lg:col-span-6 flex items-center justify-center relative"
            >
              <div className="relative flex w-full min-h-[340px] sm:min-h-[380px] items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-75"
                >
                  <HomepageFloatopiaOrbital3D
                    mode="orbital"
                    className="w-full h-full"
                  />
                </div>
                <div className="relative z-10 w-full flex items-center justify-center">
                  <React.Suspense fallback={<div className="h-[350px] w-full" />}>
                    <IconCloud iconSlugs={techSlugs} />
                  </React.Suspense>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION: Bluehorizon Expanding Gradient + Enterprise Growth & GEO Banner */}
      <section
        data-softglide
        className="py-16 sm:py-24 relative z-10 overflow-hidden px-4 sm:px-8 bg-white/25 backdrop-blur-[2px]"
      >
        <div data-revealcraft className="max-w-7xl mx-auto">
          <div
            onPointerMove={handleSpotlightMove}
            className="rounded-3xl noomo-glass p-8 sm:p-14 lg:p-20 border border-white/90 relative overflow-hidden shadow-[0_24px_60px_-15px_rgba(37,99,235,0.14)]"
            style={{
              backgroundImage:
                "radial-gradient(360px circle at var(--mx, 50%) var(--my, 40%), rgba(37, 99, 235, 0.10), transparent 70%)",
            }}
          >
            {/* Element 8: Bluehorizon — Expanding Gradient Background */}
            <div
              aria-hidden="true"
              data-bluehorizon
              className="pointer-events-none absolute -inset-12 rounded-full bg-gradient-to-br from-blue-500/20 via-indigo-400/18 to-cyan-400/20 blur-2xl origin-center"
            />

            <div className="max-w-4xl mx-auto text-center relative z-10">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.14em] text-emerald-700 bg-emerald-50/90 backdrop-blur-md px-4 py-1.5 rounded-full border border-emerald-200/80">
                Enterprise Growth &amp; GEO
              </span>
              <h2 className="font-display text-2xl sm:text-4xl lg:text-5xl font-bold text-[#181520] mt-5 mb-6 tracking-[-0.03em] leading-[1.08]">
                <WordflowText text="Digital Marketing & GEO Built for" />{" "}
                <span className="typepulse-text">
                  <WordflowText text="Measurable Revenue" />
                </span>
              </h2>
              <p className="text-sm sm:text-lg text-[#5d606e] max-w-2xl mx-auto mb-8 leading-relaxed font-normal">
                From technical SEO and Google Ads management to Generative Engine
                Optimization (GEO) for ChatGPT and Gemini, our multi-channel
                marketing campaigns drive high-intent customer acquisition across
                North America and global markets.
              </p>
              <div className="flex flex-col sm:flex-row justify-center gap-3 sm:gap-4">
                <Link
                  href="/what-we-do/digital-marketing"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-4 rounded-full bg-[#181520] text-white font-bold text-sm hover:bg-[#2563eb] shadow-md transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.02]"
                >
                  Explore Digital Marketing
                </Link>
                <Link
                  href="/what-we-do/seo-services"
                  className="w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-4 rounded-full bg-white/90 hover:bg-white text-[#181520] font-bold text-sm border border-[#181520]/15 shadow-xs backdrop-blur-sm transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.02]"
                >
                  SEO &amp; GEO Solutions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 03: Selected Work + Imageveil + Infinite Scroll Discovery Feed */}
      <section
        data-softglide
        className="py-20 sm:py-28 relative z-10 overflow-hidden bg-white/40 backdrop-blur-sm border-t border-[#181520]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div
            data-revealcraft
            className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16"
          >
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2.5 mb-3">
                <span className="text-xs font-mono font-bold text-[#2563eb]">
                  03
                </span>
                <span className="h-px w-6 bg-[#181520]/20" />
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5d606e]">
                  Selected Work
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06] mb-3">
                <WordflowText text="Digital Solutions That Deliver Enterprise Value" />
              </h2>
              <p className="text-sm sm:text-base text-[#5d606e] leading-relaxed">
                Explore our proven track record of delivering enterprise-grade
                web and mobile applications that drive measurable business growth
                and digital transformation for global industry leaders.
              </p>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/90 border border-[#181520]/12 text-sm font-bold text-[#181520] hover:text-[#2563eb] hover:border-[#2563eb] shadow-2xs transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 group shrink-0 self-start md:self-auto"
            >
              <span>Consult on Custom Solutions</span>
              <svg
                className="w-4 h-4 transform group-hover:translate-x-1 transition-transform"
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-9">
            {feedItems.map((project, idx) => (
              <div
                key={project.id}
                className="group h-full flex flex-col justify-between p-4 rounded-3xl noomo-glass transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-1.5 animate-in fade-in slide-in-from-bottom-3"
              >
                <div>
                  <div
                    data-imageveil={idx < 6 ? "" : undefined}
                    className="relative w-full h-52 sm:h-56 bg-[#dae2f2] overflow-hidden rounded-2xl border border-[#181520]/10 mb-5"
                  >
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={800}
                      height={450}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-1.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#181520] bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#181520]/10 shadow-2xs">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="px-1">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#181520] mb-2.5 tracking-tight group-hover:text-[#2563eb] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-sm text-[#5d606e] mb-5 leading-relaxed font-normal">
                      {project.description}
                    </p>

                    <div className="space-y-2 mb-5">
                      <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5d606e]">
                        {project.kind === "Engineering Insight"
                          ? "Article Details"
                          : "Integrated Toolchain"}
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tech) => (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 text-xs bg-white/85 border border-[#181520]/10 text-[#181520] px-2.5 py-1 rounded-full font-medium"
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

                <div className="pt-4 border-t border-[#181520]/10 flex items-center justify-between px-1">
                  <span className="text-2xs font-semibold text-[#5d606e]">
                    {project.kind === "Showcase"
                      ? "Enterprise Reference Architecture"
                      : project.kind}
                  </span>
                  <Link
                    href={project.href}
                    className="text-xs font-bold text-[#181520] group-hover:text-[#2563eb] flex items-center transition-colors"
                  >
                    <span>{project.ctaLabel} &rarr;</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Infinite Scroll Sentinel, Loading Indicator & End-of-Feed Message */}
          <div
            ref={feedSentinelRef}
            className="mt-10 flex flex-col items-center justify-center text-center min-h-[56px]"
          >
            {isLoadingMore && (
              <div
                role="status"
                aria-live="polite"
                className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-white/85 border border-[#181520]/10 text-xs font-bold text-[#181520] shadow-xs backdrop-blur-md"
              >
                <span className="w-4 h-4 rounded-full border-2 border-[#2563eb] border-t-transparent animate-spin" />
                <span>Loading more solutions &amp; insights...</span>
              </div>
            )}
            {!hasMoreFeed && !isLoadingMore && (
              <p className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 border border-[#181520]/10 text-xs font-semibold text-[#5d606e] backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>
                  All {feedItems.length} featured solutions, case studies &amp;
                  engineering insights loaded.
                </span>
              </p>
            )}
          </div>
        </div>
      </section>

      {/* SECTION: Client Feedback */}
      <section
        data-softglide
        className="py-20 sm:py-28 relative z-10 overflow-hidden bg-white/30 backdrop-blur-[2px] border-t border-[#181520]/10"
      >
        <div
          data-revealcraft
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10 mb-12 sm:mb-16 text-center"
        >
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs">
            Client Feedback
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181520] mt-4 tracking-[-0.03em]">
            <WordflowText text="Trusted by Technical Leaders" />
          </h2>
          <p className="text-[#5d606e] mt-3 sm:mt-4 leading-relaxed font-normal text-sm sm:text-base lg:text-lg max-w-2xl mx-auto px-2">
            Genuine verified customer reviews and experiences working with
            WebNote Technologies.
          </p>
        </div>

        <div className="relative w-full overflow-hidden select-none">
          <div className="absolute left-0 top-0 bottom-0 w-8 sm:w-20 md:w-32 bg-gradient-to-r from-[#e8eef9] to-transparent z-20 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 sm:w-20 md:w-32 bg-gradient-to-l from-[#e8eef9] to-transparent z-20 pointer-events-none" />

          <div className="animate-marquee-slow flex items-stretch gap-5 sm:gap-7 py-3 hover:[animation-play-state:paused] active:[animation-play-state:paused]">
            {DUPLICATED_REVIEWS.map((r, idx) => {
              const colorClass = REVIEWER_COLORS[idx % REVIEWER_COLORS.length];
              return (
                <div
                  key={idx}
                  className="w-[280px] xs:w-[310px] sm:w-[350px] md:w-[380px] p-6 sm:p-7 rounded-2xl noomo-glass flex flex-col justify-between shrink-0 min-h-[230px] sm:min-h-[250px]"
                >
                  <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-0.5 sm:gap-1"
                        aria-label="5 out of 5 stars"
                      >
                        {[...Array(5)].map((_, starIdx) => (
                          <svg
                            key={starIdx}
                            className="w-3.5 h-3.5 sm:w-4 sm:h-4 fill-amber-400 text-amber-400 shrink-0"
                            viewBox="0 0 20 20"
                          >
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-3xs font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200/80 shrink-0">
                        5.0 ★
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#181520]/85 italic leading-relaxed font-normal">
                      &ldquo;{r.review}&rdquo;
                    </p>
                  </div>

                  <div className="pt-4 mt-4 sm:mt-5 border-t border-[#181520]/10 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-gradient-to-br ${colorClass} text-white font-extrabold text-2xs sm:text-xs flex items-center justify-center shadow-xs ring-2 ring-white shrink-0`}
                        aria-hidden="true"
                      >
                        {getInitials(r.reviewer)}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-[#181520] text-xs sm:text-sm tracking-tight truncate uppercase">
                          {r.reviewer}
                        </div>
                        <div className="text-3xs text-emerald-700 flex items-center gap-1 font-semibold">
                          <svg
                            className="w-3 h-3 text-emerald-600 shrink-0"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                          >
                            <path
                              fillRule="evenodd"
                              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                              clipRule="evenodd"
                            />
                          </svg>
                          <span className="truncate">Verified Client</span>
                        </div>
                      </div>
                    </div>

                    <span className="text-3xs font-bold text-[#5d606e] bg-white/80 px-2 py-0.5 rounded-full border border-[#181520]/10 shrink-0">
                      Google Review
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION: Global Network + 3D Globe */}
      <section
        data-softglide
        className="py-20 sm:py-28 relative z-10 overflow-hidden bg-white/40 backdrop-blur-sm border-t border-[#181520]/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div data-revealcraft>
              <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/85 backdrop-blur-md px-4 py-1.5 rounded-full border border-[#181520]/10 shadow-2xs">
                Global Network
              </span>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181520] mt-4 mb-6 tracking-[-0.03em] leading-[1.08]">
                <WordflowText text="Ready to Accelerate Your" />{" "}
                <span className="typepulse-text">
                  <WordflowText text="Digital Roadmap?" />
                </span>
              </h2>
              <p className="text-[#5d606e] leading-relaxed mb-8 font-normal text-base">
                Speak directly with our solutions architects. We provide
                comprehensive technical scoping, transparent delivery timelines,
                and dedicated engineering pods for enterprise clients globally.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#181520]/80">
                  <span className="font-bold text-[#181520]">
                    International Desk:
                  </span>
                  <a
                    href={`tel:${COMPANY_CONTACT.usPhone}`}
                    className="text-[#2563eb] hover:underline font-semibold"
                  >
                    {COMPANY_CONTACT.usPhoneDisplay}
                  </a>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#181520]/80">
                  <span className="font-bold text-[#181520]">India Desk:</span>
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
                <div className="flex flex-wrap items-center gap-2 text-sm text-[#181520]/80">
                  <span className="font-bold text-[#181520]">
                    Official Email:
                  </span>
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    className="text-[#2563eb] hover:underline font-semibold"
                  >
                    {COMPANY_CONTACT.email}
                  </a>
                </div>
              </div>

              <Link
                href="/contact"
                className="group w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-4 rounded-full text-base font-bold text-white bg-[#181520] hover:bg-[#2563eb] shadow-lg shadow-[#181520]/10 hover:shadow-blue-500/25 transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:scale-[1.02]"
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

            <div
              data-scrollscape="16"
              className="h-[280px] sm:h-[380px] lg:h-[460px] rounded-3xl noomo-glass p-3 relative overflow-hidden flex items-center justify-center"
            >
              <GlobalGlobe3DCanvas className="w-full h-full" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
