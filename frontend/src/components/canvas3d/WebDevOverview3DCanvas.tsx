"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { createStudioScene } from "./studioScene";
import { createCrispCanvas, enhanceCanvasTexture } from "./textureQuality";

function createBrowserTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCrispCanvas(720, 460, 3);
  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 720, 460);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(1, "#eef4ff");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 720, 460);

    // Browser top chrome
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, 0, 720, 52);
    ["#ef4444", "#f59e0b", "#10b981"].forEach((c, i) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(28 + i * 22, 26, 7, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(110, 12, 480, 28, 14);
    ctx.fill();
    ctx.fillStyle = "#64748b";
    ctx.font = "bold 13px sans-serif";
    ctx.fillText("https://webnotetechnologies.com", 132, 31);

    // Hero preview inside browser
    ctx.fillStyle = "#181520";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText("Responsive Web Architecture", 36, 114);
    ctx.fillStyle = "#2563eb";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("Next.js 16  •  React 19  •  TypeScript", 36, 148);

    // 3 Responsive metric cards
    const cards = [
      { label: "LCP Speed", val: "0.6s", col: "#2563eb" },
      { label: "Uptime SLA", val: "99.99%", col: "#059669" },
      { label: "Lighthouse", val: "99 / 100", col: "#0284c7" },
    ];
    cards.forEach((card, idx) => {
      const x = 36 + idx * 222;
      ctx.fillStyle = "rgba(255,255,255,0.96)";
      ctx.beginPath();
      ctx.roundRect(x, 184, 204, 124, 18);
      ctx.fill();
      ctx.strokeStyle = "rgba(24,21,32,0.08)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#64748b";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(card.label, x + 20, 220);
      ctx.fillStyle = card.col;
      ctx.font = "bold 30px sans-serif";
      ctx.fillText(card.val, x + 20, 272);
    });

    // Bottom code bar
    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.roundRect(36, 336, 648, 92, 18);
    ctx.fill();
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 16px monospace";
    ctx.fillText("export const runtime = 'edge';  // Global CDN", 60, 380);
    ctx.fillStyle = "#34d399";
    ctx.fillText("✓ Build verified • Zero CLS • Mobile-first", 60, 408);
  }
  return enhanceCanvasTexture(new THREE.CanvasTexture(canvas));
}

function createMobilePreviewTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCrispCanvas(320, 640, 3);
  if (ctx) {
    ctx.fillStyle = "#f8faff";
    ctx.fillRect(0, 0, 320, 640);
    ctx.fillStyle = "#181520";
    ctx.beginPath();
    ctx.roundRect(104, 18, 112, 24, 12);
    ctx.fill();

    ctx.fillStyle = "#2563eb";
    ctx.beginPath();
    ctx.roundRect(24, 72, 272, 150, 22);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 24px sans-serif";
    ctx.fillText("Mobile-First", 44, 134);
    ctx.font = "16px sans-serif";
    ctx.fillText("Fluid 320px+ Grid", 44, 168);

    [252, 376, 500].forEach((y, i) => {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(24, y, 272, 102, 18);
      ctx.fill();
      ctx.strokeStyle = "rgba(37,99,235,0.16)";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = i === 0 ? "#059669" : "#2563eb";
      ctx.beginPath();
      ctx.roundRect(44, y + 26, 50, 50, 14);
      ctx.fill();
      ctx.fillStyle = "#181520";
      ctx.font = "bold 18px sans-serif";
      ctx.fillText(["Edge SSR", "API Sync", "99 Lighthouse"][i], 112, y + 58);
    });
  }
  return enhanceCanvasTexture(new THREE.CanvasTexture(canvas));
}

export function WebDevOverview3DCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const studio = createStudioScene(container, [0, 0.2, 6.2], 0x2563eb);

    // 1. Desktop Browser Window
    const browserGroup = new THREE.Group();
    const frameMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      roughness: 0.18,
      metalness: 0.1,
      clearcoat: 0.9,
    });
    const browserFrame = new THREE.Mesh(new THREE.BoxGeometry(3.55, 2.32, 0.12), frameMat);
    browserGroup.add(browserFrame);

    const browserTex = createBrowserTexture();
    const browserScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(3.38, 2.16),
      new THREE.MeshBasicMaterial({ map: browserTex })
    );
    browserScreen.position.z = 0.065;
    browserGroup.add(browserScreen);
    browserGroup.position.set(-0.35, 0.12, 0);
    browserGroup.rotation.y = 0.14;
    studio.rootGroup.add(browserGroup);

    // 2. Responsive Mobile Device
    const phoneGroup = new THREE.Group();
    const phoneBody = new THREE.Mesh(
      new THREE.BoxGeometry(1.06, 2.12, 0.11),
      new THREE.MeshPhysicalMaterial({ color: 0x1e293b, metalness: 0.75, roughness: 0.22, clearcoat: 0.9 })
    );
    phoneGroup.add(phoneBody);
    const phoneTex = createMobilePreviewTexture();
    const phoneScreen = new THREE.Mesh(
      new THREE.PlaneGeometry(0.95, 1.98),
      new THREE.MeshBasicMaterial({ map: phoneTex })
    );
    phoneScreen.position.z = 0.06;
    phoneGroup.add(phoneScreen);
    phoneGroup.position.set(1.68, -0.25, 0.65);
    phoneGroup.rotation.y = -0.28;
    studio.rootGroup.add(phoneGroup);

    // 3. Orbiting Backend Architecture Ring & API Nodes
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.35, 0.025, 16, 80),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.5, roughness: 0.25 })
    );
    ring.rotation.x = Math.PI / 2.6;
    ring.position.z = -0.4;
    studio.rootGroup.add(ring);

    const dbCylinder = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.32, 0.52, 28),
      new THREE.MeshPhysicalMaterial({ color: 0x2563eb, metalness: 0.35, roughness: 0.2, clearcoat: 0.8 })
    );
    dbCylinder.position.set(-1.95, -0.85, 0.45);
    studio.rootGroup.add(dbCylinder);

    const cleanup = studio.start((t) => {
      studio.rootGroup.rotation.y = Math.sin(t * 0.45) * 0.12;
      browserGroup.position.y = 0.12 + Math.sin(t * 1.1) * 0.06;
      phoneGroup.position.y = -0.25 + Math.cos(t * 1.25) * 0.08;
      dbCylinder.rotation.y = t * 0.9;
      ring.rotation.z = t * 0.25;
    });

    return () => {
      cleanup();
      browserTex.dispose();
      phoneTex.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full touch-none cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D Website Development Architecture"
    />
  );
}
