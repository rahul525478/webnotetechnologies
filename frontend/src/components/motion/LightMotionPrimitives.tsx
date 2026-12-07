"use client";

import React, { useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/**
 * Top reading/scroll progress bar for detail, article, and legal pages.
 */
export function ScrollProgressBar({
  gradientClassName = "from-blue-500 via-indigo-500 to-cyan-500",
}: {
  gradientClassName?: string;
} = {}) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className={cn(
        "fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r origin-left z-50 pointer-events-none",
        gradientClassName
      )}
    />
  );
}

/**
 * Subtle light-theme architectural dot-grid + drifting soft blue/indigo glow backdrop.
 */
export function AnimatedGridBackdrop({
  variant = "blue",
}: {
  variant?: "blue" | "cyan" | "indigo";
}) {
  const prefersReduced = useReducedMotion();

  const orbColors =
    variant === "cyan"
      ? ["bg-cyan-200/45", "bg-blue-200/40"]
      : variant === "indigo"
        ? ["bg-indigo-200/45", "bg-sky-200/40"]
        : ["bg-blue-200/45", "bg-indigo-200/40"];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(rgba(148, 163, 184, 0.32) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 28, 0], y: [0, -18, 0], scale: [1, 1.06, 1] }
        }
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute -top-24 right-1/4 w-72 sm:w-[420px] h-72 sm:h-[420px] rounded-full blur-3xl",
          orbColors[0]
        )}
      />
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, -24, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }
        }
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute -bottom-24 -left-20 w-72 sm:w-[420px] h-72 sm:h-[420px] rounded-full blur-3xl",
          orbColors[1]
        )}
      />
    </div>
  );
}

interface BlurTextRevealProps {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  trigger?: "mount" | "view";
}

/**
 * Word-by-word blur + lift reveal inspired by react-bits BlurText & motion-primitives WordReveal.
 */
export function BlurTextReveal({
  text,
  className,
  delay = 0,
  stagger = 0.035,
  as: Tag = "h1",
  trigger = "mount",
}: BlurTextRevealProps) {
  const prefersReduced = useReducedMotion();
  const words = text.split(" ");

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  const MotionTag = motion[Tag];

  return (
    <MotionTag
      className={cn("inline-block", className)}
      initial="hidden"
      animate={trigger === "mount" ? "visible" : undefined}
      whileInView={trigger === "view" ? "visible" : undefined}
      viewport={trigger === "view" ? { once: true, amount: 0.25 } : undefined}
    >
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          className="inline-block will-change-[transform,opacity,filter]"
          variants={{
            hidden: { opacity: 0, y: 12, filter: "blur(6px)" },
            visible: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                duration: 0.45,
                delay: delay + idx * stagger,
                ease: EASE_OUT,
              },
            },
          }}
        >
          {word}
          {idx < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </MotionTag>
  );
}

interface FadeSlideInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  trigger?: "view" | "mount";
}

/**
 * Lightweight scroll-or-mount entrance inspired by react-bits FadeContent / AnimatedContent.
 */
export function FadeSlideIn({
  children,
  className,
  delay = 0,
  y = 18,
  duration = 0.48,
  trigger = "view",
}: FadeSlideInProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={trigger === "mount" ? { opacity: 1, y: 0 } : undefined}
      whileInView={trigger === "view" ? { opacity: 1, y: 0 } : undefined}
      viewport={trigger === "view" ? { once: true, amount: 0.1 } : undefined}
      transition={{ duration, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

interface SpotlightGlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  hoverLift?: boolean;
  shimmerBorder?: boolean;
}

/**
 * Light-theme frosted glass card with cursor-tracking spotlight & optional light-color top sheen.
 */
export function SpotlightGlassCard({
  children,
  className,
  spotlightColor = "rgba(37, 99, 235, 0.09)",
  hoverLift = true,
  shimmerBorder = false,
  ...rest
}: SpotlightGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-[0_8px_30px_-10px_rgba(15,23,42,0.06),inset_0_1px_1px_rgba(255,255,255,0.95)] transition-all duration-300",
        hoverLift &&
          "hover:-translate-y-1 hover:border-blue-300/90 hover:shadow-[0_20px_44px_-12px_rgba(37,99,235,0.14)]",
        shimmerBorder && "ring-1 ring-blue-500/15",
        className
      )}
      {...rest}
    >
      {shimmerBorder && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-blue-500/70 to-transparent"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(340px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 75%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </div>
  );
}

/**
 * Clean light-theme animated accordion for FAQs and expandable details.
 */
export function LightAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={idx}
            className="rounded-2xl bg-white/90 backdrop-blur-xl border border-slate-200/90 shadow-2xs overflow-hidden transition-colors hover:border-blue-300"
          >
            <button
              type="button"
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex items-center justify-between gap-4 cursor-pointer"
            >
              <span className="text-sm sm:text-base font-bold text-slate-900 tracking-tight">
                {item.q}
              </span>
              <span
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-xs font-bold transition-all duration-200",
                  isOpen
                    ? "bg-blue-600 text-white rotate-45"
                    : "bg-slate-100 text-slate-600"
                )}
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <div className="px-5 sm:px-6 pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100/90 pt-3">
                    {item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
