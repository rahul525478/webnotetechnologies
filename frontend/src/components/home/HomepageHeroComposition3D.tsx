"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

export function HomepageHeroComposition3D({
  className = "",
}: {
  className?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;
    const isMobile = window.innerWidth < 768;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, isMobile ? 7.6 : 6.8);

    // Bright soft agency lighting (cobalt blue + fresh teal + warm ivory bounce)
    const ambient = new THREE.AmbientLight(0xffffff, 1.3);
    const keyLight = new THREE.DirectionalLight(0xfffdf8, 1.9);
    keyLight.position.set(5, 6, 7);
    const cobaltRim = new THREE.DirectionalLight(0x2563eb, 1.3);
    cobaltRim.position.set(-5, 2, 4);
    const tealFill = new THREE.PointLight(0x14b8a6, 1.1, 16);
    tealFill.position.set(3, -3, 4);
    scene.add(ambient, keyLight, cobaltRim, tealFill);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Translucent Cobalt Blue Glass Sphere Shell
    const glassGeo = new THREE.IcosahedronGeometry(1.42, isMobile ? 2 : 4);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0x3b82f6,
      roughness: 0.12,
      metalness: 0.05,
      transmission: 0.62,
      transparent: true,
      opacity: 0.78,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
    });
    const glassCore = new THREE.Mesh(glassGeo, glassMat);
    rootGroup.add(glassCore);

    // 2. Inner Teal Geometric Lattice
    const latticeGeo = new THREE.IcosahedronGeometry(0.96, 1);
    const latticeMat = new THREE.MeshStandardMaterial({
      color: 0x0d9488,
      wireframe: true,
      transparent: true,
      opacity: 0.65,
    });
    const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
    rootGroup.add(latticeMesh);

    // 3. Precision Orbital Rings (Cobalt + Teal)
    const ring1 = new THREE.Mesh(
      new THREE.TorusGeometry(2.15, 0.022, 16, isMobile ? 48 : 84),
      new THREE.MeshStandardMaterial({
        color: 0x2563eb,
        roughness: 0.25,
        metalness: 0.35,
        transparent: true,
        opacity: 0.72,
      })
    );
    ring1.rotation.set(Math.PI / 3.1, Math.PI / 6, 0);
    rootGroup.add(ring1);

    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.55, 0.016, 16, isMobile ? 48 : 84),
      new THREE.MeshStandardMaterial({
        color: 0x14b8a6,
        roughness: 0.28,
        metalness: 0.3,
        transparent: true,
        opacity: 0.52,
      })
    );
    ring2.rotation.set(-Math.PI / 3.8, -Math.PI / 5, Math.PI / 7);
    rootGroup.add(ring2);

    // 4. Cohesive Geometric Satellites (Glass Cube, Teal Octahedron, Electric Lime Indicator)
    const satellites: {
      mesh: THREE.Mesh;
      radius: number;
      speed: number;
      phase: number;
      tilt: number;
    }[] = [
      {
        mesh: new THREE.Mesh(
          new THREE.BoxGeometry(0.38, 0.38, 0.38),
          new THREE.MeshPhysicalMaterial({
            color: 0x2563eb,
            roughness: 0.16,
            metalness: 0.15,
            clearcoat: 0.9,
          })
        ),
        radius: 2.15,
        speed: 0.42,
        phase: 0.3,
        tilt: Math.PI / 3.1,
      },
      {
        mesh: new THREE.Mesh(
          new THREE.OctahedronGeometry(0.28, 0),
          new THREE.MeshPhysicalMaterial({
            color: 0x0d9488,
            roughness: 0.2,
            metalness: 0.2,
            clearcoat: 0.8,
          })
        ),
        radius: 2.55,
        speed: -0.32,
        phase: 2.4,
        tilt: -Math.PI / 3.8,
      },
      {
        mesh: new THREE.Mesh(
          new THREE.SphereGeometry(0.14, 18, 18),
          new THREE.MeshStandardMaterial({
            color: 0x84cc16,
            roughness: 0.25,
            metalness: 0.1,
          })
        ),
        radius: 1.85,
        speed: 0.55,
        phase: 4.1,
        tilt: Math.PI / 5,
      },
    ];

    satellites.forEach((s) => rootGroup.add(s.mesh));

    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener("pointermove", onPointerMove, { passive: true });

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const t = clock.getElapsedTime();

      if (!prefersReduced) {
        rootGroup.position.y = Math.sin(t * 0.85) * 0.12;
        glassCore.rotation.y = t * 0.18;
        latticeMesh.rotation.y = -t * 0.25;
        latticeMesh.rotation.x = t * 0.12;

        // Restrained pointer parallax
        rootGroup.rotation.y += (pointerX * 0.22 - rootGroup.rotation.y) * 0.04;
        rootGroup.rotation.x += (-pointerY * 0.16 - rootGroup.rotation.x) * 0.04;

        satellites.forEach((s) => {
          const angle = t * s.speed + s.phase;
          const x = Math.cos(angle) * s.radius;
          const z = Math.sin(angle) * s.radius;
          s.mesh.position.set(x, Math.sin(angle) * Math.sin(s.tilt) * 0.9, z * Math.cos(s.tilt));
          s.mesh.rotation.x = t * 0.4;
          s.mesh.rotation.y = t * 0.35;
        });
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 420;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(frameId);
      container.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", handleResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`relative select-none ${className}`}
      aria-label="Interactive 3D digital engineering visual"
    />
  );
}
