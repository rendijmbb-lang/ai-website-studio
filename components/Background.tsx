'use client';

/**
 * Fixed cinematic atmosphere behind all content: animated red gradient,
 * drifting fog blobs, ambient light streaks and a faint grid. Pure CSS so it
 * costs almost nothing and never blocks the main thread.
 */
export function Background() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,#43020c_0%,#0a0204_45%,#050103_100%)]" />

      {/* Drifting volumetric fog */}
      <div className="absolute -left-1/4 top-0 h-[70vh] w-[70vh] rounded-full bg-blood-700/30 blur-[120px] animate-fog-drift" />
      <div
        className="absolute right-[-10%] top-1/3 h-[60vh] w-[60vh] rounded-full bg-blood-600/20 blur-[140px] animate-fog-drift"
        style={{ animationDelay: '-8s', animationDuration: '32s' }}
      />
      <div
        className="absolute bottom-[-15%] left-1/3 h-[55vh] w-[55vh] rounded-full bg-blood-900/40 blur-[120px] animate-fog-drift"
        style={{ animationDelay: '-16s', animationDuration: '30s' }}
      />

      {/* Ambient light streaks */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute left-0 top-[22%] h-px w-1/2 ring-divider animate-streak" />
        <div
          className="absolute left-0 top-[58%] h-px w-2/3 ring-divider animate-streak"
          style={{ animationDelay: '-4s', animationDuration: '12s' }}
        />
        <div
          className="absolute left-0 top-[80%] h-px w-1/3 ring-divider animate-streak"
          style={{ animationDelay: '-7s', animationDuration: '10s' }}
        />
      </div>

      {/* Faint grid + vignette */}
      <div className="absolute inset-0 bg-grid opacity-40 mask-fade-b" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_55%,#050103_100%)]" />
      {/* Film grain via layered noise-free subtle scanlines */}
      <div className="absolute inset-0 opacity-[0.025] [background-image:repeating-linear-gradient(0deg,#fff_0,#fff_1px,transparent_1px,transparent_3px)]" />
    </div>
  );
}
