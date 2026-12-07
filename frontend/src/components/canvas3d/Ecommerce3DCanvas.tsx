"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { createStudioScene } from "./studioScene";
import { createCrispCanvas, enhanceCanvasTexture } from "./textureQuality";

function createStorefrontTexture(): THREE.CanvasTexture {
  const { canvas, ctx } = createCrispCanvas(680, 440, 3);
  if (ctx) {
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, 680, 440);

    // Storefront Header
    ctx.fillStyle = "#fff7ed";
    ctx.fillRect(0, 0, 680, 64);
    ctx.fillStyle = "#181520";
    ctx.font = "bold 22px sans-serif";
    ctx.fillText("E-Commerce Storefront", 28, 40);
    ctx.fillStyle = "#ea580c";
    ctx.beginPath();
    ctx.roundRect(508, 16, 144, 34, 17);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px sans-serif";
    ctx.fillText("Cart (3) • $248", 528, 38);

    // 2 Product Catalog Cards
    [
      { name: "Pro Wireless Kit", price: "$149.00", badge: "BESTSELLER", col: "#ea580c" },
      { name: "Smart Studio Dock", price: "$99.00", badge: "IN STOCK", col: "#059669" },
    ].forEach((p, i) => {
      const x = 28 + i * 318;
      ctx.fillStyle = "#f8fafc";
      ctx.beginPath();
      ctx.roundRect(x, 86, 304, 232, 18);
      ctx.fill();
      ctx.strokeStyle = "rgba(24,21,32,0.09)";
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = "#e2e8f0";
      ctx.beginPath();
      ctx.roundRect(x + 18, 104, 268, 112, 12);
      ctx.fill();

      ctx.fillStyle = p.col;
      ctx.font = "bold 12px sans-serif";
      ctx.fillText(p.badge, x + 22, 242);
      ctx.fillStyle = "#181520";
      ctx.font = "bold 20px sans-serif";
      ctx.fillText(p.name, x + 22, 272);
      ctx.fillStyle = "#2563eb";
      ctx.font = "bold 22px sans-serif";
      ctx.fillText(p.price, x + 22, 302);
    });

    // Secure Checkout Bar
    ctx.fillStyle = "#181520";
    ctx.beginPath();
    ctx.roundRect(28, 340, 624, 74, 16);
    ctx.fill();
    ctx.fillStyle = "#34d399";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("✓ PCI-DSS Encrypted Checkout  •  Apple Pay / Stripe / UPI", 54, 383);
  }
  return enhanceCanvasTexture(new THREE.CanvasTexture(canvas));
}

export function Ecommerce3DCanvas({ className = "" }: { className?: string }) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;
    const studio = createStudioScene(container, [0, 0.2, 5.9], 0xf97316);

    // 1. Storefront Display
    const storeTex = createStorefrontTexture();
    const storeBoard = new THREE.Mesh(
      new THREE.BoxGeometry(3.45, 2.24, 0.1),
      new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.18, clearcoat: 0.9 })
    );
    const storeFace = new THREE.Mesh(
      new THREE.PlaneGeometry(3.32, 2.12),
      new THREE.MeshBasicMaterial({ map: storeTex })
    );
    storeFace.position.z = 0.055;
    const storeGroup = new THREE.Group();
    storeGroup.add(storeBoard, storeFace);
    storeGroup.position.set(-0.22, 0.08, 0);
    studio.rootGroup.add(storeGroup);

    // 2. Sculpted 3D Shopping Bag
    const bagGroup = new THREE.Group();
    const bagBody = new THREE.Mesh(
      new THREE.BoxGeometry(0.76, 0.88, 0.36),
      new THREE.MeshPhysicalMaterial({ color: 0xf97316, roughness: 0.25, metalness: 0.15, clearcoat: 0.8 })
    );
    const bagHandle = new THREE.Mesh(
      new THREE.TorusGeometry(0.22, 0.035, 12, 32, Math.PI),
      new THREE.MeshStandardMaterial({ color: 0x181520, metalness: 0.6, roughness: 0.3 })
    );
    bagHandle.position.y = 0.44;
    bagGroup.add(bagBody, bagHandle);
    bagGroup.position.set(1.82, -0.35, 0.6);
    bagGroup.rotation.y = -0.35;
    studio.rootGroup.add(bagGroup);

    // 3. Payment Coin / Badge
    const payBadge = new THREE.Mesh(
      new THREE.CylinderGeometry(0.36, 0.36, 0.08, 32),
      new THREE.MeshPhysicalMaterial({ color: 0x10b981, metalness: 0.45, roughness: 0.2, clearcoat: 0.9 })
    );
    payBadge.rotation.x = Math.PI / 2;
    payBadge.position.set(1.75, 0.72, 0.52);
    studio.rootGroup.add(payBadge);

    const cleanup = studio.start((t) => {
      studio.rootGroup.rotation.y = Math.sin(t * 0.45) * 0.14;
      storeGroup.position.y = 0.08 + Math.sin(t * 1.1) * 0.05;
      bagGroup.position.y = -0.35 + Math.cos(t * 1.3) * 0.08;
      payBadge.rotation.z = t * 0.8;
    });

    return () => {
      cleanup();
      storeTex.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full touch-none cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D E-commerce Storefront and Cart"
    />
  );
}
