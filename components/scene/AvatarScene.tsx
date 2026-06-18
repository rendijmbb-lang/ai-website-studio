"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  Icosahedron,
  MeshDistortMaterial,
  Sparkles,
  Torus,
} from "@react-three/drei";
import * as THREE from "three";

function HoloCore() {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (group.current) {
      // Continuous slow 360° rotation
      group.current.rotation.y += delta * 0.35;

      // Mouse-follow: gently tilt toward the pointer
      const targetX = state.pointer.y * 0.35;
      const targetZ = -state.pointer.x * 0.25;
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        targetX,
        0.05,
      );
      group.current.rotation.z = THREE.MathUtils.lerp(
        group.current.rotation.z,
        targetZ,
        0.05,
      );
    }

    if (core.current) {
      // Breathing animation
      const breathe = 1 + Math.sin(t * 1.4) * 0.04;
      core.current.scale.setScalar(breathe);
    }
  });

  return (
    <group ref={group}>
      {/* Inner distorted holographic core */}
      <Icosahedron ref={core} args={[1.25, 6]}>
        <MeshDistortMaterial
          color="#8b5cf6"
          emissive="#6d28d9"
          emissiveIntensity={0.6}
          roughness={0.15}
          metalness={0.9}
          distort={0.35}
          speed={1.6}
          transparent
          opacity={0.92}
        />
      </Icosahedron>

      {/* Wireframe shell for holographic feel */}
      <Icosahedron args={[1.65, 1]}>
        <meshBasicMaterial
          color="#22d3ee"
          wireframe
          transparent
          opacity={0.25}
        />
      </Icosahedron>

      {/* Orbiting neon rings */}
      <Torus args={[2.1, 0.018, 16, 100]} rotation={[Math.PI / 2.2, 0, 0]}>
        <meshBasicMaterial color="#a855f7" transparent opacity={0.7} />
      </Torus>
      <Torus args={[2.45, 0.014, 16, 100]} rotation={[Math.PI / 1.7, 0.5, 0]}>
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.55} />
      </Torus>
    </group>
  );
}

export default function AvatarScene() {
  return (
    <Canvas
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6], fov: 42 }}
      className="!touch-none"
    >
      {/* Dynamic cinematic lighting */}
      <ambientLight intensity={0.35} />
      <pointLight position={[5, 5, 5]} intensity={120} color="#a855f7" />
      <pointLight position={[-5, -3, 3]} intensity={90} color="#3b82f6" />
      <pointLight position={[0, 4, -4]} intensity={60} color="#22d3ee" />
      <spotLight
        position={[0, 6, 4]}
        angle={0.5}
        penumbra={1}
        intensity={80}
        color="#ffffff"
      />

      <Float speed={1.6} rotationIntensity={0.4} floatIntensity={1.1}>
        <HoloCore />
      </Float>

      {/* Floating particles around the character */}
      <Sparkles
        count={70}
        scale={7}
        size={3}
        speed={0.4}
        opacity={0.7}
        color="#c4b5fd"
      />
    </Canvas>
  );
}
