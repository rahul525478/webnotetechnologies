"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

interface SeoServices3DCanvasProps {
  className?: string;
}

function createSeoCardTexture(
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
    ctx.roundRect(32, 32, 220, 40, 20);
    ctx.fill();
    ctx.fillStyle = accentHex;
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(badge, 52, 59);

    ctx.fillStyle = "#181520";
    ctx.font = "bold 38px sans-serif";
    ctx.fillText(title, 32, 138);

    ctx.fillStyle = "#5d606e";
    ctx.font = "22px sans-serif";
    ctx.fillText(subline, 32, 182);

    // Search result ranking bars
    [1, 2, 3].forEach((rank, idx) => {
      const y = 212 + idx * 32;
      ctx.fillStyle = idx === 0 ? accentHex : "rgba(24, 21, 32, 0.12)";
      ctx.beginPath();
      ctx.roundRect(32, y, 448 - idx * 75, 18, 9);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function SeoServices3DCanvas({ className = "" }: SeoServices3DCanvasProps) {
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
    camera.position.set(0, 0.1, 6.6);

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

    // 1. 3D Search Lens / Authority Ring
    const lensGroup = new THREE.Group();
    const ringGeo = new THREE.TorusGeometry(1.15, 0.085, 20, 64);
    const ringMat = new THREE.MeshPhysicalMaterial({
      color: 0x2563eb,
      metalness: 0.6,
      roughness: 0.2,
      clearcoat: 0.9,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    lensGroup.add(ringMesh);

    const glassGeo = new THREE.CircleGeometry(1.08, 48);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xdbeafe,
      transparent: true,
      opacity: 0.38,
      roughness: 0.08,
      clearcoat: 1,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    lensGroup.add(glassMesh);

    const handleGeo = new THREE.CylinderGeometry(0.085, 0.1, 1.15, 16);
    const handleMesh = new THREE.Mesh(handleGeo, ringMat);
    handleMesh.position.set(1.18, -1.18, 0);
    handleMesh.rotation.z = Math.PI / 4;
    lensGroup.add(handleMesh);

    lensGroup.position.set(-0.85, 0.15, 0.35);
    lensGroup.rotation.set(-0.08, 0.28, 0);
    rootGroup.add(lensGroup);

    // 2. Floating SEO, AEO & GEO Cards
    const card1Tex = createSeoCardTexture(
      "SEO • ORGANIC RANK",
      "#1 Search Rank",
      "Technical & Semantic SEO",
      "#2563eb"
    );
    const card1Mesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.05, 1.26, 0.04),
      new THREE.MeshPhysicalMaterial({ map: card1Tex, roughness: 0.2, clearcoat: 0.6 })
    );
    card1Mesh.position.set(1.05, 0.86, 0.45);
    card1Mesh.rotation.set(-0.06, -0.28, -0.03);
    rootGroup.add(card1Mesh);

    const card2Tex = createSeoCardTexture(
      "AEO • ANSWER ENGINE",
      "Zero-Click Answers",
      "Featured Snippets & Voice AI",
      "#4f46e5"
    );
    const card2Mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.98, 1.22, 0.04),
      new THREE.MeshPhysicalMaterial({ map: card2Tex, roughness: 0.2, clearcoat: 0.6 })
    );
    card2Mesh.position.set(1.22, -0.18, 0.72);
    card2Mesh.rotation.set(0.02, -0.32, 0.02);
    rootGroup.add(card2Mesh);

    const card3Tex = createSeoCardTexture(
      "GEO • GENERATIVE AI",
      "AI Citation Authority",
      "ChatGPT, Gemini & Perplexity",
      "#059669"
    );
    const card3Mesh = new THREE.Mesh(
      new THREE.BoxGeometry(1.98, 1.22, 0.04),
      new THREE.MeshPhysicalMaterial({ map: card3Tex, roughness: 0.2, clearcoat: 0.6 })
    );
    card3Mesh.position.set(0.72, -1.16, -0.22);
    card3Mesh.rotation.set(0.08, -0.2, 0.04);
    rootGroup.add(card3Mesh);

    // 3. Orbiting Crawl & Index Nodes
    const nodeCount = isMobile ? 10 : 18;
    const nodeGeo = new THREE.SphereGeometry(0.048, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0x059669,
      transparent: true,
      opacity: 0.8,
    });
    const nodes: { mesh: THREE.Mesh; offset: number }[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const m = new THREE.Mesh(nodeGeo, nodeMat);
      rootGroup.add(m);
      nodes.push({ mesh: m, offset: (i / nodeCount) * Math.PI * 2 });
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
        lensGroup.position.y = 0.15 + Math.sin(t * 1.15) * 0.09;
        card1Mesh.position.y = 0.86 + Math.cos(t * 1.2) * 0.07;
        card2Mesh.position.y = -0.18 + Math.sin(t * 1.05 + 0.7) * 0.07;
        card3Mesh.position.y = -1.16 + Math.cos(t * 1.1 + 1.2) * 0.07;

        nodes.forEach(({ mesh, offset }) => {
          const angle = t * 0.65 + offset;
          mesh.position.set(
            Math.cos(angle) * 2.15,
            Math.sin(angle * 1.5) * 0.65,
            Math.sin(angle) * 0.85 - 0.2
          );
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
      card3Tex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
