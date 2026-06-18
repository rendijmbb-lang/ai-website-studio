'use client';

import { Reveal } from '../ui/Reveal';

export function FinalCTA() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-5xl px-5">
        <div className="relative overflow-hidden rounded-[2.5rem] glass-red px-6 py-16 text-center sm:px-16 sm:py-24">
          {/* Glow accents */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-blood-600/30 blur-[90px]" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-blood-500/20 blur-[100px]" />
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-20 mask-fade-b" />

          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium uppercase tracking-[0.25em] text-blood-200">
              Limited enrollment
            </span>
          </Reveal>

          <Reveal delay={0.05}>
            <h2 className="relative mx-auto mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tightest text-balance sm:text-6xl">
              Start Building Premium{' '}
              <span className="text-gradient-red">AI Websites</span> Today
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="relative mx-auto mt-5 max-w-xl text-base text-white/65 sm:text-lg">
              Join the #1 AI website design studio and turn world-class 3D web
              design into your most valuable skill.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-4">
              <a
                href="#pricing"
                className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-blood-500 to-blood-700 px-9 py-4 text-base font-semibold btn-glow transition-transform duration-300 hover:scale-[1.05]"
              >
                <span className="relative z-10">Enroll Now</span>
                <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover:translate-x-0" />
              </a>
              <a
                href="#portfolio"
                className="rounded-xl glass px-9 py-4 text-base font-semibold text-white/90 transition-colors hover:bg-white/10"
              >
                Explore Portfolio
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="relative mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/50">
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blood-400" /> 30-day guarantee
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blood-400" /> Lifetime access
              </span>
              <span className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-blood-400" /> 98% satisfaction
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
