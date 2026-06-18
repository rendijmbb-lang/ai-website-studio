'use client';

import { useRef, Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { AICore, DataMotes } from './AICore';

/**
 * R3F canvas for the hero. Kept light: a single core, motes and a few lights.
 * Pointer is tracked via a ref so re-renders never fire on mouse move.
 */
export function HeroScene() {
  const pointer = useRef({ x: 0, y: 0 });
  const [dpr, setDpr] = useState<[number, number]>([1, 1.5]);

  useEffect(() => {
    // Cap pixel ratio on weaker / high-density devices to protect frame rate.
    const ratio = window.devicePixelRatio || 1;
    setDpr([1, Math.min(ratio, 1.8)]);

    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  return (
    <Canvas
      dpr={dpr}
      camera={{ position: [0, 0, 8], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      className="!absolute inset-0"
      aria-hidden
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.35} />
        <pointLight position={[5, 5, 5]} intensity={120} color="#ff5c69" distance={30} />
        <pointLight position={[-6, -3, 2]} intensity={90} color="#e60b27" distance={28} />
        <pointLight position={[0, 2, 6]} intensity={40} color="#ffffff" distance={20} />
        <AICore pointer={pointer} />
        <DataMotes />
      </Suspense>
    </Canvas>
  );
}

export default HeroScene;
