"use client";

import React, { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * GSAP Page Transition wrapper for smooth route entrances.
 */
export function NoomoPageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.85, y: 8 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", clearProps: "transform" }
      );
    }, el);

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 120);

    return () => {
      clearTimeout(refreshTimer);
      ctx.revert();
    };
  }, [pathname]);

  return (
    <div ref={containerRef} className="w-full">
      {children}
    </div>
  );
}

interface NoomoRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  immediate?: boolean;
}

/**
 * GSAP ScrollTrigger section/block reveal inspired by Noomo Agency.
 */
export function NoomoReveal({
  children,
  className,
  delay = 0,
  y = 26,
  duration = 0.72,
  immediate = false,
}: NoomoRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      if (immediate) {
        gsap.fromTo(
          el,
          { opacity: 0, y: Math.min(y, 18) },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay,
            ease: "power3.out",
            clearProps: "transform",
          }
        );
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, y },
          {
            opacity: 1,
            y: 0,
            duration,
            delay,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              once: true,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, [delay, y, duration, immediate]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

interface NoomoParallaxFrameProps {
  children: React.ReactNode;
  className?: string;
  speed?: number;
}

/**
 * Subtle GSAP ScrollTrigger scrub parallax for 3D canvases and editorial showcase images.
 */
export function NoomoParallaxFrame({
  children,
  className,
  speed = 4,
}: NoomoParallaxFrameProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduceMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -speed / 2 },
        {
          yPercent: speed / 2,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [speed]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}

/**
 * Editorial Section Header matching Noomo's high-contrast index + display title layout.
 */
export function NoomoSectionHeader({
  eyebrow,
  indexLabel,
  title,
  description,
  rightSlot,
  className,
}: {
  eyebrow: string;
  indexLabel?: string;
  title: string;
  description?: string;
  rightSlot?: React.ReactNode;
  className?: string;
}) {
  return (
    <NoomoReveal
      className={cn(
        "flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 sm:pb-10 mb-10 sm:mb-14 border-b border-[#181520]/12",
        className
      )}
    >
      <div className="max-w-3xl">
        <div className="inline-flex items-center gap-2.5 mb-4">
          {indexLabel && (
            <span className="text-2xs font-mono font-bold text-[#2563eb] bg-white/85 border border-[#181520]/12 px-2.5 py-0.5 rounded-full">
              {indexLabel}
            </span>
          )}
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#181520] bg-white/80 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#181520]/10 shadow-2xs">
            {eyebrow}
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#181520] tracking-[-0.03em] leading-[1.06]">
          {title}
        </h2>
        {description && (
          <p className="text-[#5d606e] mt-4 leading-relaxed font-normal text-base sm:text-lg max-w-2xl">
            {description}
          </p>
        )}
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </NoomoReveal>
  );
}
