"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { getServiceGradientTheme } from "@/data/serviceThemes";

/**
 * Transparent, layered animated gradient backdrop tailored per service page.
 * Uses GPU-composited transforms for smooth 60fps mobile & desktop motion.
 */
export function ServiceGradientBackdrop({ slug }: { slug: string }) {
  const prefersReduced = useReducedMotion();
  const theme = getServiceGradientTheme(slug);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle architectural dot pattern */}
      <div
        className="absolute inset-0 opacity-45"
        style={{
          backgroundImage:
            "radial-gradient(rgba(100, 116, 139, 0.26) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Static layered mesh gradient */}
      <div
        className="absolute inset-0"
        style={{ background: theme.meshGradient }}
      />

      {/* Animated drifting transparent gradient orbs (GPU-accelerated) */}
      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 34, -12, 0], y: [0, -22, 14, 0], scale: [1, 1.09, 0.96, 1] }
        }
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
        style={{ backgroundColor: theme.orb1, willChange: "transform" }}
        className="absolute -top-28 right-1/5 w-72 sm:w-[460px] h-72 sm:h-[460px] rounded-full blur-3xl"
      />

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, -28, 18, 0], y: [0, 24, -14, 0], scale: [1, 1.07, 0.98, 1] }
        }
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        style={{ backgroundColor: theme.orb2, willChange: "transform" }}
        className="absolute -bottom-24 -left-20 w-72 sm:w-[440px] h-72 sm:h-[440px] rounded-full blur-3xl"
      />

      <motion.div
        animate={
          prefersReduced
            ? undefined
            : { x: [0, 20, -20, 0], y: [0, 16, -16, 0], scale: [1, 1.05, 1] }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{ backgroundColor: theme.orb3, willChange: "transform" }}
        className="hidden sm:block absolute top-1/3 left-1/2 -translate-x-1/2 w-[380px] h-[380px] rounded-full blur-3xl"
      />
    </div>
  );
}
