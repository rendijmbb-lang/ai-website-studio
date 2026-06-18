# AI Website Design Academy

A premium, futuristic 3D landing page for an AI Website Design Academy. Dark
luxury theme with cinematic lighting, glassmorphism UI, neon purple/blue
accents, and a realistic interactive 3D holographic AI avatar.

## ✨ Highlights

- **Realistic 3D hero** — holographic AI core built with React Three Fiber:
  360° rotation, breathing animation, mouse-follow tilt, neon glow, dynamic
  lighting, orbiting rings, and floating particles.
- **Cinematic background** — animated particles, gradient mesh, floating neon
  circles, depth grid, and smooth cursor-driven parallax.
- **Conversion-focused sections** — Hero, Stats (animated counters), Top
  Students (3D tilt cards), Featured Projects (masonry grid), Course Modules,
  auto-scrolling Testimonials, Pricing, and Footer.
- **Buttery animations** — Framer Motion scroll-reveals, floating effects, and
  hover micro-interactions tuned for 60 FPS with no jitter.
- **Fully responsive** — desktop, tablet, and mobile, with a mobile nav.
- **Performance & SEO** — client-only 3D code-splitting, Open Graph metadata,
  robots.txt, sitemap, and `prefers-reduced-motion` support.

## 🧱 Tech Stack

- [Next.js](https://nextjs.org/) (App Router) + React 19 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Three.js](https://threejs.org/) via
  [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) +
  [drei](https://github.com/pmndrs/drei)
- [GSAP](https://gsap.com/) (available for advanced timelines)

## 🚀 Getting Started

```bash
npm install
npm run dev     # http://localhost:3000
```

Build and run in production:

```bash
npm run build
npm run start
```

## 📁 Structure

```
app/
  layout.tsx        # Fonts, SEO metadata, viewport
  page.tsx          # Section composition
  globals.css       # Tailwind layers + design utilities
  robots.ts         # SEO
  sitemap.ts        # SEO
components/
  Background.tsx     Navbar.tsx      Hero.tsx
  Stats.tsx          TopStudents.tsx FeaturedProjects.tsx
  CourseModules.tsx  Testimonials.tsx Pricing.tsx  Footer.tsx
  scene/             # React Three Fiber 3D avatar (client-only)
  ui/                # Reusable bits: SectionHeading, Icon, Counter, TiltCard
lib/
  content.ts         # Centralized copy & data
```
