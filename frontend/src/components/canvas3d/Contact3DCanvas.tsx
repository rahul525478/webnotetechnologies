"use client";

import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { getOptimalPixelRatio } from "./textureQuality";

interface Contact3DCanvasProps {
  className?: string;
}

function createNaturalEarthTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, 512);
    oceanGrad.addColorStop(0, "#1e40af");
    oceanGrad.addColorStop(0.18, "#0369a1");
    oceanGrad.addColorStop(0.5, "#0284c7");
    oceanGrad.addColorStop(0.82, "#0369a1");
    oceanGrad.addColorStop(1, "#1e3a8a");
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, 1024, 512);

    for (let i = 0; i < 65; i++) {
      const x = (i * 97) % 1024;
      const y = 55 + ((i * 53) % 400);
      const r = 38 + (i % 52);
      const g = ctx.createRadialGradient(x, y, 4, x, y, r);
      g.addColorStop(0, "rgba(56, 189, 248, 0.24)");
      g.addColorStop(1, "rgba(2, 132, 199, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const drawLandmass = (
      points: [number, number][],
      baseColor: string,
      highlightColor: string
    ) => {
      ctx.save();
      ctx.beginPath();
      points.forEach(([px, py], idx) => {
        if (idx === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fillStyle = baseColor;
      ctx.fill();

      ctx.clip();
      const grad = ctx.createLinearGradient(0, 75, 0, 425);
      grad.addColorStop(0, highlightColor);
      grad.addColorStop(0.5, baseColor);
      grad.addColorStop(1, "#3f6212");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 1024, 512);
      ctx.restore();
    };

    // North America
    drawLandmass(
      [
        [130, 95], [220, 85], [305, 115], [325, 155], [275, 200],
        [235, 235], [205, 225], [175, 195], [140, 145],
      ],
      "#15803d",
      "#4d7c0f"
    );

    // South America
    drawLandmass(
      [
        [245, 250], [305, 265], [340, 315], [310, 385], [275, 425],
        [252, 375], [240, 305],
      ],
      "#166534",
      "#22c55e"
    );

    // Europe
    drawLandmass(
      [
        [470, 95], [565, 85], [600, 130], [565, 172], [495, 178],
        [462, 145],
      ],
      "#15803d",
      "#65a30d"
    );

    // Africa
    drawLandmass(
      [
        [470, 190], [565, 185], [625, 235], [605, 315], [560, 390],
        [515, 375], [495, 295], [458, 245],
      ],
      "#ca8a04",
      "#16a34a"
    );

    // Asia & India
    drawLandmass(
      [
        [595, 92], [755, 82], [875, 115], [895, 175], [835, 235],
        [755, 245], [705, 285], [675, 260], [635, 215], [595, 165],
      ],
      "#15803d",
      "#a16207"
    );

    // Australia
    drawLandmass(
      [
        [785, 310], [875, 305], [905, 355], [865, 395], [795, 375],
      ],
      "#b45309",
      "#65a30d"
    );

    // Polar Ice Caps
    ctx.fillStyle = "rgba(248, 250, 252, 0.94)";
    ctx.fillRect(0, 0, 1024, 34);
    ctx.fillRect(0, 474, 1024, 38);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createCloudTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.clearRect(0, 0, 1024, 512);
    for (let i = 0; i < 85; i++) {
      const x = (i * 137) % 1024;
      const y = 45 + ((i * 79) % 420);
      const rx = 38 + (i % 55);
      const ry = 14 + (i % 18);
      const g = ctx.createRadialGradient(x, y, 2, x, y, rx);
      g.addColorStop(0, "rgba(255, 255, 255, 0.58)");
      g.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(x, y, rx, ry, (i % 6) * 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Connect two 3D points cleanly with a tapered limb segment (zero twist/gaps). */
function createLimbSegment(
  start: THREE.Vector3,
  end: THREE.Vector3,
  radiusTop: number,
  radiusBottom: number,
  material: THREE.Material
): THREE.Mesh {
  const dir = new THREE.Vector3().subVectors(end, start);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radiusTop, radiusBottom, len, 18);
  const mesh = new THREE.Mesh(geo, material);
  const mid = new THREE.Vector3().addVectors(start, end).multiplyScalar(0.5);
  mesh.position.copy(mid);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  return mesh;
}

/** Anatomically proportioned human hand cradling the side of the Earth. */
function buildRealisticHand(side: -1 | 1, skinMat: THREE.Material): THREE.Group {
  const hand = new THREE.Group();

  // Wrist joint
  const wrist = new THREE.Mesh(new THREE.SphereGeometry(0.068, 14, 14), skinMat);
  hand.add(wrist);

  // Sculpted palm (facing inward toward Earth)
  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.14, 0.15), skinMat);
  palm.position.set(0, -0.01, 0.085);
  hand.add(palm);

  // 4 natural fingers curving gently forward around the Earth
  const fingerSpecs = [
    { y: 0.052, len: 0.125, r: 0.017 }, // Index
    { y: 0.018, len: 0.138, r: 0.018 }, // Middle
    { y: -0.016, len: 0.128, r: 0.017 }, // Ring
    { y: -0.048, len: 0.105, r: 0.015 }, // Pinky
  ];

  fingerSpecs.forEach(({ y, len, r }) => {
    const fGroup = new THREE.Group();
    fGroup.position.set(0, y, 0.155);
    // Gentle inward curve toward the Earth
    fGroup.rotation.y = -side * 0.24;

    const prox = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.92, len * 0.56, 12), skinMat);
    prox.rotation.x = Math.PI / 2;
    prox.position.z = len * 0.28;
    fGroup.add(prox);

    const dist = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.9, r * 0.72, len * 0.48, 12), skinMat);
    dist.rotation.x = Math.PI / 2;
    dist.rotation.y = -side * 0.22;
    dist.position.set(-side * 0.008, 0, len * 0.72);
    fGroup.add(dist);

    const tip = new THREE.Mesh(new THREE.SphereGeometry(r * 0.74, 10, 10), skinMat);
    tip.position.set(-side * 0.014, 0, len * 0.96);
    fGroup.add(tip);

    hand.add(fGroup);
  });

  // Opposable thumb on upper-inner edge
  const thumbGroup = new THREE.Group();
  thumbGroup.position.set(-side * 0.012, 0.072, 0.075);
  thumbGroup.rotation.set(-0.45, -side * 0.3, side * 0.2);

  const thumbSeg = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.017, 0.1, 12), skinMat);
  thumbSeg.rotation.x = Math.PI / 2;
  thumbSeg.position.z = 0.05;
  thumbGroup.add(thumbSeg);

  const thumbTip = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), skinMat);
  thumbTip.position.z = 0.1;
  thumbGroup.add(thumbTip);

  hand.add(thumbGroup);

  return hand;
}

