"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { createStudioScene } from "./studioScene";
import { createCrispCanvas, enhanceCanvasTexture } from "./textureQuality";

function createTelemetryTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCrispCanvas(640, 400, 3);
  if (ctx) {
    ctx.fillStyle = "#f8faff";
    ctx.fillRect(0, 0, 640, 400);

    ctx.fillStyle = "#ecfeff";
    ctx.beginPath();
    ctx.roundRect(28, 26, 220, 36, 18);
    ctx.fill();
    ctx.fillStyle = "#0d9488";
    ctx.font = "bold 15px sans-serif";
    ctx.fillText("24/7 HEALTH TELEMETRY", 46, 49);

    ctx.fillStyle = "#181520";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText("99.99% Uptime SLA", 28, 114);
    ctx.fillStyle = "#5d606e";
    ctx.font = "20px sans-serif";
    ctx.fillText("0 Vulnerabilities • Automated Backups", 28, 150);

    // 14 Green uptime bars
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = "#10b981";
      ctx.beginPath();
      ctx.roundRect(28 + i * 42, 200, 28, 110, 8);
      ctx.fill();
    }

    ctx.fillStyle = "#0f172a";
    ctx.beginPath();
    ctx.roundRect(28, 330, 584, 46, 12);
    ctx.fill();
    ctx.fillStyle = "#34d399";
    ctx.font = "bold 15px monospace";
    ctx.fillText("✓ SSL Strict  •  ✓ Daily Snapshot  •  ✓ Staging QA", 48, 358);
  }
  return enhanceCanvasTexture(new THREE.CanvasTexture(canvas));
}

export function WebMaintenance3DCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const studio = createStudioScene(container, [0, 0.2, 6.0], 0x0d9488);

    // 1. Telemetry Screen
    const telTex = createTelemetryTexture();
    const screenBoard = new THREE.Mesh(
      new THREE.BoxGeometry(3.25, 2.04, 0.1),
      new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.18, clearcoat: 0.9 })
    );
    const screenFace = new THREE.Mesh(
      new THREE.PlaneGeometry(3.12, 1.92),
      new THREE.MeshBasicMaterial({ map: telTex })
    );
    screenFace.position.z = 0.055;
    const screenGroup = new THREE.Group();
    screenGroup.add(screenBoard, screenFace);
    screenGroup.position.set(0.28, 0.12, 0);
    studio.rootGroup.add(screenGroup);

    // 2. Cloud Server Rack Tower (left)
    const rackGroup = new THREE.Group();
    const rackBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.82, 1.85, 0.65),
      new THREE.MeshPhysicalMaterial({ color: 0x1e293b, metalness: 0.65, roughness: 0.28, clearcoat: 0.7 })
    );
    rackGroup.add(rackBody);
    for (let i = 0; i < 4; i++) {
      const led = new THREE.Mesh(
        new THREE.SphereGeometry(0.045, 16, 16),
        new THREE.MeshBasicMaterial({ color: 0x10b981 })
      );
      led.position.set(0.24, 0.55 - i * 0.36, 0.34);
      rackGroup.add(led);
    }
    rackGroup.position.set(-1.72, -0.15, 0.45);
    rackGroup.rotation.y = 0.35;
    studio.rootGroup.add(rackGroup);

    // 3. Security Shield Ring
    const shieldRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.45, 0.07, 16, 48),
      new THREE.MeshPhysicalMaterial({ color: 0x0d9488, metalness: 0.55, roughness: 0.2, clearcoat: 0.9 })
    );
    shieldRing.position.set(1.75, 0.78, 0.52);
    studio.rootGroup.add(shieldRing);

    const cleanup = studio.start((t) => {
      studio.rootGroup.rotation.y = Math.sin(t * 0.45) * 0.14;
      screenGroup.position.y = 0.12 + Math.sin(t * 1.1) * 0.05;
      rackGroup.position.y = -0.15 + Math.cos(t * 1.2) * 0.06;
      shieldRing.rotation.y = t * 0.9;
    });

    return () => {
      cleanup();
      telTex.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full touch-none cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D Website Maintenance and Uptime Monitoring"
    />
  );
}
