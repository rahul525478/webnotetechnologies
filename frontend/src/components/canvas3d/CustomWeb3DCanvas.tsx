"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { createStudioScene } from "./studioScene";
import { createCrispCanvas, enhanceCanvasTexture } from "./textureQuality";

function createDashboardTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCrispCanvas(700, 440, 3);
  if (ctx) {
    ctx.fillStyle = "#f8faff";
    ctx.fillRect(0, 0, 700, 440);

    // Sidebar + Topbar
    ctx.fillStyle = "#181520";
    ctx.fillRect(0, 0, 150, 440);
    ctx.fillStyle = "#38bdf8";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("ENTERPRISE OS", 18, 42);
    ["Overview", "API Nodes", "Pipelines", "Security", "Analytics"].forEach((nav, i) => {
      ctx.fillStyle = i === 0 ? "rgba(56,189,248,0.22)" : "transparent";
      ctx.beginPath();
      ctx.roundRect(14, 72 + i * 44, 122, 34, 8);
      ctx.fill();
      ctx.fillStyle = i === 0 ? "#ffffff" : "#94a3b8";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(nav, 26, 94 + i * 44);
    });

    // Main Dashboard Header
    ctx.fillStyle = "#181520";
    ctx.font = "bold 26px sans-serif";
    ctx.fillText("Custom Web Application", 180, 52);

    // Trend Chart Card
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.roundRect(180, 76, 488, 174, 16);
    ctx.fill();
    ctx.strokeStyle = "rgba(37,99,235,0.14)";
    ctx.lineWidth = 2;
    ctx.stroke();

    const pts = [206, 184, 192, 152, 160, 118, 102];
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 5;
    ctx.beginPath();
    pts.forEach((y, i) => {
      const x = 210 + i * 70;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Bottom Architecture KPIs
    [
      { t: "API Latency", v: "18 ms", c: "#059669" },
      { t: "Throughput", v: "42k rpm", c: "#2563eb" },
    ].forEach((k, i) => {
      const x = 180 + i * 252;
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(x, 272, 236, 134, 16);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#64748b";
      ctx.font = "bold 14px sans-serif";
      ctx.fillText(k.t, x + 22, 314);
      ctx.fillStyle = k.c;
      ctx.font = "bold 34px sans-serif";
      ctx.fillText(k.v, x + 22, 368);
    });
  }
  return enhanceCanvasTexture(new THREE.CanvasTexture(canvas));
}

export function CustomWeb3DCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const studio = createStudioScene(container, [0, 0.22, 6.0], 0x2563eb);

    // 1. Main Enterprise Monitor
    const monitorGroup = new THREE.Group();
    const chassis = new THREE.Mesh(
      new THREE.BoxGeometry(3.65, 2.36, 0.14),
      new THREE.MeshPhysicalMaterial({ color: 0x1e293b, metalness: 0.72, roughness: 0.22, clearcoat: 0.85 })
    );
    monitorGroup.add(chassis);

    const dashTex = createDashboardTexture();
    const screen = new THREE.Mesh(
      new THREE.PlaneGeometry(3.45, 2.16),
      new THREE.MeshBasicMaterial({ map: dashTex })
    );
    screen.position.z = 0.075;
    monitorGroup.add(screen);

    const standNeck = new THREE.Mesh(
      new THREE.BoxGeometry(0.28, 0.65, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.8, roughness: 0.2 })
    );
    standNeck.position.set(0, -1.42, -0.05);
    monitorGroup.add(standNeck);
    studio.rootGroup.add(monitorGroup);

    // 2. Orbiting Modular Architecture Cubes
    const cubes: THREE.Mesh[] = [];
    const cubeColors = [0x2563eb, 0x06b6d4, 0x4f46e5];
    cubeColors.forEach((col, i) => {
      const cube = new THREE.Mesh(
        new THREE.BoxGeometry(0.42, 0.42, 0.42),
        new THREE.MeshPhysicalMaterial({ color: col, metalness: 0.35, roughness: 0.2, clearcoat: 0.9 })
      );
      const angle = (i * Math.PI * 2) / 3;
      cube.position.set(Math.cos(angle) * 2.35, Math.sin(angle) * 0.95, 0.55);
      cubes.push(cube);
      studio.rootGroup.add(cube);
    });

    const cleanup = studio.start((t) => {
      monitorGroup.rotation.y = Math.sin(t * 0.5) * 0.14;
      monitorGroup.position.y = Math.sin(t * 1.1) * 0.06;
      cubes.forEach((c, i) => {
        c.rotation.x = t * 0.7 + i;
        c.rotation.y = t * 0.9 + i;
      });
    });

    return () => {
      cleanup();
      dashTex.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full touch-none cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D Custom Web Application Dashboard"
    />
  );
}
