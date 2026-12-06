"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

interface CreativeMedia3DCanvasProps {
  className?: string;
}

function createStudioScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 640;
  canvas.height = 380;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    // Light, vibrant studio canvas
    const grad = ctx.createLinearGradient(0, 0, 640, 380);
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.55, "#eef4ff");
    grad.addColorStop(1, "#fff4eb");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 640, 380);

    // Subtle border
    ctx.strokeStyle = "rgba(24, 21, 32, 0.12)";
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, 636, 376);

    // Top studio badge
    ctx.fillStyle = "rgba(37, 99, 235, 0.12)";
    ctx.beginPath();
    ctx.roundRect(28, 26, 220, 36, 18);
    ctx.fill();
    ctx.fillStyle = "#2563eb";
    ctx.font = "bold 18px sans-serif";
    ctx.fillText("4K MOTION & VFX", 48, 50);

    // Title
    ctx.fillStyle = "#181520";
    ctx.font = "bold 36px sans-serif";
    ctx.fillText("Studio Timeline", 28, 108);

    // Vibrant multi-track timeline bars
    const tracks = [
      { y: 142, w: 420, x: 28, color: "#2563eb", label: "3D Render" },
      { y: 192, w: 360, x: 96, color: "#4f46e5", label: "Color Grade" },
      { y: 242, w: 460, x: 54, color: "#f97316", label: "Motion FX" },
      { y: 292, w: 340, x: 130, color: "#059669", label: "Audio Mix" },
    ];

    tracks.forEach((tr) => {
      // Track lane
      ctx.fillStyle = "rgba(24, 21, 32, 0.05)";
      ctx.beginPath();
      ctx.roundRect(28, tr.y, 584, 34, 10);
      ctx.fill();

      // Active clip bar
      ctx.fillStyle = tr.color;
      ctx.beginPath();
      ctx.roundRect(tr.x, tr.y + 4, tr.w, 26, 8);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 15px sans-serif";
      ctx.fillText(tr.label, tr.x + 14, tr.y + 22);
    });

    // Playhead line
    ctx.strokeStyle = "#181520";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(318, 126);
    ctx.lineTo(318, 344);
    ctx.stroke();

    ctx.fillStyle = "#181520";
    ctx.beginPath();
    ctx.arc(318, 124, 8, 0, Math.PI * 2);
    ctx.fill();
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function CreativeMedia3DCanvas({ className = "" }: CreativeMedia3DCanvasProps) {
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
    camera.position.set(0, 0.12, 5.2);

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

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.7);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const warmLight = new THREE.PointLight(0xf97316, 1.8, 16);
    warmLight.position.set(4, -2, 4);
    scene.add(warmLight);

    const blueLight = new THREE.PointLight(0x2563eb, 2.4, 18);
    blueLight.position.set(-4, 2, 4);
    scene.add(blueLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Main Large Studio Timeline Viewport
    const screenTex = createStudioScreenTexture();
    const frameGroup = new THREE.Group();

    const bezel = new THREE.Mesh(
      new THREE.BoxGeometry(3.3, 2.02, 0.1),
      new THREE.MeshPhysicalMaterial({
        color: 0xdbe3f3,
        metalness: 0.6,
        roughness: 0.2,
        clearcoat: 0.85,
      })
    );
    frameGroup.add(bezel);

    const screenMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(3.12, 1.85),
      new THREE.MeshPhysicalMaterial({
        map: screenTex,
        roughness: 0.14,
        clearcoat: 0.9,
      })
    );
    screenMesh.position.z = 0.056;
    frameGroup.add(screenMesh);

    frameGroup.position.set(0.15, 0.05, 0.15);
    frameGroup.rotation.set(-0.05, -0.18, 0.02);
    rootGroup.add(frameGroup);

    // 2. Floating 3D Play Prism (left-front)
    const playGeo = new THREE.ConeGeometry(0.42, 0.72, 3);
    const playMat = new THREE.MeshPhysicalMaterial({
      color: 0xf97316,
      roughness: 0.18,
      metalness: 0.25,
      clearcoat: 1,
    });
    const playMesh = new THREE.Mesh(playGeo, playMat);
    playMesh.rotation.z = -Math.PI / 2;
    playMesh.position.set(-1.55, 0.65, 0.65);
    rootGroup.add(playMesh);

    // 3. Vibrant Keyframe Bars orbiting around studio
    const barColors = [0x2563eb, 0x4f46e5, 0xf97316, 0x059669];
    const keyframeBars: { mesh: THREE.Mesh; baseX: number; idx: number }[] = [];
    barColors.forEach((col, i) => {
      const bar = new THREE.Mesh(
        new THREE.BoxGeometry(0.55, 0.18, 0.18),
        new THREE.MeshPhysicalMaterial({
          color: col,
          roughness: 0.2,
          clearcoat: 0.9,
        })
      );
      const baseX = -1.25 + i * 0.85;
      bar.position.set(baseX, -1.22, 0.52);
      rootGroup.add(bar);
      keyframeBars.push({ mesh: bar, baseX, idx: i });
    });

    let targetX = 0;
    let targetY = 0;
    let isBoosted = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.85;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.45;
    };

    const handlePointerDown = () => {
      isBoosted = !isBoosted;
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
      const speedMult = isBoosted ? 2.2 : 1;

      if (!prefersReducedMotion) {
        frameGroup.position.y = 0.05 + Math.sin(t * 1.1) * 0.08;
        playMesh.position.y = 0.65 + Math.cos(t * 1.4 * speedMult) * 0.1;
        playMesh.rotation.x = t * 0.7 * speedMult;

        keyframeBars.forEach(({ mesh, idx }) => {
          mesh.position.y = -1.22 + Math.sin(t * 1.6 * speedMult + idx * 0.8) * 0.1;
          mesh.rotation.y = Math.sin(t * 0.9 + idx) * 0.35;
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
      screenTex.dispose();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
