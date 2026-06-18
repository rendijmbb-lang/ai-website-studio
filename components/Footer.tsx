"use client";

const socials = [
  { label: "X", href: "#" },
  { label: "IG", href: "#" },
  { label: "in", href: "#" },
  { label: "YT", href: "#" },
];

const footerLinks = [
  {
    title: "Course",
    links: ["Curriculum", "Projects", "Pricing", "Reviews"],
  },
  {
    title: "Company",
    links: ["About", "Careers", "Blog", "Affiliates"],
  },
  {
    title: "Support",
    links: ["Help Center", "Community", "Contact", "Status"],
  },
];

export default function Footer() {
  return (
    <footer className="relative mt-10 border-t border-white/10 bg-ink-950/60 backdrop-blur-xl">
      <div className="container-x section-padding !py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_2fr]">
          {/* Brand + contact */}
          <div className="flex flex-col gap-5">
            <a href="#top" className="flex items-center gap-2.5">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-neon-violet to-neon-blue shadow-glow">
                <span className="font-display text-sm font-bold text-white">AI</span>
              </span>
              <span className="font-display text-base font-semibold tracking-tight">
                Studio<span className="text-neon-violet">.</span>Academy
              </span>
            </a>
            <p className="max-w-sm text-sm leading-relaxed text-white/55">
              The premium academy for AI-powered 3D website design. Learn, build,
              and sell stunning web experiences.
            </p>
            <div className="flex flex-col gap-1 text-sm text-white/55">
              <a
                href="mailto:hello@studio.academy"
                className="transition-colors hover:text-white"
              >
                hello@studio.academy
              </a>
              <span>Remote · Worldwide</span>
            </div>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/5 text-sm font-semibold text-white/70 transition-all hover:border-white/30 hover:text-white"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {footerLinks.map((col) => (
              <div key={col.title} className="flex flex-col gap-4">
                <h4 className="text-sm font-semibold text-white">{col.title}</h4>
                <ul className="flex flex-col gap-2.5">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-white/55 transition-colors hover:text-white"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Studio.Academy. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-white">
              Privacy
            </a>
            <a href="#" className="transition-colors hover:text-white">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
