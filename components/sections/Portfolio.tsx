'use client';

import { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { RevealGroup, itemVariants } from '../ui/Reveal';

type Project = {
  title: string;
  category: string;
  gradient: string;
  span?: string;
};

const projects: Project[] = [
  { title: 'NOVA — AI SaaS Platform', category: 'Product · 3D Hero', gradient: 'from-blood-500/40 via-blood-800/30 to-ink-900', span: 'lg:col-span-2 lg:row-span-2' },
  { title: 'AURUM — Luxury Fashion', category: 'E-commerce', gradient: 'from-blood-600/40 via-ink-800 to-ink-900' },
  { title: 'VERTEX — Crypto Exchange', category: 'Fintech', gradient: 'from-blood-700/40 via-ink-800 to-ink-900' },
  { title: 'ORBIT — Space Startup', category: 'Landing · WebGL', gradient: 'from-blood-500/30 via-blood-900/30 to-ink-900' },
  { title: 'PULSE — Music Festival', category: 'Event · Interactive', gradient: 'from-blood-600/40 via-ink-900 to-ink-900' },
];

function TiltCard({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 200, damping: 20 });

  const glare = useMotionTemplate`radial-gradient(circle at ${x}px ${y}px, rgba(255,92,105,0.35), transparent 60%)`;

  function handleMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    x.set(px);
    y.set(py);
    rotateY.set(((px / rect.width) - 0.5) * 12);
    rotateX.set(-((py / rect.height) - 0.5) * 12);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      variants={itemVariants}
      className={`group perspective-1000 ${project.span ?? ''}`}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{ rotateX, rotateY }}
        className="preserve-3d relative h-full min-h-[220px] overflow-hidden rounded-3xl glass transition-shadow duration-500 hover:shadow-[0_30px_80px_-20px_rgba(230,11,39,0.5)]"
      >
        {/* Visual layer */}
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
        <div className="absolute inset-0 bg-grid opacity-30" />
        <motion.div className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" style={{ background: glare }} />

        {/* Mock browser chrome */}
        <div className="absolute inset-x-5 top-5 flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-blood-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>

        {/* Floating preview tile */}
        <div className="absolute left-1/2 top-1/2 h-24 w-32 -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white/5 ring-1 ring-white/10 backdrop-blur-sm transition-transform duration-500 group-hover:scale-110" style={{ transform: 'translateZ(40px)' }} />

        {/* Caption */}
        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink-950/90 to-transparent p-6">
          <div>
            <div className="text-xs uppercase tracking-wider text-blood-300">{project.category}</div>
            <h3 className="mt-1 font-display text-lg font-bold leading-tight">{project.title}</h3>
          </div>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full glass-red text-blood-200 transition-transform duration-300 group-hover:rotate-45">
            ↗
          </span>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function Portfolio() {
  return (
    <section id="portfolio" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Portfolio Showcase"
          title={
            <>
              Work that looks like a{' '}
              <span className="text-gradient-red">$50,000 build</span>
            </>
          }
          subtitle="A glimpse of the interactive, cinematic websites our students and studio ship every week."
        />

        <RevealGroup
          className="mt-16 grid auto-rows-[220px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.09}
        >
          {projects.map((p) => (
            <TiltCard key={p.title} project={p} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
