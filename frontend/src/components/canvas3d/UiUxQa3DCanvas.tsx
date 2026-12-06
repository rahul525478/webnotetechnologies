"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

interface UiUxQa3DCanvasProps {
  className?: string;
}

function createUiCardTexture(
  badge: string,
  title: string,
  subline: string,
  accentHex: string,
  isQa = false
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

    ctx.fillStyle = isQa ? "rgba(5, 150, 105, 0.12)" : "rgba(37, 99, 235, 0.1)";
    ctx.beginPath();
    ctx.roundRect(32, 32, 230, 40, 20);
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

    if (isQa) {
      // QA test pass pills
      ["E2E ✓", "A11Y ✓", "PERF ✓"].forEach((label, i) => {
        ctx.fillStyle = "#059669";
        ctx.beginPath();
        ctx.roundRect(32 + i * 150, 220, 132, 48, 14);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 20px sans-serif";
        ctx.fillText(label, 62 + i * 150, 251);
      });
    } else {
      // Wireframe swatches
      ["#2563eb", "#4f46e5", "#181520", "#93c5fd"].forEach((col, i) => {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.roundRect(32 + i * 112, 220, 92, 48, 12);
        ctx.fill();
      });
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function UiUxQa3DCanvas({ className = "" }: UiUxQa3DCanvasProps) {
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
    camera.position.set(0, 0.15, 5.5);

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

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.65);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x2563eb, 2.4, 18);
    blueLight.position.set(-4, 2, 4);
    scene.add(blueLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Floating 3D Design System & Wireframe Cards (clickable to explode)
    const uiTex = createUiCardTexture(
      "UI/UX DESIGN SYSTEM",
      "Figma Prototypes",
      "Tokens, Motion & Accessibility",
      "#2563eb",
      false
    );
    const uiMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 1.4, 0.05),
      new THREE.MeshPhysicalMaterial({ map: uiTex, roughness: 0.18, clearcoat: 0.7 })
    );
    uiMesh.position.set(-0.65, 0.52, 0.35);
    uiMesh.rotation.set(-0.06, 0.28, 0.03);
    rootGroup.add(uiMesh);

    const qaTex = createUiCardTexture(
      "QA & BUG TRACKING",
      "Automated E2E Suite",
      "Zero-Regression Release Gate",
      "#059669",
      true
    );
    const qaMesh = new THREE.Mesh(
      new THREE.BoxGeometry(2.25, 1.4, 0.05),
      new THREE.MeshPhysicalMaterial({ map: qaTex, roughness: 0.18, clearcoat: 0.7 })
    );
    qaMesh.position.set(0.75, -0.52, 0.55);
    qaMesh.rotation.set(0.06, -0.26, -0.03);
    rootGroup.add(qaMesh);

    // 2. Floating 3D Geometric Design Primitives
    const cube = new THREE.Mesh(
      new THREE.BoxGeometry(0.45, 0.45, 0.45),
      new THREE.MeshPhysicalMaterial({
        color: 0x4f46e5,
        roughness: 0.2,
        clearcoat: 0.9,
        transparent: true,
        opacity: 0.9,
      })
    );
    cube.position.set(-1.55, -0.75, 0.15);
    rootGroup.add(cube);

    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.28, 24, 24),
      new THREE.MeshPhysicalMaterial({
        color: 0x059669,
        roughness: 0.15,
        clearcoat: 0.95,
      })
    );
    sphere.position.set(1.55, 0.72, 0.1);
    rootGroup.add(sphere);

    let targetX = 0;
    let targetY = 0;
    let isExploded = false;
    let explodeFactor = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.8;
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
      explodeFactor += ((isExploded ? 1 : 0) - explodeFactor) * 0.08;

      if (!prefersReducedMotion) {
        uiMesh.position.y = 0.52 + explodeFactor * 0.25 + Math.sin(t * 1.2) * 0.08;
        qaMesh.position.y = -0.52 - explodeFactor * 0.25 + Math.cos(t * 1.1) * 0.08;
        cube.rotation.x = t * 0.6;
        cube.rotation.y = t * 0.8;
        cube.position.y = -0.75 + Math.sin(t * 1.4) * 0.1;
        sphere.position.y = 0.72 + Math.cos(t * 1.3) * 0.1;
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
      uiTex.dispose();
      qaTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
