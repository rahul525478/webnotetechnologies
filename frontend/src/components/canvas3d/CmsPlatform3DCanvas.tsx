"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { createStudioScene } from "./studioScene";
import { createCrispCanvas, enhanceCanvasTexture } from "./textureQuality";

function createCmsWorkspaceTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCrispCanvas(680, 440, 3);
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 680, 440);

    // Header
    ctx.fillStyle = "#f1f5f9";
    ctx.fillRect(0, 0, 680, 58);
    ctx.fillStyle = "#181520";
    ctx.font = "bold 20px sans-serif";
    ctx.fillText("CMS Content Studio", 28, 36);

    // Publish CTA pill
    ctx.fillStyle = "#059669";
    ctx.beginPath();
    ctx.roundRect(536, 13, 118, 34, 17);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("Publish Live", 554, 35);

    // Modular content blocks
    const blocks = [
      { tag: "HERO BLOCK", title: "Modular Headline & Subcopy", col: "#2563eb" },
      { tag: "MEDIA ASSET", title: "CDN Responsive Image Gallery", col: "#7c3aed" },
      { tag: "SEO SCHEMA", title: "JSON-LD & OpenGraph Fields", col: "#059669" },
    ];
    blocks.forEach((b, i) => {
      const y = 84 + i * 112;
      ctx.fillStyle = "#f8faff";
      ctx.beginPath();
      ctx.roundRect(28, y, 624, 92, 16);
      ctx.fill();
      ctx.strokeStyle = "rgba(24,21,32,0.1)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = b.col;
      ctx.beginPath();
      ctx.roundRect(48, y + 18, 126, 26, 13);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText(b.tag, 64, y + 36);

      ctx.fillStyle = "#181520";
      ctx.font = "bold 21px sans-serif";
      ctx.fillText(b.title, 48, y + 72);
    });
  }
  return enhanceCanvasTexture(new THREE.CanvasTexture(canvas));
}

export function CmsPlatform3DCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const studio = createStudioScene(container, [0, 0.18, 5.8], 0x059669);

    // 1. Main CMS Studio Board
    const cmsTex = createCmsWorkspaceTexture();
    const board = new THREE.Mesh(
      new THREE.BoxGeometry(3.4, 2.24, 0.1),
      new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.2, clearcoat: 0.85 })
    );
    const face = new THREE.Mesh(
      new THREE.PlaneGeometry(3.28, 2.12),
      new THREE.MeshBasicMaterial({ map: cmsTex })
    );
    face.position.z = 0.055;
    const boardGroup = new THREE.Group();
    boardGroup.add(board, face);
    boardGroup.position.set(-0.15, 0.08, 0);
    studio.rootGroup.add(boardGroup);

    // 2. Floating 3D Content Block Tiles
    const tileColors = [0x2563eb, 0x7c3aed, 0x059669];
    const tiles: THREE.Mesh[] = [];
    tileColors.forEach((col, i) => {
      const tile = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.42, 0.14),
        new THREE.MeshPhysicalMaterial({ color: col, roughness: 0.25, metalness: 0.2, clearcoat: 0.9 })
      );
      tile.position.set(1.85, 0.72 - i * 0.68, 0.45);
      tile.rotation.y = -0.35;
      tiles.push(tile);
      studio.rootGroup.add(tile);
    });

    const cleanup = studio.start((t) => {
      studio.rootGroup.rotation.y = Math.sin(t * 0.45) * 0.15;
      boardGroup.position.y = 0.08 + Math.sin(t * 1.1) * 0.05;
      tiles.forEach((tile, i) => {
        tile.position.x = 1.85 + Math.sin(t * 1.4 + i) * 0.08;
      });
    });

    return () => {
      cleanup();
      cmsTex.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full touch-none cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D Content Management System"
    />
  );
}
