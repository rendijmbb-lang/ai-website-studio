'use client';

import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Icosahedron, Torus } from '@react-three/drei';
import * as THREE from 'three';

/**
 * The hero centerpiece: a futuristic "AI entity" — a glowing distorted core,
 * a faceted energy shell, orbiting holographic rings and floating data motes.
 * Entirely procedural, so there are no external assets to load or break.
 */
export function AICore({ pointer }: { pointer: React.MutableRefObject<{ x: number; y: number }> }) {
  const group = useRef<THREE.Group>(null);
  const shell = useRef<THREE.Mesh>(null);
  const ringA = useRef<THREE.Mesh>(null);
  const ringB = useRef<THREE.Mesh>(null);
  const ringC = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;

    // Mouse tracking + slow idle rotation (~5 degrees of sway).
    if (group.current) {
      const targetY = pointer.current.x * 0.45 + Math.sin(t * 0.25) * 0.08;
      const targetX = pointer.current.y * 0.3 + Math.cos(t * 0.2) * 0.05;
      group.current.rotation.y += (targetY - group.current.rotation.y) * 0.05;
      group.current.rotation.x += (targetX - group.current.rotation.x) * 0.05;
    }

    if (shell.current) {
      shell.current.rotation.x += delta * 0.12;
      shell.current.rotation.y -= delta * 0.08;
    }
    if (ringA.current) ringA.current.rotation.z += delta * 0.4;
    if (ringB.current) ringB.current.rotation.x += delta * 0.3;
    if (ringC.current) ringC.current.rotation.y += delta * 0.25;
  });

  return (
    <group ref={group}>
      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.9}>
        {/* Inner living core */}
        <Icosahedron args={[1.15, 12]}>
          <MeshDistortMaterial
            color="#ff2238"
            emissive="#c00420"
            emissiveIntensity={2.2}
            roughness={0.15}
            metalness={0.9}
            distort={0.4}
            speed={2.2}
          />
        </Icosahedron>

        {/* Faceted energy shell */}
        <Icosahedron ref={shell} args={[1.7, 1]}>
          <meshStandardMaterial
            color="#ff5c69"
            emissive="#7a0c1f"
            emissiveIntensity={0.6}
            roughness={0.2}
            metalness={1}
            wireframe
            transparent
            opacity={0.55}
          />
        </Icosahedron>

        {/* Glass halo sphere for bloom/reflection */}
        <mesh>
          <sphereGeometry args={[2.05, 48, 48]} />
          <meshPhysicalMaterial
            color="#43020c"
            transmission={1}
            thickness={0.6}
            roughness={0.05}
            metalness={0}
            transparent
            opacity={0.18}
            emissive="#e60b27"
            emissiveIntensity={0.15}
          />
        </mesh>

        {/* Holographic orbiting rings */}
        <Torus ref={ringA} args={[2.55, 0.012, 16, 120]} rotation={[Math.PI / 2.4, 0, 0]}>
          <meshBasicMaterial color="#ff5c69" transparent opacity={0.7} />
        </Torus>
        <Torus ref={ringB} args={[2.85, 0.008, 16, 120]} rotation={[0, Math.PI / 3, 0]}>
          <meshBasicMaterial color="#ff9aa2" transparent opacity={0.5} />
        </Torus>
        <Torus ref={ringC} args={[3.15, 0.01, 16, 120]} rotation={[Math.PI / 3, Math.PI / 5, 0]}>
          <meshBasicMaterial color="#e60b27" transparent opacity={0.45} />
        </Torus>
      </Float>
    </group>
  );
}

/** Soft volumetric motes drifting around the core. */
export function DataMotes({ count = 320 }: { count?: number }) {
  const points = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 6;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = (Math.random() - 0.5) * 9;
      arr[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    if (points.current) {
      points.current.rotation.y += delta * 0.04;
      const m = points.current.material as THREE.PointsMaterial;
      m.opacity = 0.45 + Math.sin(state.clock.elapsedTime * 0.8) * 0.15;
    }
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
          count={count}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.045}
        color="#ff9aa2"
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}
