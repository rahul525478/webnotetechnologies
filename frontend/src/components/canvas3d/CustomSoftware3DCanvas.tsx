"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

interface CustomSoftware3DCanvasProps {
  className?: string;
}

function createSaasCardTexture(
  badge: string,
  title: string,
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

    ctx.fillStyle = "rgba(37, 99, 235, 0.1)";
    ctx.beginPath();
    ctx.roundRect(32, 32, 240, 40, 20);
    ctx.fill();
    ctx.fillStyle = accentHex;
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(badge, 52, 59);

    ctx.fillStyle = "#181520";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText(title, 32, 134);

    ctx.fillStyle = "#5d606e";
    ctx.font = "22px sans-serif";
    ctx.fillText(subline, 32, 178);

    // Modular SaaS tenant blocks
    [0, 1, 2].forEach((i) => {
      ctx.fillStyle = i === 0 ? accentHex : "rgba(37, 99, 235, 0.18)";
      ctx.beginPath();
      ctx.roundRect(32 + i * 150, 216, 134, 62, 14);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function CustomSoftware3DCanvas({ className = "" }: CustomSoftware3DCanvasProps) {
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
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.18, 5.25);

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

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x2563eb, 2.4, 18);
    blueLight.position.set(-4, 2, 4);
    scene.add(blueLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Stacked 3D Multi-Tier Cloud & Microservice Layers (left, larger)
    const stackGroup = new THREE.Group();
    stackGroup.scale.setScalar(1.16);
    stackGroup.position.set(-0.85, 0, 0.15);
    stackGroup.rotation.set(0.28, 0.45, -0.08);

    const layerColors = [0x2563eb, 0x4f46e5, 0x059669];
    const layers: { mesh: THREE.Mesh; baseY: number }[] = [];

    layerColors.forEach((col, i) => {
      const geo = new THREE.BoxGeometry(2.1, 0.22, 1.5);
      const mat = new THREE.MeshPhysicalMaterial({
        color: col,
        roughness: 0.2,
        metalness: 0.2,
        transmission: 0.4,
        transparent: true,
        opacity: 0.85,
        clearcoat: 0.9,
      });
      const mesh = new THREE.Mesh(geo, mat);
      const baseY = (i - 1) * 0.72;
      mesh.position.y = baseY;
      stackGroup.add(mesh);
      layers.push({ mesh, baseY });
    });

    rootGroup.add(stackGroup);

    // 2. Floating SaaS & CRM Architecture Cards (right)
    const card1Tex = createSaasCardTexture(
      "MULTI-TENANT SAAS",
      "Enterprise CRM & Cloud",
      "Zero-Downtime Microservices",
      "#2563eb"
    );
    const card1Mesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 1.28, 0.04),
      new THREE.MeshPhysicalMaterial({ map: card1Tex, roughness: 0.2, clearcoat: 0.6 })
    );
    card1Mesh.position.set(1.15, 0.68, 0.55);
    card1Mesh.rotation.set(-0.06, -0.3, -0.03);
    rootGroup.add(card1Mesh);

    const card2Tex = createSaasCardTexture(
      "API & DATA MESH",
      "99.99% SLA Uptime",
      "Role-Based Access & Telemetry",
      "#059669"
    );
    const card2Mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.98, 1.22, 0.04),
      new THREE.MeshPhysicalMaterial({ map: card2Tex, roughness: 0.2, clearcoat: 0.6 })
    );
    card2Mesh.position.set(1.02, -0.78, -0.18);
    card2Mesh.rotation.set(0.06, -0.24, 0.04);
    rootGroup.add(card2Mesh);

    // 3. Orbiting API & Data Sync Particles
    const particleCount = isMobile ? 10 : 16;
    const pGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const pMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.8,
    });
    const particles: { mesh: THREE.Mesh; offset: number }[] = [];
    for (let i = 0; i < particleCount; i++) {
      const m = new THREE.Mesh(pGeo, pMat);
      rootGroup.add(m);
      particles.push({ mesh: m, offset: i / particleCount });
    }

    let targetX = 0;
    let targetY = 0;
    let isExploded = false;
    let explodeFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.85;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
    };

    const handlePointerDown = () => {
      isExploded = !isExploded;
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
    container.addEventListener("pointerdown", handlePointerDown, { passive: true });
    container.addEventListener("pointerleave", handlePointerLeave, { passive: true });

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
      const targetExplode = isExploded ? 1 : 0;
      explodeFactor += (targetExplode - explodeFactor) * 0.08;

      if (!prefersReducedMotion) {
        layers.forEach(({ mesh, baseY }, i) => {
          const spread = (i - 1) * 0.42 * explodeFactor;
          mesh.position.y = baseY + spread + Math.sin(t * 1.3 + i * 0.7) * 0.06;
        });
        stackGroup.rotation.y = 0.45 + Math.sin(t * 0.55) * 0.1;

        card1Mesh.position.y = 0.68 + Math.sin(t * 1.15) * 0.08;
        card2Mesh.position.y = -0.78 + Math.cos(t * 1.05) * 0.08;

        particles.forEach(({ mesh, offset }) => {
          const progress = (t * 0.28 + offset) % 1;
          const x = -0.95 + progress * 2.15;
          const y = Math.sin(progress * Math.PI) * 0.55 - 0.1;
          const z = Math.cos(progress * Math.PI * 2) * 0.5 + 0.2;
          mesh.position.set(x, y, z);
        });
      }

      rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerdown", handlePointerDown);
      container.removeEventListener("pointerleave", handlePointerLeave);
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
