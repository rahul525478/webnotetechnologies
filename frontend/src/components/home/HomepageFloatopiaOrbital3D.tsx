"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { getOptimalPixelRatio } from "@/components/canvas3d/textureQuality";

interface HomepageFloatopiaOrbital3DProps {
  mode?: "floatopia" | "orbital";
  className?: string;
}

/**
 * Element 3 (Floatopia — Floating 3D Objects) & Element 11 (Orbital Drift — Floating Orbital Objects).
 * Renders sculpted Three.js spheres, cubes, torus rings, and elliptical orbital satellites
 * with studio lighting, depth, and reduced-motion / mobile optimization.
 */
export function HomepageFloatopiaOrbital3D({
  mode = "floatopia",
  className = "",
}: HomepageFloatopiaOrbital3DProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isMobile = window.innerWidth < 768;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 400;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, mode === "orbital" ? 6.2 : 6.8);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(width, height);
    renderer.setPixelRatio(getOptimalPixelRatio());
    container.appendChild(renderer.domElement);

    const ambient = new THREE.AmbientLight(0xffffff, 1.5);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.7);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const blueLight = new THREE.PointLight(0x2563eb, 2.3, 18);
    blueLight.position.set(-4, 2.5, 4);
    scene.add(blueLight);

    const violetLight = new THREE.PointLight(0x7c3aed, 1.8, 16);
    violetLight.position.set(4, -2, 3);
    scene.add(violetLight);

    const root = new THREE.Group();
    scene.add(root);

    type FloatItem = {
      mesh: THREE.Object3D;
      basePos: [number, number, number];
      speed: number;
      amp: number;
      phase: number;
    };
    const floatItems: FloatItem[] = [];

    type OrbitItem = {
      mesh: THREE.Object3D;
      rx: number;
      rz: number;
      tilt: number;
      speed: number;
      phase: number;
    };
    const orbitItems: OrbitItem[] = [];

    if (mode === "floatopia") {
      // Floatopia: Floating 3D spheres, cubes, rings & abstract prisms with depth
      const specs: {
        geo: THREE.BufferGeometry;
        col: number;
        pos: [number, number, number];
        speed: number;
      }[] = [
        {
          geo: new THREE.IcosahedronGeometry(0.62, 0),
          col: 0x3b82f6,
          pos: isMobile ? [1.3, 1.35, -0.8] : [2.85, 0.95, -0.2],
          speed: 0.9,
        },
        {
          geo: new THREE.SphereGeometry(0.48, 32, 32),
          col: 0x06b6d4,
          pos: isMobile ? [-1.35, -1.2, -0.8] : [-2.95, -0.75, -0.3],
          speed: 1.1,
        },
        {
          geo: new THREE.BoxGeometry(0.68, 0.68, 0.68),
          col: 0x6366f1,
          pos: isMobile ? [-1.15, 1.45, -1.2] : [-2.6, 1.15, -0.9],
          speed: 0.85,
        },
        {
          geo: new THREE.TorusGeometry(0.54, 0.14, 18, 48),
          col: 0x10b981,
          pos: isMobile ? [1.25, -1.35, -1.1] : [2.65, -1.1, -0.8],
          speed: 1.05,
        },
      ];

      specs.forEach((sp, i) => {
        const mat = new THREE.MeshPhysicalMaterial({
          color: sp.col,
          roughness: 0.16,
          metalness: 0.25,
          clearcoat: 0.95,
          transparent: true,
          opacity: 0.82,
        });
        const mesh = new THREE.Mesh(sp.geo, mat);
        mesh.position.set(...sp.pos);
        root.add(mesh);
        floatItems.push({
          mesh,
          basePos: sp.pos,
          speed: sp.speed,
          amp: 0.18,
          phase: i * 1.4,
        });
      });
    } else {
      // Orbital Drift: Central glowing core + elliptical/circular orbital 3D objects
      const core = new THREE.Mesh(
        new THREE.IcosahedronGeometry(0.82, 2),
        new THREE.MeshPhysicalMaterial({
          color: 0x2563eb,
          roughness: 0.14,
          metalness: 0.35,
          clearcoat: 1,
        })
      );
      root.add(core);

      const coreWire = new THREE.Mesh(
        new THREE.SphereGeometry(1.02, 24, 24),
        new THREE.MeshBasicMaterial({
          color: 0x60a5fa,
          wireframe: true,
          transparent: true,
          opacity: 0.25,
        })
      );
      root.add(coreWire);

      const orbitConfigs = [
        { rx: 1.65, rz: 1.35, tilt: 0.35, speed: 0.85, size: 0.22, col: 0x06b6d4, shape: "sphere" },
        { rx: 2.15, rz: 1.75, tilt: -0.45, speed: -0.62, size: 0.28, col: 0x6366f1, shape: "box" },
        { rx: 2.55, rz: 2.05, tilt: 0.22, speed: 0.48, size: 0.2, col: 0x10b981, shape: "octa" },
        { rx: 1.9, rz: 1.55, tilt: 0.72, speed: -0.74, size: 0.24, col: 0xf59e0b, shape: "torus" },
      ];

      orbitConfigs.forEach((cfg, idx) => {
        // Subtle orbit path ring
        const ringGeo = new THREE.TorusGeometry(cfg.rx, 0.012, 12, 72);
        const ring = new THREE.Mesh(
          ringGeo,
          new THREE.MeshBasicMaterial({
            color: cfg.col,
            transparent: true,
            opacity: 0.26,
          })
        );
        ring.rotation.x = Math.PI / 2 + cfg.tilt;
        ring.scale.y = cfg.rz / cfg.rx;
        root.add(ring);

        const geo =
          cfg.shape === "box"
            ? new THREE.BoxGeometry(cfg.size, cfg.size, cfg.size)
            : cfg.shape === "octa"
              ? new THREE.OctahedronGeometry(cfg.size * 0.85, 0)
              : cfg.shape === "torus"
                ? new THREE.TorusGeometry(cfg.size * 0.7, cfg.size * 0.25, 14, 32)
                : new THREE.SphereGeometry(cfg.size * 0.75, 24, 24);

        const sat = new THREE.Mesh(
          geo,
          new THREE.MeshPhysicalMaterial({
            color: cfg.col,
            roughness: 0.18,
            metalness: 0.3,
            clearcoat: 0.9,
          })
        );
        root.add(sat);
        orbitItems.push({
          mesh: sat,
          rx: cfg.rx,
          rz: cfg.rz,
          tilt: cfg.tilt,
          speed: cfg.speed,
          phase: idx * 1.57,
        });
      });
    }

    let isVisible = true;
    let animId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      animId = requestAnimationFrame(renderFrame);
      if (!isVisible) return;
      const t = prefersReduced ? 0 : clock.getElapsedTime();

      for (const item of floatItems) {
        item.mesh.position.y =
          item.basePos[1] + Math.sin(t * item.speed + item.phase) * item.amp;
        item.mesh.position.x =
          item.basePos[0] + Math.cos(t * item.speed * 0.7 + item.phase) * (item.amp * 0.6);
        item.mesh.rotation.x = t * 0.32 + item.phase;
        item.mesh.rotation.y = t * 0.42 + item.phase;
      }

      for (const orb of orbitItems) {
        const ang = t * orb.speed + orb.phase;
        const x = Math.cos(ang) * orb.rx;
        const zFlat = Math.sin(ang) * orb.rz;
        const y = Math.sin(orb.tilt) * zFlat;
        const z = Math.cos(orb.tilt) * zFlat;
        orb.mesh.position.set(x, y, z);
        orb.mesh.rotation.x = t * 0.8;
        orb.mesh.rotation.y = t * 0.6;
      }

      if (mode === "orbital") {
        root.rotation.y = Math.sin(t * 0.25) * 0.15;
      }

      renderer.render(scene, camera);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize, { passive: true });

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      observer.disconnect();
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [mode]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
