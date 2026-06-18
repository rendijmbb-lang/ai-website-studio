"use client";

import { motion } from "framer-motion";
import AvatarCanvas from "./scene/AvatarCanvas";
import Icon from "./ui/Icon";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center pt-28 section-padding"
    >
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-8">
        {/* Left: copy */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-6"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium tracking-wide text-purple-100/90 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            New 2026 cohort — AI &amp; 3D Web Design
          </motion.span>

          <motion.h1
            variants={item}
            className="font-display text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
          >
            <span className="text-gradient">Master AI Website Design</span>{" "}
            <span className="block text-gradient-neon">
              &amp; Build Premium 3D Websites
            </span>
          </motion.h1>

          <motion.p
            variants={item}
            className="max-w-xl text-base leading-relaxed text-white/65 sm:text-lg"
          >
            Learn how to create stunning AI-generated websites with realistic 3D
            visuals and sell your services online.
          </motion.p>

          <motion.div variants={item} className="flex flex-wrap items-center gap-4">
            <a href="#pricing" className="btn-primary group">
              Start Learning
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <a href="#projects" className="btn-secondary group">
              <Icon name="play" className="h-4 w-4 text-neon-violet" />
              Watch Demo
            </a>
          </motion.div>

          <motion.div
            variants={item}
            className="mt-2 flex items-center gap-4 text-sm text-white/55"
          >
            <div className="flex -space-x-2.5">
              {["from-fuchsia-500 to-purple-600", "from-blue-500 to-cyan-500", "from-violet-500 to-indigo-600", "from-purple-500 to-blue-600"].map(
                (g, i) => (
                  <span
                    key={i}
                    className={`h-8 w-8 rounded-full border-2 border-ink-950 bg-gradient-to-br ${g}`}
                  />
                ),
              )}
            </div>
            <span>
              Joined by <span className="font-semibold text-white">5,000+</span>{" "}
              designers worldwide
            </span>
          </motion.div>
        </motion.div>

        {/* Right: 3D avatar */}
        <div className="relative flex items-center justify-center">
          <AvatarCanvas />
        </div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 lg:flex"
      >
        <span className="text-[0.7rem] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/20 p-1">
          <motion.span
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="h-1.5 w-1.5 rounded-full bg-white/70"
          />
        </span>
      </motion.div>
    </section>
  );
}