function buildStandingHumanRig() {
  const human = new THREE.Group();

  // Blue Blazer & Matching Tailored Trousers
  const blazerMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e3a8a,
    roughness: 0.42,
    metalness: 0.08,
    clearcoat: 0.18,
  });

  const lapelMat = new THREE.MeshPhysicalMaterial({
    color: 0x172554,
    roughness: 0.45,
    metalness: 0.08,
  });

  const trouserMat = new THREE.MeshPhysicalMaterial({
    color: 0x1e293b,
    roughness: 0.46,
    metalness: 0.06,
  });

  const shirtMat = new THREE.MeshPhysicalMaterial({
    color: 0xf8fafc,
    roughness: 0.38,
  });

  const tieMat = new THREE.MeshPhysicalMaterial({
    color: 0x1d4ed8,
    roughness: 0.3,
    metalness: 0.15,
  });

  // Natural Realistic Human Skin Tone
  const skinMat = new THREE.MeshPhysicalMaterial({
    color: 0xf0c1a0,
    roughness: 0.52,
    metalness: 0.02,
    clearcoat: 0.08,
    clearcoatRoughness: 0.6,
  });

  // Thick, Dense Dark-Brown Hair
  const hairMat = new THREE.MeshStandardMaterial({
    color: 0x2a1d17,
    roughness: 0.72,
    metalness: 0.05,
  });

  // Proper Espresso-Brown Leather Dress Shoes
  const shoeMat = new THREE.MeshPhysicalMaterial({
    color: 0x2b1b12,
    roughness: 0.25,
    metalness: 0.15,
    clearcoat: 0.65,
  });

  const soleMat = new THREE.MeshStandardMaterial({
    color: 0x111827,
    roughness: 0.7,
  });

  // 1. Legs & Proper Dress Shoes
  [-0.21, 0.21].forEach((xPos) => {
    const thigh = createLimbSegment(
      new THREE.Vector3(xPos, -0.82, 0),
      new THREE.Vector3(xPos, -1.52, 0.02),
      0.16,
      0.13,
      trouserMat
    );
    human.add(thigh);

    const calf = createLimbSegment(
      new THREE.Vector3(xPos, -1.52, 0.02),
      new THREE.Vector3(xPos, -2.18, -0.02),
      0.125,
      0.095,
      trouserMat
    );
    human.add(calf);

    // Proper Sculpted Leather Dress Shoe
    const shoeGroup = new THREE.Group();
    shoeGroup.position.set(xPos, -2.24, 0.08);

    const shoeBody = new THREE.Mesh(new THREE.BoxGeometry(0.21, 0.11, 0.32), shoeMat);
    shoeGroup.add(shoeBody);

    const toeCap = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 12), shoeMat);
    toeCap.scale.set(1.0, 0.55, 1.35);
    toeCap.position.set(0, -0.015, 0.16);
    shoeGroup.add(toeCap);

    const sole = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.032, 0.43), soleMat);
    sole.position.set(0, -0.065, 0.04);
    shoeGroup.add(sole);

    const heel = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.045, 0.12), soleMat);
    heel.position.set(0, -0.075, -0.1);
    shoeGroup.add(heel);

    human.add(shoeGroup);
  });

  // 2. Hips & Tailored Blue Blazer Torso
  const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.35, 0.32, 24), trouserMat);
  hips.position.set(0, -0.78, 0);
  human.add(hips);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.35, 1.06, 28), blazerMat);
  torso.position.set(0, -0.16, 0);
  human.add(torso);

  // Shirt V-front & Tie
  const shirtFront = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.52, 0.08), shirtMat);
  shirtFront.position.set(0, 0.14, 0.34);
  human.add(shirtFront);

  const tie = new THREE.Mesh(new THREE.ConeGeometry(0.065, 0.42, 4), tieMat);
  tie.rotation.z = Math.PI;
  tie.rotation.y = Math.PI / 4;
  tie.position.set(0, 0.08, 0.39);
  human.add(tie);

  // Blazer Lapels
  [-0.14, 0.14].forEach((lx) => {
    const lapel = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.5, 0.07), lapelMat);
    lapel.position.set(lx, 0.13, 0.36);
    lapel.rotation.z = lx < 0 ? -0.22 : 0.22;
    human.add(lapel);
  });

  // Blazer Buttons
  [-0.12, -0.28].forEach((by) => {
    const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.02, 12), lapelMat);
    btn.rotation.x = Math.PI / 2;
    btn.position.set(0, by, 0.4);
    human.add(btn);
  });

  // Shirt Collar & Neck
  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.21, 0.18, 20), shirtMat);
  collar.position.set(0, 0.38, 0.02);
  human.add(collar);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.13, 0.24, 18), skinMat);
  neck.position.set(0, 0.5, 0.01);
  human.add(neck);

  // 3. Detailed Realistic American Male Head & Face
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.84, 0.02);

  // Cranium + defined jawline
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.33, 36, 36), skinMat);
  head.scale.set(0.92, 1.08, 1.0);
  headGroup.add(head);

  const jaw = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.2, 0.3), skinMat);
  jaw.position.set(0, -0.18, 0.06);
  headGroup.add(jaw);

  const chin = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 18), skinMat);
  chin.scale.set(1.1, 0.75, 0.9);
  chin.position.set(0, -0.26, 0.14);
  headGroup.add(chin);

  // Ears
  [-0.31, 0.31].forEach((ex) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.072, 14, 14), skinMat);
    ear.scale.set(0.48, 1.15, 0.75);
    ear.position.set(ex, -0.02, -0.01);
    headGroup.add(ear);
  });

  // Thick, Dense Layered Hair (full crown, front quiff, sides & back)
  const hairCrown = new THREE.Mesh(
    new THREE.SphereGeometry(0.352, 32, 24, 0, Math.PI * 2, 0, Math.PI * 0.56),
    hairMat
  );
  hairCrown.scale.set(0.95, 1.06, 1.04);
  hairCrown.position.set(0, 0.05, -0.02);
  hairCrown.rotation.x = -0.24;
  headGroup.add(hairCrown);

  // Front dense hair wave/quiff
  const frontWave = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 18), hairMat);
  frontWave.scale.set(1.22, 0.58, 0.88);
  frontWave.position.set(0, 0.27, 0.11);
  frontWave.rotation.x = 0.2;
  headGroup.add(frontWave);

  // Side hair & sideburns
  [-0.27, 0.27].forEach((sx) => {
    const sideHair = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.26, 0.26), hairMat);
    sideHair.position.set(sx, 0.08, -0.03);
    headGroup.add(sideHair);
  });

  // Back hair fullness
  const backHair = new THREE.Mesh(new THREE.SphereGeometry(0.31, 24, 18), hairMat);
  backHair.scale.set(0.96, 1.0, 0.78);
  backHair.position.set(0, 0.02, -0.12);
  headGroup.add(backHair);

  // Detailed Eyes (Sclera, Blue/Hazel Iris, Pupil, Specular Catchlight) + Brows
  const scleraMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const irisMat = new THREE.MeshBasicMaterial({ color: 0x2563eb });
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x0f172a });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });

  [-0.105, 0.105].forEach((ex) => {
    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.05, 16, 16), scleraMat);
    sclera.scale.set(1.15, 0.85, 0.7);
    sclera.position.set(ex, 0.04, 0.295);
    headGroup.add(sclera);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.028, 14, 14), irisMat);
    iris.position.set(ex, 0.04, 0.326);
    headGroup.add(iris);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.015, 12, 12), pupilMat);
    pupil.position.set(ex, 0.04, 0.342);
    headGroup.add(pupil);

    const glint = new THREE.Mesh(new THREE.SphereGeometry(0.008, 8, 8), glintMat);
    glint.position.set(ex + 0.01, 0.05, 0.35);
    headGroup.add(glint);

    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.098, 0.024, 0.024), hairMat);
    brow.position.set(ex, 0.125, 0.31);
    brow.rotation.z = ex < 0 ? 0.07 : -0.07;
    headGroup.add(brow);
  });

  // Realistic Sculpted Nose (bridge + tip)
  const noseBridge = new THREE.Mesh(new THREE.BoxGeometry(0.046, 0.11, 0.06), skinMat);
  noseBridge.position.set(0, 0.01, 0.335);
  noseBridge.rotation.x = -0.18;
  headGroup.add(noseBridge);

  const noseTip = new THREE.Mesh(new THREE.SphereGeometry(0.038, 14, 14), skinMat);
  noseTip.position.set(0, -0.045, 0.365);
  headGroup.add(noseTip);

  // Natural Lips / Confident Smile
  const mouth = new THREE.Mesh(
    new THREE.TorusGeometry(0.075, 0.016, 10, 20, Math.PI),
    new THREE.MeshStandardMaterial({ color: 0xb45348, roughness: 0.45 })
  );
  mouth.position.set(0, -0.13, 0.325);
  mouth.rotation.z = Math.PI;
  headGroup.add(mouth);

  // Stylish Rectangular Glasses (Frames + Bridge + Temple Arms + Clear Lenses)
  const frameMat = new THREE.MeshPhysicalMaterial({
    color: 0x181520,
    roughness: 0.22,
    metalness: 0.45,
    clearcoat: 0.8,
  });

  const lensMat = new THREE.MeshPhysicalMaterial({
    color: 0xe0f2fe,
    transparent: true,
    opacity: 0.24,
    roughness: 0.05,
    metalness: 0.1,
    clearcoat: 1.0,
  });

  [-0.108, 0.108].forEach((gx) => {
    // Rim
    const topBar = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.018, 0.018), frameMat);
    topBar.position.set(gx, 0.09, 0.372);
    headGroup.add(topBar);

    const botBar = new THREE.Mesh(new THREE.BoxGeometry(0.145, 0.014, 0.018), frameMat);
    botBar.position.set(gx, -0.01, 0.372);
    headGroup.add(botBar);

    const innerBar = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.11, 0.018), frameMat);
    innerBar.position.set(gx + (gx < 0 ? 0.066 : -0.066), 0.04, 0.372);
    headGroup.add(innerBar);

    const outerBar = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.11, 0.018), frameMat);
    outerBar.position.set(gx + (gx < 0 ? -0.066 : 0.066), 0.04, 0.372);
    headGroup.add(outerBar);

    // Lens
    const lens = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.088), lensMat);
    lens.position.set(gx, 0.04, 0.37);
    headGroup.add(lens);
  });

  // Glasses bridge & temple arms
  const glassesBridge = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.016, 0.018), frameMat);
  glassesBridge.position.set(0, 0.065, 0.372);
  headGroup.add(glassesBridge);

  [-0.18, 0.18].forEach((tx) => {
    const temple = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.016, 0.36), frameMat);
    temple.position.set(tx + (tx < 0 ? -0.04 : 0.04), 0.07, 0.19);
    temple.rotation.y = tx < 0 ? -0.24 : 0.24;
    headGroup.add(temple);
  });

  human.add(headGroup);

  // 4. Anatomically Aligned Arms & Realistic Hands Cradling the Waist-Level Earth
  [-1, 1].forEach((side) => {
    const s = side as -1 | 1;
    const shoulderPos = new THREE.Vector3(s * 0.45, 0.24, 0.0);
    const elbowPos = new THREE.Vector3(s * 0.64, -0.24, 0.16);
    const wristPos = new THREE.Vector3(s * 0.61, -0.56, 0.72);

    const shoulderJoint = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 16), blazerMat);
    shoulderJoint.position.copy(shoulderPos);
    human.add(shoulderJoint);

    const upperArm = createLimbSegment(shoulderPos, elbowPos, 0.11, 0.095, blazerMat);
    human.add(upperArm);

    const elbowJoint = new THREE.Mesh(new THREE.SphereGeometry(0.092, 14, 14), blazerMat);
    elbowJoint.position.copy(elbowPos);
    human.add(elbowJoint);

    const forearm = createLimbSegment(elbowPos, wristPos, 0.092, 0.072, blazerMat);
    human.add(forearm);

    // Shirt cuff
    const cuffDir = new THREE.Vector3().subVectors(wristPos, elbowPos).normalize();
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.074, 0.04, 16), shirtMat);
    cuff.position.copy(wristPos).addScaledVector(cuffDir, -0.02);
    cuff.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), cuffDir);
    human.add(cuff);

    // Anatomically correct hand at wristPos
    const hand = buildRealisticHand(s, skinMat);
    hand.position.copy(wristPos);
    human.add(hand);
  });

  return { human };
}

