"use client";

import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Environment } from "@react-three/drei";
import * as THREE from "three";

function PrismaticShapes({ isMobile }: { isMobile: boolean }) {
  const prismRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);
  const blobRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (prismRef.current) {
      prismRef.current.rotation.y = t * 0.22;
      prismRef.current.rotation.x = Math.sin(t * 0.3) * 0.18;
    }
    if (torusRef.current) {
      torusRef.current.rotation.z = t * 0.14;
      torusRef.current.rotation.x = Math.PI / 3 + Math.cos(t * 0.25) * 0.1;
    }
    if (blobRef.current) {
      blobRef.current.rotation.y = -t * 0.15;
    }
  });

  return (
    <group>
      {/* Prismatica: Central refractive crystal icosahedron (subtle left-right framing) */}
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.45}>
        <mesh
          ref={prismRef}
          position={isMobile ? [1.2, 1.4, -1.8] : [2.85, 0.75, -0.6]}
          scale={isMobile ? 0.65 : 0.95}
        >
          <icosahedronGeometry args={[1, 0]} />
          <meshPhysicalMaterial
            color="#dbeafe"
            roughness={0.08}
            metalness={0.1}
            transmission={0.65}
            thickness={1.2}
            ior={1.45}
            clearcoat={1}
            transparent
            opacity={0.78}
          />
        </mesh>
      </Float>

      {/* Flowmorph + Wildbloom: Organic fluid morphing sphere */}
      <Float speed={1.2} rotationIntensity={0.25} floatIntensity={0.55}>
        <mesh
          ref={blobRef}
          position={isMobile ? [-1.3, -1.5, -2.0] : [-2.95, -0.65, -0.8]}
          scale={isMobile ? 0.75 : 1.1}
        >
          <sphereGeometry args={[1, isMobile ? 28 : 48, isMobile ? 28 : 48]} />
          <MeshDistortMaterial
            color="#93c5fd"
            roughness={0.18}
            metalness={0.15}
            distort={0.34}
            speed={1.6}
            transparent
            opacity={0.45}
          />
        </mesh>
      </Float>

      {/* Chromatica: Subtle orbital ring */}
      {!isMobile && (
        <mesh ref={torusRef} position={[2.85, 0.75, -0.6]} scale={1.55}>
          <torusGeometry args={[1, 0.018, 16, 72]} />
          <meshStandardMaterial
            color="#6366f1"
            roughness={0.25}
            metalness={0.55}
            transparent
            opacity={0.38}
          />
        </mesh>
      )}
    </group>
  );
}

export function HomepagePrismaticaCanvas({ isMobile }: { isMobile: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <Canvas
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <ambientLight intensity={1.35} />
        <directionalLight position={[4, 6, 5]} intensity={1.6} color="#ffffff" />
        <pointLight position={[-4, 2, 3]} intensity={2.0} color="#3b82f6" />
        <pointLight position={[4, -2, 3]} intensity={1.6} color="#6366f1" />
        <Suspense fallback={null}>
          <PrismaticShapes isMobile={isMobile} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
