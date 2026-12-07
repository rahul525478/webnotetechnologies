"use client";

import React, { useEffect, useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Full-screen, borderless, autoplay muted looping background video with
 * smooth scroll-linked parallax motion for all Website Development pages.
 */
export function WebDevVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothProgress, [0, 0.5, 1], [1, 1.05, 1.02]);
  const translateY = useTransform(smoothProgress, [0, 1], ["0%", "-3%"]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.68, 0.76, 0.72]);

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Autoplay fallback handled silently by browser policy
      });
    }
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden select-none"
    >
      <motion.div
        style={prefersReduced ? undefined : { scale, y: translateY, willChange: "transform" }}
        className="absolute inset-0 w-full h-[106%]"
      >
        <video
          ref={videoRef}
          src="/videos/web-dev-bg.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Soft translucent editorial veil preserving high text contrast above the video */}
      <motion.div
        style={prefersReduced ? { opacity: 0.72 } : { opacity: overlayOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#eef2fa]/90 via-[#f2f5fc]/80 to-[#e8eef9]/90"
      />
    </div>
  );
}
