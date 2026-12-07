"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { getOptimalPixelRatio } from "./textureQuality";

interface AiAutomation3DCanvasProps {
  className?: string;
}

interface RobotRig {
  group: THREE.Group;
  head: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  chestCore: THREE.Mesh;
  antennaTip: THREE.Mesh;
}

/**
 * Sleek, sculpted, original 3D AI Agent Robot with articulated joints,
 * contoured titanium shell, curved OLED visor, and neural chest reactor.
 */
function buildSculptedAiRobot(accentColor: number, shellColor: number): RobotRig {
  const robot = new THREE.Group();

  const shellMat = new THREE.MeshPhysicalMaterial({
    color: shellColor,
    metalness: 0.35,
    roughness: 0.16,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
  });

  const alloyMat = new THREE.MeshPhysicalMaterial({
    color: 0x94a3b8,
    metalness: 0.72,
    roughness: 0.24,
  });

  const visorMat = new THREE.MeshPhysicalMaterial({
    color: 0x0f172a,
    roughness: 0.1,
    metalness: 0.55,
    clearcoat: 1.0,
  });

  const glowMat = new THREE.MeshBasicMaterial({
    color: accentColor,
  });

  // 1. Sculpted Head & Curved OLED Visor
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.74, 0);

  const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.46, 32, 28), shellMat);
  cranium.scale.set(1.12, 0.9, 0.96);
  headGroup.add(cranium);

  // Curved dark OLED visor
  const visor = new THREE.Mesh(new THREE.SphereGeometry(0.42, 28, 22), visorMat);
  visor.scale.set(1.06, 0.62, 0.72);
  visor.position.set(0, -0.02, 0.14);
  headGroup.add(visor);

  // Expressive glowing optical eyes
  [-0.14, 0.14].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.058, 16, 16), glowMat);
    eye.scale.set(1.2, 0.85, 0.5);
    eye.position.set(ex, 0.0, 0.43);
    headGroup.add(eye);
  });

  // Ear sensor pods
  [-0.52, 0.52].forEach((ex) => {
    const pod = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.08, 18), alloyMat);
    pod.rotation.z = Math.PI / 2;
    pod.position.set(ex, 0, 0);
    headGroup.add(pod);
  });

  // Dual-ring telemetry antenna
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.024, 0.26, 12), alloyMat);
  stem.position.set(0, 0.48, -0.04);
  headGroup.add(stem);

  const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.068, 16, 16), glowMat);
  antennaTip.position.set(0, 0.63, -0.04);
  headGroup.add(antennaTip);

  robot.add(headGroup);

  // 2. Articulated Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.16, 18), alloyMat);
  neck.position.set(0, 0.34, 0);
  robot.add(neck);

  // 3. Contoured Upper & Lower Torso
  const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.3, 0.56, 28), shellMat);
  chest.position.set(0, 0.0, 0);
  robot.add(chest);

  const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.2, 0.28, 24), alloyMat);
  waist.position.set(0, -0.38, 0);
  robot.add(waist);

  // Hover thruster base
  const thrusterRing = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.032, 14, 32), alloyMat);
  thrusterRing.rotation.x = Math.PI / 2;
  thrusterRing.position.set(0, -0.54, 0);
  robot.add(thrusterRing);

  const thrusterGlow = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), glowMat);
  thrusterGlow.scale.set(1.2, 0.45, 1.2);
  thrusterGlow.position.set(0, -0.56, 0);
  robot.add(thrusterGlow);

  // Neural Chest Reactor Core
  const reactorHousing = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.026, 14, 32), alloyMat);
  reactorHousing.position.set(0, 0.04, 0.36);
  robot.add(reactorHousing);

  const chestCore = new THREE.Mesh(new THREE.SphereGeometry(0.1, 18, 18), glowMat);
  chestCore.position.set(0, 0.04, 0.35);
  robot.add(chestCore);

  // 4. Articulated Multi-Jointed Arms with Shoulder Pauldrons & Grippers
  const buildArm = (side: -1 | 1) => {
    const armGroup = new THREE.Group();
    armGroup.position.set(side * 0.5, 0.18, 0);

    const pauldron = new THREE.Mesh(new THREE.SphereGeometry(0.14, 18, 18), shellMat);
    pauldron.scale.set(1.1, 0.85, 1.0);
    armGroup.add(pauldron);

    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.078, 0.068, 0.36, 16), alloyMat);
    upper.position.set(side * 0.04, -0.2, 0.03);
    upper.rotation.z = side * 0.14;
    armGroup.add(upper);

    const elbow = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 14), shellMat);
    elbow.position.set(side * 0.07, -0.38, 0.06);
    armGroup.add(elbow);

    const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.055, 0.32, 16), shellMat);
    forearm.position.set(side * 0.06, -0.54, 0.14);
    forearm.rotation.x = -0.45;
    armGroup.add(forearm);

    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 14), alloyMat);
    hand.position.set(side * 0.05, -0.68, 0.22);
    armGroup.add(hand);

    return armGroup;
  };

  const leftArm = buildArm(-1);
  const rightArm = buildArm(1);
  robot.add(leftArm);
  robot.add(rightArm);

  return {
    group: robot,
    head: headGroup,
    leftArm,
    rightArm,
    chestCore,
    antennaTip,
  };
}

