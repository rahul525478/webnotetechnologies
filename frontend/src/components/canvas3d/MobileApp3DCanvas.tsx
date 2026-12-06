"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

interface MobileApp3DCanvasProps {
  className?: string;
}

function createPhoneScreenTexture(
  accentHex: string,
  badgeText: string,
  isAndroid = false
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 1024);
    grad.addColorStop(0, "#eef3fc");
    grad.addColorStop(0.5, "#f8faff");
    grad.addColorStop(1, "#e2eaf9");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 1024);

    const rad = ctx.createRadialGradient(380, 180, 20, 380, 180, 260);
    rad.addColorStop(0, "rgba(37, 99, 235, 0.22)");
    rad.addColorStop(1, "rgba(37, 99, 235, 0)");
    ctx.fillStyle = rad;
    ctx.fillRect(0, 0, 512, 1024);

    // Top notch: Dynamic Island for iPhone, punch-hole for Android
    ctx.fillStyle = "#181520";
    ctx.beginPath();
    if (isAndroid) {
      ctx.arc(256, 52, 14, 0, Math.PI * 2);
    } else {
      ctx.roundRect(176, 34, 160, 40, 20);
    }
    ctx.fill();

    // Platform badge pill
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.beginPath();
    ctx.roundRect(40, 114, 188, 38, 19);
    ctx.fill();
    ctx.fillStyle = accentHex;
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(badgeText, 60, 140);

    // Live Functional App Metric Card
    ctx.fillStyle = "rgba(255, 255, 255, 0.9)";
    ctx.beginPath();
    ctx.roundRect(40, 176, 432, 214, 28);
    ctx.fill();
    ctx.strokeStyle = "rgba(24, 21, 32, 0.08)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = "#181520";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText(isAndroid ? "Kotlin & Flutter" : "60 FPS Native", 72, 244);
    ctx.fillStyle = "#5d606e";
    ctx.font = "22px sans-serif";
    ctx.fillText(isAndroid ? "Android Material UI" : "iOS Swift Architecture", 72, 284);

    // Live bar chart
    const barHeights = [44, 68, 52, 92, 74, 104, 86];
    barHeights.forEach((h, idx) => {
      ctx.fillStyle = idx === 5 ? accentHex : "rgba(37, 99, 235, 0.22)";
      ctx.beginPath();
      ctx.roundRect(72 + idx * 52, 366 - h, 32, h, 8);
      ctx.fill();
    });

    // Functional feature cards
    const rows = [
      { title: isAndroid ? "Material 3 Tokens" : "SwiftUI Motion", sub: "Synced from Figma" },
      { title: "Offline Data Sync", sub: "Real-time edge cache" },
      { title: "Biometric Auth", sub: "End-to-end encrypted" },
    ];
    rows.forEach((row, i) => {
      const y = 420 + i * 140;
      ctx.fillStyle = "rgba(255, 255, 255, 0.88)";
      ctx.beginPath();
      ctx.roundRect(40, y, 432, 112, 24);
      ctx.fill();

      ctx.fillStyle = i === 0 ? accentHex : i === 1 ? "#059669" : "#4f46e5";
      ctx.beginPath();
      ctx.roundRect(68, y + 30, 52, 52, 16);
      ctx.fill();

      ctx.fillStyle = "#181520";
      ctx.font = "bold 24px sans-serif";
      ctx.fillText(row.title, 142, y + 54);
      ctx.fillStyle = "#5d606e";
      ctx.font = "19px sans-serif";
      ctx.fillText(row.sub, 142, y + 84);
    });

    // Bottom navigation indicator
    ctx.fillStyle = "rgba(24, 21, 32, 0.28)";
    ctx.beginPath();
    ctx.roundRect(176, 982, 160, 10, 5);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createFigmaBlueprintTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 640;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "rgba(255, 255, 255, 0.92)";
    ctx.fillRect(0, 0, 512, 640);

    // Subtle blueprint grid
    ctx.strokeStyle = "rgba(37, 99, 235, 0.08)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 640);
      ctx.stroke();
    }
    for (let y = 0; y <= 640; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    // Figma header bar
    ctx.fillStyle = "#181520";
    ctx.beginPath();
    ctx.roundRect(28, 28, 180, 38, 19);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("FIGMA -> CODE", 52, 53);

    // Wireframe selection box with corner handles
    ctx.strokeStyle = "#2563eb";
    ctx.lineWidth = 3;
    ctx.strokeRect(48, 104, 416, 210);
    const handles = [
      [48, 104],
      [464, 104],
      [48, 314],
      [464, 314],
    ];
    ctx.fillStyle = "#ffffff";
    handles.forEach(([hx, hy]) => {
      ctx.fillRect(hx - 6, hy - 6, 12, 12);
      ctx.strokeRect(hx - 6, hy - 6, 12, 12);
    });

    // Wireframe skeleton blocks inside Figma frame
    ctx.fillStyle = "rgba(37, 99, 235, 0.14)";
    ctx.beginPath();
    ctx.roundRect(72, 132, 140, 26, 8);
    ctx.fill();
    ctx.fillStyle = "rgba(24, 21, 32, 0.12)";
    ctx.beginPath();
    ctx.roundRect(72, 176, 360, 22, 6);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(72, 214, 280, 22, 6);
    ctx.fill();

    // Design token swatches
    const swatches = ["#2563eb", "#4f46e5", "#059669", "#181520"];
    swatches.forEach((col, i) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.roundRect(72 + i * 92, 256, 68, 34, 10);
      ctx.fill();
    });

    // Component wireframe cards
    [352, 482].forEach((y) => {
      ctx.strokeStyle = "rgba(37, 99, 235, 0.35)";
      ctx.setLineDash([8, 6]);
      ctx.strokeRect(48, y, 416, 102);
      ctx.setLineDash([]);

      ctx.fillStyle = "rgba(37, 99, 235, 0.15)";
      ctx.beginPath();
      ctx.roundRect(72, y + 24, 54, 54, 14);
      ctx.fill();

      ctx.fillStyle = "rgba(24, 21, 32, 0.14)";
      ctx.beginPath();
      ctx.roundRect(148, y + 28, 220, 18, 6);
      ctx.fill();
      ctx.beginPath();
      ctx.roundRect(148, y + 58, 160, 14, 5);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function buildPhoneMesh(
  accentHex: string,
  badgeText: string,
  frameColor: number,
  isAndroid = false
) {
  const phoneGroup = new THREE.Group();

  const bodyGeo = new THREE.BoxGeometry(1.66, 3.36, 0.15);
  const bodyMat = new THREE.MeshPhysicalMaterial({
    color: frameColor,
    metalness: 0.72,
    roughness: 0.22,
    clearcoat: 0.8,
  });
  const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
  phoneGroup.add(bodyMesh);

  const bezelGeo = new THREE.BoxGeometry(1.56, 3.26, 0.16);
  const bezelMat = new THREE.MeshStandardMaterial({
    color: 0x181520,
    roughness: 0.35,
    metalness: 0.2,
  });
  const bezelMesh = new THREE.Mesh(bezelGeo, bezelMat);
  phoneGroup.add(bezelMesh);

  const screenTex = createPhoneScreenTexture(accentHex, badgeText, isAndroid);
  const screenGeo = new THREE.PlaneGeometry(1.46, 3.14);
  const screenMat = new THREE.MeshPhysicalMaterial({
    map: screenTex,
    roughness: 0.12,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
  const screenMesh = new THREE.Mesh(screenGeo, screenMat);
  screenMesh.position.z = 0.084;
  phoneGroup.add(screenMesh);

  const btnGeo = new THREE.BoxGeometry(0.04, 0.36, 0.05);
  const powerBtn = new THREE.Mesh(btnGeo, bodyMat);
  powerBtn.position.set(0.84, 0.45, 0);
  phoneGroup.add(powerBtn);

  const volUp = new THREE.Mesh(btnGeo, bodyMat);
  volUp.position.set(-0.84, 0.55, 0);
  phoneGroup.add(volUp);

  return { phoneGroup, screenTex };
}

export function MobileApp3DCanvas({ className = "" }: MobileApp3DCanvasProps) {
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
    camera.position.set(0, 0, 6.8);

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

    // 1. Floating Figma Design Blueprint Frame (left/back)
    const figmaTex = createFigmaBlueprintTexture();
    const figmaGeo = new THREE.BoxGeometry(1.85, 2.32, 0.04);
    const figmaMat = new THREE.MeshPhysicalMaterial({
      map: figmaTex,
      roughness: 0.2,
      transparent: true,
      opacity: 0.94,
    });
    const figmaMesh = new THREE.Mesh(figmaGeo, figmaMat);
    figmaMesh.position.set(-1.55, 0.18, -0.7);
    figmaMesh.rotation.set(-0.06, 0.36, 0.04);
    rootGroup.add(figmaMesh);

    // 2. Primary iPhone (iOS) in center-front
    const iphone = buildPhoneMesh("#2563eb", "iPhone • iOS", 0xdbe3f3, false);
    iphone.phoneGroup.position.set(0.05, 0.06, 0.45);
    iphone.phoneGroup.rotation.set(-0.06, 0.16, -0.04);
    rootGroup.add(iphone.phoneGroup);

    // 3. Secondary Android Phone on right
    const android = buildPhoneMesh("#059669", "Android App", 0xc7d2fe, true);
    android.phoneGroup.scale.setScalar(0.88);
    android.phoneGroup.position.set(1.48, -0.14, -0.35);
    android.phoneGroup.rotation.set(0.05, -0.32, 0.06);
    rootGroup.add(android.phoneGroup);

    // 4. Animated design-to-code data stream particles flowing from Figma -> iOS -> Android
    const streamCount = isMobile ? 12 : 20;
    const particleGeo = new THREE.SphereGeometry(0.042, 12, 12);
    const particleMat = new THREE.MeshBasicMaterial({
      color: 0x2563eb,
      transparent: true,
      opacity: 0.78,
    });
    const streamParticles: { mesh: THREE.Mesh; offset: number }[] = [];
    for (let i = 0; i < streamCount; i++) {
      const p = new THREE.Mesh(particleGeo, particleMat);
      rootGroup.add(p);
      streamParticles.push({ mesh: p, offset: i / streamCount });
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
        figmaMesh.position.y = 0.18 + Math.sin(t * 1.1) * 0.08;
        iphone.phoneGroup.position.y = 0.06 + Math.sin(t * 1.4 + 0.8) * 0.09;
        android.phoneGroup.position.y = -0.14 + Math.cos(t * 1.25) * 0.08;

        // Flow particles from Figma (-1.55) -> iPhone (0.05) -> Android (1.48)
        streamParticles.forEach(({ mesh, offset }) => {
          const progress = (t * 0.28 + offset) % 1;
          const x = -1.55 + progress * 3.05;
          const y = Math.sin(progress * Math.PI) * 0.62 - 0.05;
          const z = Math.sin(progress * Math.PI * 2) * 0.45 + 0.1;
          mesh.position.set(x, y, z);
          const s = 0.65 + Math.sin(progress * Math.PI) * 0.65;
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
      figmaTex.dispose();
      iphone.screenTex.dispose();
      android.screenTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