export function Contact3DCanvas({ className = "" }: Contact3DCanvasProps) {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isVisible = true;
    let animId: number;
    const isMobile = window.innerWidth < 768;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || 520;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.05, 5.55);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setSize(width, height);
    renderer.setPixelRatio(getOptimalPixelRatio());
    container.appendChild(renderer.domElement);

    // Full 360° free rotation in every direction with mouse or touch drag
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.rotateSpeed = 0.85;
    controls.minPolarAngle = 0.15;
    controls.maxPolarAngle = Math.PI - 0.15;
    controls.target.set(0, 0, 0.25);
    controls.update();

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.55);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfffbeb, 1.85);
    sunLight.position.set(5, 6, 6);
    scene.add(sunLight);

    const rimLight = new THREE.PointLight(0x38bdf8, 1.6, 18);
    rimLight.position.set(-4, 2, 4);
    scene.add(rimLight);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // 1. Standing American Male Figure centered vertically
    const { human } = buildStandingHumanRig();
    human.position.set(0, 0.56, -0.22);
    rootGroup.add(human);

    // 2. Natural Realistic 3D Earth positioned between both hands around the waist/stomach area
    const earthGroup = new THREE.Group();
    earthGroup.position.set(0, 0.0, 0.68);

    const earthTex = createNaturalEarthTexture();
    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.54, 48, 48),
      new THREE.MeshPhysicalMaterial({
        map: earthTex,
        roughness: 0.42,
        metalness: 0.05,
        clearcoat: 0.35,
        clearcoatRoughness: 0.25,
      })
    );
    earthGroup.add(earthMesh);

    const cloudTex = createCloudTexture();
    const cloudMesh = new THREE.Mesh(
      new THREE.SphereGeometry(0.558, 40, 40),
      new THREE.MeshStandardMaterial({
        map: cloudTex,
        transparent: true,
        opacity: 0.72,
        depthWrite: false,
      })
    );
    earthGroup.add(cloudMesh);

    earthGroup.rotation.z = 0.22;
    rootGroup.add(earthGroup);

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    observer.observe(container);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 520;
      const h = container.clientHeight || 480;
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
        earthMesh.rotation.y = t * 0.42;
        cloudMesh.rotation.y = t * 0.52;
        earthGroup.position.y = Math.sin(t * 1.4) * 0.03;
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
      earthTex.dispose();
      cloudTex.dispose();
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
      aria-label="Interactive 3D American male figure in a blue blazer holding a spinning planet Earth. Drag to rotate freely."
    />
  );
}
