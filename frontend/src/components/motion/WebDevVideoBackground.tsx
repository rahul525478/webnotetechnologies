"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

/**
 * Subtle, borderless, full-screen background video with atmospheric diffusion,
 * scroll-linked parallax motion, and automatic fallback for reduced-motion or
 * restricted mobile playback.
 */
export function WebDevVideoBackground() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReduced = useReducedMotion();
  const [videoFailed, setVideoFailed] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 75,
    damping: 26,
    restDelta: 0.001,
  });

  const scale = useTransform(smoothProgress, [0, 0.5, 1], [1.04, 1.09, 1.05]);
  const translateY = useTransform(smoothProgress, [0, 1], ["0%", "-3.5%"]);
  const veilOpacity = useTransform(smoothProgress, [0, 0.5, 1], [0.82, 0.88, 0.84]);

  useEffect(() => {
    if (prefersReduced) return;
    const vid = videoRef.current;
    if (!vid) return;
    vid.muted = true;
    vid.defaultMuted = true;
    const playPromise = vid.play();
    if (playPromise !== undefined) {
      playPromise.catch(() => {
        // Browser blocked autoplay; static ambient gradient remains visible
      });
    }
  }, [prefersReduced]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none overflow-hidden select-none bg-[#eef2fa]"
    >
      {/* Fallback / Base Ambient Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 55% at 20% 10%, rgba(59, 130, 246, 0.16), transparent 60%), radial-gradient(ellipse 70% 50% at 85% 25%, rgba(6, 182, 212, 0.14), transparent 55%), linear-gradient(180deg, #e8eef9 0%, #f2f5fc 55%, #e5ecf8 100%)",
        }}
      />

      {!prefersReduced && !videoFailed && (
        <motion.div
          style={{ scale, y: translateY, willChange: "transform" }}
          className="absolute -inset-6 w-[calc(100%+3rem)] h-[calc(100%+3rem)]"
        >
          <video
            ref={videoRef}
            src="/videos/web-dev-bg.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            disablePictureInPicture
            onError={() => setVideoFailed(true)}
            className="w-full h-full object-cover object-center opacity-35 blur-xl saturate-125 brightness-105"
          />
        </motion.div>
      )}

      {/* Frosted editorial gradient overlay guaranteeing crisp text contrast above video */}
      <motion.div
        style={prefersReduced ? { opacity: 0.86 } : { opacity: veilOpacity }}
        className="absolute inset-0 bg-gradient-to-b from-[#eef2fa]/90 via-[#f4f7fd]/82 to-[#e8eef9]/92 backdrop-blur-md"
      />
    </div>
  );
}
