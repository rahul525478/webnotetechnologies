"use client";

import React, { useEffect, useRef } from "react";

interface FlowerSpec {
  xRatio: number;
  maxHeight: number;
  stemCurve: number;
  delay: number;
  growDuration: number;
  petalCount: number;
  petalRadius: number;
  petalColor: string;
  innerColor: string;
  centerColor: string;
  swayPhase: number;
  swayAmp: number;
  leafCount: number;
}

interface GrassBlade {
  xRatio: number;
  height: number;
  lean: number;
  delay: number;
  color: string;
  phase: number;
}

interface FallingPetal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  color: string;
  alpha: number;
}

const FLOWER_PALETTES = [
  { petal: "#fb7185", inner: "#fda4af", center: "#fbbf24" }, // Rose coral
  { petal: "#a78bfa", inner: "#ddd6fe", center: "#facc15" }, // Lavender violet
  { petal: "#38bdf8", inner: "#bae6fd", center: "#fde047" }, // Sky blue cosmos
  { petal: "#f472b6", inner: "#fbcfe8", center: "#f59e0b" }, // Pink blossom
  { petal: "#fb923c", inner: "#fed7aa", center: "#fef08a" }, // Marigold sun
  { petal: "#34d399", inner: "#a7f3d0", center: "#facc15" }, // Mint botanical
  { petal: "#60a5fa", inner: "#bfdbfe", center: "#fbbf24" }, // Periwinkle
];

function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
}

/**
 * Bloomscape: An organic living garden canvas where grass rises, stems grow,
 * leaves unfold, colorful multi-petal flowers bloom gradually, and soft petals
 * drift across a subtly shifting pastel sky behind the homepage.
 */
