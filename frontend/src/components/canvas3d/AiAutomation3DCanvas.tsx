"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";

interface AiAutomation3DCanvasProps {
  className?: string;
}

interface RobotRig {
  group: THREE.Group;
  head: THREE.Group;
  leftArm: THREE.Mesh;
  rightArm: THREE.Mesh;
  leftEye: THREE.Mesh;
  rightEye: THREE.Mesh;
  antennaTip: THREE.Mesh;
}

function buildAiRobotRig(accentColor: number, bodyTint: number): RobotRig {
  const robot = new THREE.Group();

  const shellMat = new THREE.MeshPhysicalMaterial({
    color: bodyTint,
    metalness: 0.48,
    roughness: 0.18,
    clearcoat: 0.95,
    clearcoatRoughness: 0.08,
  });

  const trimMat = new THREE.MeshPhysicalMaterial({
    color: 0xcbd5e1,
    metalness: 0.65,
    roughness: 0.22,
  });

  const darkVisorMat = new THREE.MeshStandardMaterial({
    color: 0x181520,
    roughness: 0.2,
    metalness: 0.45,
  });

  const glowMat = new THREE.MeshBasicMaterial({
    color: accentColor,
  });

  // Head group (tracks pointer independently)
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.72, 0);

  const headMesh = new THREE.Mesh(new THREE.BoxGeometry(1.06, 0.76, 0.76), shellMat);
  headGroup.add(headMesh);

  // Ear pods
  const earGeo = new THREE.CylinderGeometry(0.14, 0.14, 0.12, 16);
  const leftEar = new THREE.Mesh(earGeo, trimMat);
  leftEar.rotation.z = Math.PI / 2;
  leftEar.position.set(-0.56, 0, 0);
  headGroup.add(leftEar);

  const rightEar = new THREE.Mesh(earGeo, trimMat);
  rightEar.rotation.z = Math.PI / 2;
  rightEar.position.set(0.56, 0, 0);
  headGroup.add(rightEar);

  // Visor
  const visor = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.4, 0.08), darkVisorMat);
  visor.position.set(0, 0, 0.36);
  headGroup.add(visor);

  // Glowing Eyes
  const eyeGeo = new THREE.SphereGeometry(0.095, 16, 16);
  const leftEye = new THREE.Mesh(eyeGeo, glowMat);
  leftEye.position.set(-0.21, 0.02, 0.41);
  headGroup.add(leftEye);

  const rightEye = new THREE.Mesh(eyeGeo, glowMat);
  rightEye.position.set(0.21, 0.02, 0.41);
  headGroup.add(rightEye);

  // Antenna
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.32, 10), trimMat);
  stem.position.set(0, 0.52, 0);
  headGroup.add(stem);

  const antennaTip = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), glowMat);
  antennaTip.position.set(0, 0.7, 0);
  headGroup.add(antennaTip);

  robot.add(headGroup);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.2, 0.18, 16), trimMat);
  neck.position.set(0, 0.28, 0);
  robot.add(neck);

  // Torso
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.32, 0.88, 24), shellMat);
  torso.position.set(0, -0.22, 0);
  robot.add(torso);

  // Core chest beacon
  const chestRing = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.025, 12, 32), trimMat);
  chestRing.position.set(0, -0.14, 0.38);
  robot.add(chestRing);

  const chestCore = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), glowMat);
  chestCore.position.set(0, -0.14, 0.36);
  robot.add(chestCore);

  // Articulated Arms
  const armGeo = new THREE.CylinderGeometry(0.09, 0.07, 0.64, 14);
  const leftArm = new THREE.Mesh(armGeo, shellMat);
  leftArm.position.set(-0.6, -0.16, 0);
  leftArm.rotation.z = 0.28;
  robot.add(leftArm);

  const rightArm = new THREE.Mesh(armGeo, shellMat);
  rightArm.position.set(0.6, -0.16, 0);
  rightArm.rotation.z = -0.28;
  robot.add(rightArm);

  return {
    group: robot,
    head: headGroup,
    leftArm,
    rightArm,
    leftEye,
    rightEye,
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
    camera.position.set(0, 0.15, 5.4);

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

    const rimLight = new THREE.PointLight(0x2563eb, 2.5, 18);
    rimLight.position.set(-4, 2, 4);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Lead AI Agent Robot (larger, center-left)
    const leadRobot = buildAiRobotRig(0x2563eb, 0xf1f5fd);
    leadRobot.group.scale.setScalar(1.22);
    leadRobot.group.position.set(-0.68, -0.05, 0.3);
    leadRobot.group.rotation.set(0.04, 0.22, 0);
    rootGroup.add(leadRobot.group);

    // Companion AI Agent Robot (right)
    const companionRobot = buildAiRobotRig(0x059669, 0xe4ecfa);
    companionRobot.group.scale.setScalar(0.95);
    companionRobot.group.position.set(1.05, -0.18, -0.25);
    companionRobot.group.rotation.set(-0.04, -0.28, 0);
    rootGroup.add(companionRobot.group);

    let targetX = 0;
    let targetY = 0;
    let isHovered = false;

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisible) return;
      const rect = container.getBoundingClientRect();
      targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.9;
      targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.5;
      isHovered = true;
    };

    const handlePointerLeave = () => {
      targetX = 0;
      targetY = 0;
      isHovered = false;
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
        // Bobbing
        leadRobot.group.position.y = -0.05 + Math.sin(t * 1.45) * 0.11;
        companionRobot.group.position.y = -0.18 + Math.cos(t * 1.3) * 0.1;

        // Interactive head tracking toward cursor
        leadRobot.head.rotation.y += (targetX * 0.65 - leadRobot.head.rotation.y) * 0.1;
        leadRobot.head.rotation.x += (targetY * 0.55 - leadRobot.head.rotation.x) * 0.1;
        companionRobot.head.rotation.y += (targetX * 0.55 - companionRobot.head.rotation.y) * 0.1;
        companionRobot.head.rotation.x += (targetY * 0.45 - companionRobot.head.rotation.x) * 0.1;

        // Articulated waving arms (extra lively on hover)
        const waveAmp = isHovered ? 0.35 : 0.12;
        leadRobot.rightArm.rotation.z = -0.35 - Math.sin(t * 3.2) * waveAmp;
        leadRobot.leftArm.rotation.z = 0.28 + Math.cos(t * 1.8) * 0.08;
        companionRobot.leftArm.rotation.z = 0.35 + Math.sin(t * 2.8) * waveAmp;
        companionRobot.rightArm.rotation.z = -0.28 - Math.cos(t * 1.6) * 0.08;

        // Subtle eye & antenna pulse
        const pulse = 0.92 + Math.sin(t * 3.5) * 0.14;
        leadRobot.antennaTip.scale.setScalar(pulse);
        companionRobot.antennaTip.scale.setScalar(pulse);
      }

      rootGroup.rotation.y += (targetX * 0.45 - rootGroup.rotation.y) * 0.06;
      rootGroup.rotation.x += (targetY * 0.3 - rootGroup.rotation.x) * 0.06;

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      observer.disconnect();
      resizeObserver.disconnect();
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className={`w-full h-full ${className}`} aria-hidden="true" />;
}
