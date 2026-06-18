const items = [
  'NEXT.JS',
  'THREE.JS',
  'REACT THREE FIBER',
  'FRAMER MOTION',
  'GSAP',
  'WEBGL',
  'TYPESCRIPT',
  'TAILWIND',
];

export function Marquee() {
  return (
    <div className="relative overflow-hidden border-y border-white/10 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex w-max animate-marquee gap-12 pr-12">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="flex items-center gap-12 font-display text-lg font-bold tracking-wider text-white/30"
          >
            {item}
            <span className="h-1.5 w-1.5 rounded-full bg-blood-500/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