export function HomepageBloomscapeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const isMobile = width < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const flowerCount = isMobile ? 18 : 34;
    const flowers: FlowerSpec[] = Array.from({ length: flowerCount }, (_, i) => {
      const palette = FLOWER_PALETTES[i % FLOWER_PALETTES.length];
      // Spread across bottom horizon, denser near edges so center content breathes
      const rawX = (i + 0.5) / flowerCount;
      const jitter = ((Math.sin(i * 19.7) + 1) * 0.5 - 0.5) * (0.6 / flowerCount);
      return {
        xRatio: Math.min(0.98, Math.max(0.02, rawX + jitter)),
        maxHeight: (isMobile ? 95 : 130) + ((i * 37) % (isMobile ? 115 : 190)),
        stemCurve: Math.sin(i * 3.1) * (isMobile ? 18 : 28),
        delay: (i % 9) * 0.32 + Math.floor(i / 9) * 0.45,
        growDuration: 2.8 + (i % 4) * 0.45,
        petalCount: 5 + (i % 4),
        petalRadius: (isMobile ? 11 : 15) + (i % 5) * 2.8,
        petalColor: palette.petal,
        innerColor: palette.inner,
        centerColor: palette.center,
        swayPhase: i * 0.9,
        swayAmp: 6 + (i % 4) * 2.5,
        leafCount: 2 + (i % 2),
      };
    });

    const grassCount = isMobile ? 48 : 96;
    const grassBlades: GrassBlade[] = Array.from({ length: grassCount }, (_, i) => ({
      xRatio: (i + Math.random() * 0.6) / grassCount,
      height: (isMobile ? 28 : 42) + (i % 5) * 11,
      lean: Math.sin(i * 2.3) * 14,
      delay: (i % 12) * 0.12,
      color: i % 3 === 0 ? "#34d399" : i % 3 === 1 ? "#10b981" : "#6ee7b7",
      phase: i * 0.4,
    }));

    const petalCount = isMobile ? 14 : 26;
    const fallingPetals: FallingPetal[] = Array.from({ length: petalCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: -0.25 + Math.random() * 0.55,
      vy: 0.35 + Math.random() * 0.55,
      size: 4 + (i % 4) * 1.8,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      color: FLOWER_PALETTES[i % FLOWER_PALETTES.length].petal,
      alpha: 0.42 + (i % 3) * 0.14,
    }));

    let animId = 0;
    const startTime = performance.now();

    const drawFrame = (now: number) => {
      const elapsed = prefersReduced ? 12 : (now - startTime) / 1000;
      const scrollRatio = Math.min(
        1,
        window.scrollY / Math.max(1, document.documentElement.scrollHeight - height)
      );

      // Dynamic pastel sky shift as garden blooms & user scrolls
      const skyMix = Math.min(1, elapsed / 7) * 0.5 + scrollRatio * 0.5;
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, skyMix > 0.5 ? "#eef4ff" : "#edf3fc");
      skyGrad.addColorStop(0.55, "#f5f8fe");
      skyGrad.addColorStop(1, skyMix > 0.5 ? "#e6f4f1" : "#e9effb");
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // Soft sunlit meadow glow near bottom horizon
      const meadowGlow = ctx.createRadialGradient(
        width * 0.5,
        height * 0.96,
        20,
        width * 0.5,
        height * 0.96,
        width * 0.72
      );
      meadowGlow.addColorStop(0, "rgba(167, 243, 208, 0.32)");
      meadowGlow.addColorStop(0.55, "rgba(191, 219, 254, 0.16)");
      meadowGlow.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = meadowGlow;
      ctx.fillRect(0, 0, width, height);

      // 1. Growing Grass Blades along bottom horizon
      for (const g of grassBlades) {
        const gp = easeOutCubic((elapsed - g.delay) / 2.2);
        if (gp <= 0.01) continue;
        const gx = g.xRatio * width;
        const gy = height + 4;
        const sway = prefersReduced ? 0 : Math.sin(elapsed * 1.4 + g.phase) * 5;
        const tipX = gx + (g.lean + sway) * gp;
        const tipY = gy - g.height * gp;

        ctx.strokeStyle = g.color;
        ctx.globalAlpha = 0.52 * gp;
        ctx.lineWidth = 2.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(gx, gy);
        ctx.quadraticCurveTo(gx + g.lean * 0.35 * gp, gy - g.height * 0.5 * gp, tipX, tipY);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;

      // 2. Stems, Unfolding Leaves, and Blooming Flowers
      for (const f of flowers) {
        const localT = elapsed - f.delay;
        if (localT <= 0) continue;

        const stemProg = easeOutCubic(localT / (f.growDuration * 0.65));
        const leafProg = easeOutCubic((localT - f.growDuration * 0.25) / (f.growDuration * 0.45));
        const bloomProg = easeOutCubic((localT - f.growDuration * 0.45) / (f.growDuration * 0.6));

        const baseX = f.xRatio * width;
        const baseY = height + 6;
        const sway = prefersReduced
          ? 0
          : Math.sin(elapsed * 1.15 + f.swayPhase) * f.swayAmp * stemProg;
        const curH = f.maxHeight * stemProg;
        const ctrlX = baseX + f.stemCurve * 0.6 * stemProg + sway * 0.4;
        const ctrlY = baseY - curH * 0.55;
        const tipX = baseX + f.stemCurve * stemProg + sway;
        const tipY = baseY - curH;

        // Stem
        ctx.strokeStyle = "#10b981";
        ctx.globalAlpha = 0.72;
        ctx.lineWidth = isMobile ? 2.2 : 2.8;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
        ctx.stroke();

        // Unfolding leaves along stem
        if (leafProg > 0.02) {
          for (let l = 0; l < f.leafCount; l++) {
            const tPos = 0.35 + l * 0.24;
            const lx =
              (1 - tPos) * (1 - tPos) * baseX +
              2 * (1 - tPos) * tPos * ctrlX +
              tPos * tPos * tipX;
            const ly =
              (1 - tPos) * (1 - tPos) * baseY +
              2 * (1 - tPos) * tPos * ctrlY +
              tPos * tPos * tipY;
            const dir = l % 2 === 0 ? 1 : -1;
            const leafLen = (isMobile ? 14 : 19) * leafProg;

            ctx.save();
            ctx.translate(lx, ly);
            ctx.rotate(dir * (0.55 + sway * 0.015));
            ctx.fillStyle = l % 2 === 0 ? "#34d399" : "#10b981";
            ctx.globalAlpha = 0.75 * leafProg;
            ctx.beginPath();
            ctx.ellipse(dir * leafLen * 0.5, 0, leafLen * 0.55, leafLen * 0.24, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
        }

        // Gradual multi-petal bloom
        if (bloomProg > 0.02) {
          ctx.save();
          ctx.translate(tipX, tipY);
          const rotSpeed = prefersReduced ? 0 : Math.sin(elapsed * 0.7 + f.swayPhase) * 0.12;
          ctx.rotate(rotSpeed);

          const pRad = f.petalRadius * bloomProg;
          for (let p = 0; p < f.petalCount; p++) {
            const angle = (p * Math.PI * 2) / f.petalCount;
            ctx.save();
            ctx.rotate(angle);

            // Outer petal
            ctx.fillStyle = f.petalColor;
            ctx.globalAlpha = 0.85 * bloomProg;
            ctx.beginPath();
            ctx.ellipse(pRad * 0.62, 0, pRad * 0.55, pRad * 0.32, 0, 0, Math.PI * 2);
            ctx.fill();

            // Inner soft highlight
            ctx.fillStyle = f.innerColor;
            ctx.globalAlpha = 0.65 * bloomProg;
            ctx.beginPath();
            ctx.ellipse(pRad * 0.45, 0, pRad * 0.32, pRad * 0.16, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Flower center
          ctx.fillStyle = f.centerColor;
          ctx.globalAlpha = 0.95 * bloomProg;
          ctx.beginPath();
          ctx.arc(0, 0, Math.max(2.5, pRad * 0.26), 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
      }

      // 3. Drifting Falling Petals
      if (!prefersReduced) {
        for (const pt of fallingPetals) {
          pt.x += pt.vx + Math.sin(elapsed + pt.rot) * 0.22;
          pt.y += pt.vy;
          pt.rot += pt.vRot;

          if (pt.y > height + 20) {
            pt.y = -15;
            pt.x = Math.random() * width;
          }
          if (pt.x < -20) pt.x = width + 15;
          if (pt.x > width + 20) pt.x = -15;

          ctx.save();
          ctx.translate(pt.x, pt.y);
          ctx.rotate(pt.rot);
          ctx.fillStyle = pt.color;
          ctx.globalAlpha = pt.alpha;
          ctx.beginPath();
          ctx.ellipse(0, 0, pt.size, pt.size * 0.55, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      ctx.globalAlpha = 1;
      if (!prefersReduced) {
        animId = requestAnimationFrame(drawFrame);
      }
    };

    if (prefersReduced) {
      drawFrame(performance.now());
    } else {
      animId = requestAnimationFrame(drawFrame);
    }

    window.addEventListener("resize", resize, { passive: true });
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-0 pointer-events-none select-none"
    />
  );
}
