"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { createStudioScene } from "./studioScene";
import { createCrispCanvas, enhanceCanvasTexture } from "./textureQuality";

function createEditorialTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCrispCanvas(640, 440, 3);
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 640, 440);

    ctx.fillStyle = "#ecfdf5";
    ctx.beginPath();
    ctx.roundRect(32, 28, 190, 34, 17);
    ctx.fill();
    ctx.fillStyle = "#059669";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("EDITORIAL & AEO", 48, 50);

    ctx.fillStyle = "#181520";
    ctx.font = "bold 30px sans-serif";
    ctx.fillText("Structured Web Content", 32, 108);
    ctx.fillStyle = "#5d606e";
    ctx.font = "18px sans-serif";
    ctx.fillText("Conversion Messaging • Semantic Hierarchy", 32, 142);

    // Clean editorial text & readability bars
    [186, 232, 278].forEach((y, i) => {
      ctx.fillStyle = i === 0 ? "rgba(16,185,129,0.22)" : "rgba(24,21,32,0.08)";
      ctx.beginPath();
      ctx.roundRect(32, y, 560 - i * 60, 26, 8);
      ctx.fill();
    });

    // Readability & SEO scorecard
    ctx.fillStyle = "#f8faff";
    ctx.beginPath();
    ctx.roundRect(32, 330, 576, 82, 16);
    ctx.fill();
    ctx.strokeStyle = "rgba(16,185,129,0.25)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "#059669";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("Readability: 98/100   •   Schema: Validated ✓", 56, 378);
  }
  return enhanceCanvasTexture(new THREE.CanvasTexture(canvas));
}

export function WebContent3DCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const studio = createStudioScene(container, [0, 0.18, 5.8], 0x10b981);

    const editTex = createEditorialTexture();
    const sheetMain = new THREE.Mesh(
      new THREE.BoxGeometry(3.3, 2.24, 0.08),
      new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2, clearcoat: 0.85 })
    );
    const sheetFace = new THREE.Mesh(
      new THREE.PlaneGeometry(3.18, 2.12),
      new THREE.MeshBasicMaterial({ map: editTex })
    );
    sheetFace.position.z = 0.045;
    const sheetGroup = new THREE.Group();
    sheetGroup.add(sheetMain, sheetFace);
    studio.rootGroup.add(sheetGroup);

    // Floating editorial stylus / pen
    const penGroup = new THREE.Group();
    const penBody = new THREE.Mesh(
      new THREE.CylinderGeometry(0.075, 0.075, 1.45, 24),
      new THREE.MeshPhysicalMaterial({ color: 0x10b981, metalness: 0.4, roughness: 0.2, clearcoat: 0.9 })
    );
    const penTip = new THREE.Mesh(
      new THREE.ConeGeometry(0.075, 0.28, 24),
      new THREE.MeshStandardMaterial({ color: 0x181520, metalness: 0.7, roughness: 0.2 })
    );
    penTip.position.y = -0.86;
    penTip.rotation.x = Math.PI;
    penGroup.add(penBody, penTip);
    penGroup.position.set(1.75, 0.25, 0.55);
    penGroup.rotation.z = -0.45;
    studio.rootGroup.add(penGroup);

    const cleanup = studio.start((t) => {
      studio.rootGroup.rotation.y = Math.sin(t * 0.45) * 0.14;
      sheetGroup.position.y = Math.sin(t * 1.1) * 0.05;
      penGroup.position.y = 0.25 + Math.cos(t * 1.35) * 0.09;
    });

    return () => {
      cleanup();
      editTex.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full touch-none cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D Website Content and Editorial Layout"
    />
  );
}
