"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type {
  ServiceAnimationIdentity,
  ServiceSignatureMode,
} from "@/data/serviceAnimationIdentities";
import "./service-identities.css";

gsap.registerPlugin(ScrollTrigger);

interface ServiceIdentityMotionProps {
  identity: ServiceAnimationIdentity | null;
  children: React.ReactNode;
  className?: string;
}

function getMotionProfile(mode: ServiceSignatureMode) {
  switch (mode) {
    case "pixel-horizon":
    case "codeflow-canvas":
    case "stackwave-architecture":
      return { y: 26, x: 0, scale: 0.98, duration: 0.72, ease: "power3.out" };
    case "shopwave-motion":
    case "appleflow-glass":
    case "visualverse":
      return { y: 18, x: 0, scale: 0.96, duration: 0.8, ease: "power2.out" };
    case "twinframe-sync":
    case "nexus-dataflow":
    case "framecraft-flow":
    case "frameflow-studio":
      return { y: 12, x: -20, scale: 0.985, duration: 0.65, ease: "power3.out" };
    case "siteguard-pulse":
    case "testflow-matrix":
    case "rankrise-motion":
      return { y: 14, x: 0, scale: 0.99, duration: 0.55, ease: "power2.out" };
    case "growthwave":
    case "convertflow":
    case "brandform-motion":
    case "motionverse-3d":
      return { y: 28, x: 0, scale: 0.95, duration: 0.62, ease: "back.out(1.2)" };
    default:
      return { y: 20, x: 0, scale: 0.98, duration: 0.68, ease: "power3.out" };
  }
}

export function ServiceIdentityMotion({
  identity,
  children,
  className = "",
}: ServiceIdentityMotionProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || !identity) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const profile = getMotionProfile(identity.signatureMode);
    const isMobile = window.innerWidth < 768;

    const ctx = gsap.context(() => {
      // Signature card/stage stagger reveals
      gsap.utils.toArray<HTMLElement>("[data-service-card]").forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            opacity: 0,
            y: profile.y,
            x: isMobile ? 0 : profile.x * (i % 2 === 0 ? 1 : -1),
            scale: profile.scale,
          },
          {
            opacity: 1,
            y: 0,
            x: 0,
            scale: 1,
            duration: profile.duration,
            ease: profile.ease,
            clearProps: "transform",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
            },
          }
        );
      });

      // Signature media reveal (Imageveil / Parallax / Zoom)
      gsap.utils.toArray<HTMLElement>("[data-service-media]").forEach((media) => {
        if (
          identity.signatureMode === "wordflow-studio" ||
          identity.signatureMode === "pixel-horizon" ||
          identity.signatureMode === "motionverse-3d"
        ) {
          gsap.fromTo(
            media,
            { clipPath: "inset(0 100% 0 0 round 1.5rem)", opacity: 0.5 },
            {
              clipPath: "inset(0 0% 0 0 round 1.5rem)",
              opacity: 1,
              duration: 0.85,
              ease: "power3.inOut",
              clearProps: "clipPath",
              scrollTrigger: {
                trigger: media,
                start: "top 88%",
                once: true,
              },
            }
          );
        } else {
          gsap.fromTo(
            media,
            { opacity: 0, y: 20, scale: 0.97 },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.75,
              ease: "power2.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: media,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      });

      // Sequential number counter / progress line for Siteguard, Rankrise, Testflow
      gsap.utils.toArray<HTMLElement>("[data-service-progress]").forEach((bar) => {
        gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: "power2.out",
            transformOrigin: "left center",
            scrollTrigger: {
              trigger: bar,
              start: "top 92%",
              once: true,
            },
          }
        );
      });
    }, el);

    return () => ctx.revert();
  }, [identity]);

  if (!identity) {
    return <div className={className}>{children}</div>;
  }

  const showGrid =
    identity.signatureMode === "pixel-horizon" ||
    identity.signatureMode === "codeflow-canvas" ||
    identity.signatureMode === "stackwave-architecture" ||
    identity.signatureMode === "cloudstream-grid" ||
    identity.signatureMode === "testflow-matrix";

  return (
    <div
      ref={containerRef}
      data-service-identity={identity.slug}
      data-signature-mode={identity.signatureMode}
      className={`relative ${className}`}
      style={
        {
          "--service-heading-font": identity.headingFontVar,
          "--service-body-font": identity.bodyFontVar,
          "--service-mono-font": identity.monoFontVar,
        } as React.CSSProperties
      }
    >
      {/* Subtle White/Light Blue & Lavender Signature Ambient Layer */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-0 bg-gradient-to-br ${identity.lightAccentClass} opacity-65`}
      />
      {showGrid && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-0 service-grid-lines opacity-55"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-blue-300/20 blur-[90px] z-0 service-lavender-orb"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-violet-300/20 blur-[90px] z-0 service-lavender-orb"
      />

      <div className="relative z-10">{children}</div>
    </div>
  );
}
