"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

interface DigitalMarketing3DCanvasProps {
  className?: string;
}

function createMarketingCardTexture(
  badge: string,
  headline: string,
  subline: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 320);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
    grad.addColorStop(1, "rgba(235, 242, 254, 0.94)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = "rgba(24, 21, 32, 0.1)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 316);

    // Top pill badge
    ctx.fillStyle = "rgba(37, 99, 235, 0.1)";
    ctx.beginPath();
    ctx.roundRect(32, 32, 210, 40, 20);
    ctx.fill();
    ctx.fillStyle = accentHex;
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(badge, 52, 59);

    // Headline
    ctx.fillStyle = "#181520";
    ctx.font = "bold 40px sans-serif";
    ctx.fillText(headline, 32, 138);

    // Subline
    ctx.fillStyle = "#5d606e";
    ctx.font = "22px sans-serif";
    ctx.fillText(subline, 32, 182);

    // Sparkline bars
    const bars = [32, 46, 40, 62, 56, 78, 94];
    bars.forEach((h, i) => {
      ctx.fillStyle = i === bars.length - 1 ? accentHex : "rgba(37, 99, 235, 0.24)";
      ctx.beginPath();
      ctx.roundRect(32 + i * 64, 286 - h, 42, h, 8);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function DigitalMarketing3DCanvas({ className = "" }: DigitalMarketing3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isVisible = true;
    let animId: number;
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 6.6);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x2563eb, 2.4, 18);
    blueLight.position.set(-4, 2, 4);
    scene.add(blueLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Ascending 3D Growth Bars in center-back
    const barHeights = [0.75, 1.15, 1.55, 2.05, 2.55];
    const barColors = [0x93c5fd, 0x60a5fa, 0x3b82f6, 0x2563eb, 0x059669];
    const barsGroup = new THREE.Group();
    const barMeshes: { mesh: THREE.Mesh; baseH: number; idx: number }[] = [];

    barHeights.forEach((h, i) => {
      const geo = new THREE.BoxGeometry(0.42, h, 0.42);
      const mat = new THREE.MeshPhysicalMaterial({
        color: barColors[i],
        roughness: 0.22,
        metalness: 0.15,
        clearcoat: 0.85,
        transparent: true,
        opacity: 0.92,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set((i - 2) * 0.68, h / 2 - 1.05, -0.25);
      barsGroup.add(mesh);
      barMeshes.push({ mesh, baseH: h, idx: i });
    });
    rootGroup.add(barsGroup);

    // 2. Floating Ad & Attribution Cards
    const card1Tex = createMarketingCardTexture(
      "GOOGLE & META ADS",
      "Full-Funnel ROI",
      "Programmatic US & Global Scaling",
      "#2563eb"
    );
    const card1Mesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 1.28, 0.04),
      new THREE.MeshPhysicalMaterial({ map: card1Tex, roughness: 0.2, clearcoat: 0.6 })
    );
    card1Mesh.position.set(-1.15, 0.72, 0.55);
    card1Mesh.rotation.set(-0.08, 0.28, 0.04);
    rootGroup.add(card1Mesh);

    const card2Tex = createMarketingCardTexture(
      "ATTRIBUTION & CRO",
      "Multi-Touch Lift",
      "Algorithmic Bidding & Landing Pages",
      "#059669"
    );
    const card2Mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.95, 1.22, 0.04),
      new THREE.MeshPhysicalMaterial({ map: card2Tex, roughness: 0.2, clearcoat: 0.6 })
    );
    card2Mesh.position.set(1.22, -0.45, 0.75);
    card2Mesh.rotation.set(0.06, -0.3, -0.04);
    rootGroup.add(card2Mesh);

    // 3. Ascending conversion particles along growth trajectory
    const particleCount = isMobile ? 12 : 20;
    const particleGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0x059669,
      transparent: true,
      opacity: 0.82,
    });
    const particles: { mesh: THREE.Mesh; offset: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      const p = new THREE.Mesh(particleGeo, particleMat);
      rootGroup.add(p);
      particles.push({ mesh: p, offset: i / particleCount });
    }

    let targetX = 0;
    let targetY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) return;
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.65;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.35;
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    const animate = () => {
      animId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      if (!prefersReducedMotion) {
        card1Mesh.position.y = 0.72 + Math.sin(t * 1.2) * 0.08;
        card2Mesh.position.y = -0.45 + Math.cos(t * 1.1) * 0.08;

        barMeshes.forEach(({ mesh, baseH, idx }) => {
          const pulse = 1 + Math.sin(t * 1.6 + idx * 0.55) * 0.05;
          mesh.scale.y = pulse;
          mesh.position.y = (baseH * pulse) / 2 - 1.05;
        });

        particles.forEach(({ mesh, offset }) => {
          const progress = (t * 0.28 + offset) % 1;
          const x = -1.55 + progress * 3.1;
          const y = -0.95 + Math.pow(progress, 1.35) * 2.45;
          const z = Math.sin(progress * Math.PI) * 0.6 - 0.1;
          mesh.position.set(x, y, z);
          const s = 0.6 + Math.sin(progress * Math.PI) * 0.65;
          mesh.scale.setScalar(s);
        });
      }

      rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener("mousemove", handleMouseMove);
      observer.disconnect();
      resizeObserver.disconnect();
      card1Tex.dispose();
      card2Tex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