export function AiAutomation3DCanvas({ className = "" }: AiAutomation3DCanvasProps) {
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
    camera.position.set(0, 0.1, 5.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(width, height);
    renderer.setPixelRatio(getOptimalPixelRatio());
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.rotateSpeed = 0.85;
    controls.update();

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.55);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.75);
    keyLight.position.set(4, 6, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x2563eb, 2.4, 18);
    rimLight.position.set(-4, 2, 4);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Lead AI Agent Robot
    const leadRobot = buildSculptedAiRobot(0x2563eb, 0xf4f7fe);
    leadRobot.group.scale.setScalar(1.18);
    leadRobot.group.position.set(-0.72, 0.0, 0.25);
    leadRobot.group.rotation.set(0.03, 0.22, 0);
    rootGroup.add(leadRobot.group);

    // Companion AI Agent Robot
    const companionRobot = buildSculptedAiRobot(0x059669, 0xe8effc);
    companionRobot.group.scale.setScalar(0.95);
    companionRobot.group.position.set(0.96, -0.1, -0.2);
    companionRobot.group.rotation.set(-0.03, -0.26, 0);
    rootGroup.add(companionRobot.group);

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
        leadRobot.group.position.y = Math.sin(t * 1.45) * 0.1;
        companionRobot.group.position.y = -0.1 + Math.cos(t * 1.3) * 0.09;

        leadRobot.head.rotation.y = Math.sin(t * 0.7) * 0.14;
        companionRobot.head.rotation.y = Math.cos(t * 0.65) * 0.14;

        leadRobot.rightArm.rotation.x = -Math.sin(t * 1.8) * 0.15;
        leadRobot.leftArm.rotation.x = Math.cos(t * 1.6) * 0.1;
        companionRobot.leftArm.rotation.x = -Math.cos(t * 1.7) * 0.15;

        const pulse = 0.92 + Math.sin(t * 3.5) * 0.12;
        leadRobot.antennaTip.scale.setScalar(pulse);
        leadRobot.chestCore.scale.setScalar(pulse);
        companionRobot.antennaTip.scale.setScalar(pulse);
        companionRobot.chestCore.scale.setScalar(pulse);
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      controls.dispose();
      observer.disconnect();
      resizeObserver.disconnect();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className={`w-full h-full cursor-grab active:cursor-grabbing touch-none ${className}`}
      aria-label="Interactive 3D AI agent robots. Drag to rotate freely."
    />
  );
}
