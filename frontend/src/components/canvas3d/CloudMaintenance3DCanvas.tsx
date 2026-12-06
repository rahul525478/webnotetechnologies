"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

interface CloudMaintenance3DCanvasProps {
  className?: string;
}

function createCloudCardTexture(
  badge: string,
  title: string,
  subline: string,
  accentHex: string
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 300;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 300);
    grad.addColorStop(0, "rgba(255, 255, 255, 0.96)");
    grad.addColorStop(1, "rgba(235, 242, 254, 0.94)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 300);

    ctx.strokeStyle = "rgba(24, 21, 32, 0.1)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 508, 296);

    ctx.fillStyle = "rgba(5, 150, 105, 0.12)";
    ctx.beginPath();
    ctx.roundRect(32, 32, 225, 40, 20);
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

    // Uptime status bars
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = accentHex;
      ctx.beginPath();
      ctx.roundRect(32 + i * 38, 218, 24, 48, 6);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function CloudMaintenance3DCanvas({ className = "" }: CloudMaintenance3DCanvasProps) {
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
    camera.position.set(0, 0.1, 5.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: "low-power",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    container.appendChild(renderer.domElement);

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x2563eb, 2.4, 18);
    blueLight.position.set(-4, 2, 4);
    scene.add(blueLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. 3D Cloud Cluster (left)
    const cloudGroup = new THREE.Group();
    cloudGroup.position.set(-0.9, 0.1, 0.25);

    const cloudMat = new THREE.MeshPhysicalMaterial({
      color: 0xeff6ff,
      roughness: 0.18,
      metalness: 0.15,
      clearcoat: 0.9,
      transparent: true,
      opacity: 0.94,
    });

    const puffs = [
      { pos: [0, 0.2, 0], r: 0.68 },
      { pos: [-0.62, -0.06, 0.08], r: 0.5 },
      { pos: [0.64, -0.05, 0.05], r: 0.52 },
      { pos: [-0.26, -0.22, 0.14], r: 0.44 },
      { pos: [0.28, -0.2, 0.12], r: 0.46 },
    ];
    puffs.forEach(({ pos, r }) => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(r, 24, 24), cloudMat);
      m.position.set(pos[0], pos[1], pos[2]);
      cloudGroup.add(m);
    });

    // Orbital 24/7 Uptime & Security Ring around cloud
    const uptimeRing = new THREE.Mesh(
      new THREE.TorusGeometry(1.32, 0.025, 14, 72),
      new THREE.MeshBasicMaterial({ color: 0x059669, transparent: true, opacity: 0.45 })
    );
    uptimeRing.rotation.set(Math.PI / 2.8, 0.3, 0);
    cloudGroup.add(uptimeRing);

    rootGroup.add(cloudGroup);

    // 2. Floating SLA & 24/7 Maintenance Cards (right)
    const card1Tex = createCloudCardTexture(
      "99.99% UPTIME SLA",
      "24/7 Cloud Hosting",
      "AWS, Cloudflare & Auto-Failover",
      "#059669"
    );
    const card1Mesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 1.2, 0.04),
      new THREE.MeshPhysicalMaterial({ map: card1Tex, roughness: 0.2, clearcoat: 0.6 })
    );
    card1Mesh.position.set(1.15, 0.65, 0.55);
    card1Mesh.rotation.set(-0.06, -0.28, -0.03);
    rootGroup.add(card1Mesh);

    const card2Tex = createCloudCardTexture(
      "ZERO-DOWNTIME OPS",
      "Security & Backups",
      "Automated Patching & Monitoring",
      "#2563eb"
    );
    const card2Mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.98, 1.18, 0.04),
      new THREE.MeshPhysicalMaterial({ map: card2Tex, roughness: 0.2, clearcoat: 0.6 })
    );
    card2Mesh.position.set(1.0, -0.78, -0.15);
    card2Mesh.rotation.set(0.06, -0.22, 0.04);
    rootGroup.add(card2Mesh);

    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.75;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
    };

    container.addEventListener("pointermove", handlePointerMove, { passive: true });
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
      if (!prefersReducedMotion) {
        cloudGroup.position.y = 0.1 + Math.sin(t * 1.2) * 0.1;
        uptimeRing.rotation.z = t * 0.25;
        card1Mesh.position.y = 0.65 + Math.sin(t * 1.15) * 0.08;
        card2Mesh.position.y = -0.78 + Math.cos(t * 1.05) * 0.08;
      }

      rootGroup.rotation.y += (targetX - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetY - rootGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener("pointermove", handlePointerMove);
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
