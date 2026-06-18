const groups = [
  {
    title: 'Studio',
    links: ['Home', 'Portfolio', 'Services', 'Pricing'],
  },
  {
    title: 'Resources',
    links: ['Testimonials', 'Templates', 'Blog', 'Support'],
  },
  {
    title: 'Company',
    links: ['About', 'Careers', 'Contact', 'Privacy'],
  },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-14">
      <div className="mx-auto max-w-7xl px-5">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <a href="#home" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-blood-500 to-blood-800 text-sm font-black">
                AI
              </span>
              <span className="font-display text-sm font-bold tracking-tight">
                MODEL<span className="text-blood-400"> STUDIO</span>
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
              Build stunning AI-powered 3D websites without coding. The #1 studio
              for the next generation of premium web designers.
            </p>
            <div className="mt-5 flex gap-3">
              {['X', 'in', '◎', '▶'].map((s, i) => (
                <a
                  key={i}
                  href="#contact"
                  aria-label={`Social link ${i + 1}`}
                  className="flex h-9 w-9 items-center justify-center rounded-lg glass text-sm text-white/70 transition-colors hover:bg-blood-600/20 hover:text-white"
                >
                  {s}
                </a>
              ))}
            </div>
          </div>

          {groups.map((g) => (
            <div key={g.title}>
              <h4 className="text-sm font-semibold text-white">{g.title}</h4>
              <ul className="mt-4 space-y-3">
                {g.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#home"
                      className="text-sm text-white/50 transition-colors hover:text-blood-300"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row">
          <p>© {new Date().getFullYear()} AI MODEL STUDIO. All rights reserved.</p>
          <p className="flex items-center gap-2">
            Crafted with cinematic precision
            <span className="h-1.5 w-1.5 animate-pulse-glow rounded-full bg-blood-400" />
          </p>
        </div>
      </div>
    </footer>
  );
}
