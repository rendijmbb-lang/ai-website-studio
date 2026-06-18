'use client';

import dynamic from 'next/dynamic';
import { motion, useReducedMotion } from 'framer-motion';

// 3D canvas loads client-only to avoid SSR/window issues and keep TTFB fast.
const HeroScene = dynamic(() => import('./three/HeroScene'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 grid place-items-center">
      <div className="h-44 w-44 animate-pulse-glow rounded-full bg-blood-600/30 blur-3xl" />
    </div>
  ),
});

const stats = [
  { value: '3,000+', label: 'Students' },
  { value: '500+', label: 'Websites Created' },
  { value: '98%', label: 'Satisfaction' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] as const },
  }),
};

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-28 pb-16 lg:pt-24"
    >
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-5 lg:grid-cols-2 lg:gap-6">
        {/* LEFT CONTENT */}
        <div className="relative z-10 max-w-xl">
          <motion.div
            custom={0}
            variants={fadeUp}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="inline-flex items-center gap-2 rounded-full glass-red px-4 py-1.5 text-xs font-medium tracking-wide text-blood-200"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-blood-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-blood-400" />
            </span>
            #1 AI WEBSITE DESIGN STUDIO
          </motion.div>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="mt-6 font-display text-5xl font-extrabold leading-[0.95] tracking-tightest sm:text-6xl lg:text-7xl"
          >
            <span className="block text-gradient-red">BUILD</span>
            <span className="block text-gradient-red">STUNNING</span>
            <span className="block text-white">3D WEBSITES</span>
            <span className="block text-blood-400">WITH AI</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="mt-6 max-w-md text-base leading-relaxed text-white/65 sm:text-lg"
          >
            Create premium interactive websites using AI tools. No coding
            experience required — perfect for freelancers, creators, agencies and
            digital entrepreneurs.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="mt-8 flex flex-wrap items-center gap-4"
          >
            <a
              href="#pricing"
              className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-blood-500 to-blood-700 px-7 py-3.5 text-sm font-semibold btn-glow transition-transform duration-300 hover:scale-[1.04]"
            >
              <span className="relative z-10">Join The Class</span>
              <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
            </a>
            <a
              href="#portfolio"
              className="rounded-xl glass px-7 py-3.5 text-sm font-semibold text-white/90 transition-colors hover:bg-white/10"
            >
              View Portfolio
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            custom={4}
            variants={fadeUp}
            initial={reduce ? false : 'hidden'}
            animate="show"
            className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-7"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <div className="font-display text-2xl font-bold text-gradient-red sm:text-3xl">
                  {s.value}
                </div>
                <div className="mt-1 text-xs uppercase tracking-wider text-white/45">
                  {s.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* RIGHT 3D CONTENT */}
        <div className="relative h-[58vh] min-h-[420px] w-full lg:h-[78vh]">
          <HeroScene />

          {/* Floating holographic UI panels overlaid on the 3D scene */}
          <motion.div
            initial={reduce ? false : { opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="absolute left-2 top-[14%] hidden w-40 rounded-2xl glass-red p-3 animate-float-y sm:block"
          >
            <div className="text-[10px] uppercase tracking-wider text-blood-200/70">
              AI Render Engine
            </div>
            <div className="mt-1 font-display text-lg font-bold">60 FPS</div>
            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-blood-400 to-blood-600" />
            </div>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="absolute bottom-[12%] right-2 hidden w-44 rounded-2xl glass p-3 animate-float-y sm:block"
            style={{ animationDelay: '-3s' }}
          >
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blood-600/30 text-blood-300">
                ✶
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-wider text-white/50">
                  Neural Output
                </div>
                <div className="font-display text-sm font-bold">Generating…</div>
              </div>
            </div>
            <div className="mt-2 flex gap-1">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className="h-6 flex-1 rounded-sm bg-gradient-to-t from-blood-700/40 to-blood-400/80 animate-pulse-glow"
                  style={{ animationDelay: `${i * 0.2}s` }}
                />
              ))}
            </div>
          </motion.div>

          {/* Ambient halo behind the canvas */}
          <div className="absolute left-1/2 top-1/2 -z-10 h-[60%] w-[60%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blood-600/20 blur-[100px]" />
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/40 lg:flex">
        <span className="text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <span className="flex h-9 w-5 justify-center rounded-full border border-white/20 p-1">
          <span className="h-2 w-1 animate-bounce rounded-full bg-blood-400" />
        </span>
      </div>
    </section>
  );
}
