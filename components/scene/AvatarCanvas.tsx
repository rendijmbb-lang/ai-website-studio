"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";

// 3D scene is loaded only on the client to keep the initial bundle light
// and avoid any SSR/WebGL mismatch.
const AvatarScene = dynamic(() => import("./AvatarScene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center">
      <div className="h-32 w-32 animate-pulse-glow rounded-full bg-neon-violet/30 blur-2xl" />
    </div>
  ),
});

export default function AvatarCanvas() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="relative aspect-square w-full max-w-[34rem]"
    >
      {/* Soft neon glow base / shadow */}
      <div className="absolute left-1/2 top-1/2 h-3/4 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-neon-violet/25 blur-[90px]" />
      <div className="absolute bottom-6 left-1/2 h-10 w-1/2 -translate-x-1/2 rounded-[50%] bg-black/60 blur-2xl" />
      <AvatarScene />
    </motion.div>
  );
}
