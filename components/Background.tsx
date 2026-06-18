"use client";

import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

type Particle = {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
};

export default function Background() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  // Smooth, spring-based parallax to avoid jitter
  const springX = useSpring(mouseX, { stiffness: 40, damping: 20, mass: 0.6 });
  const springY = useSpring(mouseY, { stiffness: 40, damping: 20, mass: 0.6 });

  const layer1X = useTransform(springX, [0, 1], [-24, 24]);
  const layer1Y = useTransform(springY, [0, 1], [-24, 24]);
  const layer2X = useTransform(springX, [0, 1], [18, -18]);
  const layer2Y = useTransform(springY, [0, 1], [18, -18]);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      mouseX.set(e.clientX / window.innerWidth);
      mouseY.set(e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, [mouseX, mouseY]);

  // Deterministic particles generated once (avoids hydration mismatch on re-render)
  const particles = useMemo<Particle[]>(() => {
    let seed = 7;
    const rand = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    return Array.from({ length: 26 }, (_, i) => ({
      id: i,
      x: rand() * 100,
      y: rand() * 100,
      size: rand() * 3 + 1,
      duration: rand() * 14 + 10,
      delay: rand() * 8,
    }));
  }, []);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient mesh */}
      <div className="absolute inset-0 bg-mesh-1 opacity-70" />
      <div className="absolute inset-0 bg-ink-950/40" />

      {/* Parallax neon circles */}
      <motion.div
        style={{ x: layer1X, y: layer1Y }}
        className="absolute -left-32 top-10 h-[34rem] w-[34rem] rounded-full bg-neon-violet/20 blur-[120px] animate-pulse-glow"
      />
      <motion.div
        style={{ x: layer2X, y: layer2Y }}
        className="absolute -right-32 top-1/3 h-[30rem] w-[30rem] rounded-full bg-neon-blue/20 blur-[120px] animate-pulse-glow"
      />
      <motion.div
        style={{ x: layer1X, y: layer2Y }}
        className="absolute bottom-0 left-1/3 h-[26rem] w-[26rem] rounded-full bg-fuchsia-600/10 blur-[120px]"
      />

      {/* Floating neon ring outlines */}
      <motion.div
        style={{ x: layer2X, y: layer1Y }}
        className="absolute right-[12%] top-[18%] h-40 w-40 rounded-full border border-purple-400/20"
      />
      <motion.div
        style={{ x: layer1X, y: layer2Y }}
        className="absolute left-[10%] top-[55%] h-28 w-28 rounded-full border border-blue-400/15"
      />

      {/* Subtle grid for depth */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage:
            "radial-gradient(circle at 50% 30%, black, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 30%, black, transparent 75%)",
        }}
      />

      {/* Floating particles */}
      {mounted &&
        particles.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full bg-white"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              filter: "drop-shadow(0 0 6px rgba(168,85,247,0.8))",
            }}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, 0.7, 0],
              y: [0, -40, 0],
            }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}

      {/* Top vignette / glass reflection */}
      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/[0.04] to-transparent" />
    </div>
  );
}
