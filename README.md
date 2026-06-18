# AI MODEL STUDIO

A world-class, futuristic **3D AI agency landing page** built to feel like a
$50,000 premium website — cinematic dark-red & black theme, real-time WebGL,
glassmorphism UI and 60 FPS motion.

> **Tagline:** Build Stunning AI-Powered 3D Websites Without Coding

## ✨ Highlights

- **Real-time 3D hero** — a procedural, self-contained "AI entity" centerpiece
  (glowing distorted core, faceted energy shell, holographic orbiting rings and
  drifting data motes) rendered with React Three Fiber. Mouse-tracking, idle
  sway, floating animation and additive bloom — no external model assets to
  download or break.
- **Cinematic atmosphere** — animated red gradient, drifting volumetric fog,
  ambient light streaks and a faint grid, all pure CSS (zero main-thread cost).
- **Premium sections** — Hero, tech marquee, "Why Learn", student testimonials
  (glassmorphism), interactive 3D tilt portfolio, glowing pricing tiers and a
  final CTA.
- **Motion** — Framer Motion scroll reveals, staggered grids, magnetic hovers
  and a scroll-progress bar. Fully respects `prefers-reduced-motion`.
- **Responsive** — mobile, tablet and desktop layouts with an animated mobile
  menu.
- **SEO ready** — full metadata, Open Graph, robots and sitemap routes.

## 🧱 Tech Stack

- [Next.js 14](https://nextjs.org/) (App Router) + TypeScript
- [Tailwind CSS](https://tailwindcss.com/)
- [Three.js](https://threejs.org/) · [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) · [@react-three/drei](https://github.com/pmndrs/drei)
- [Framer Motion](https://www.framer.com/motion/) · [GSAP](https://gsap.com/)

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

## 📁 Structure

```
app/
  layout.tsx        # fonts, metadata, SEO
  page.tsx          # section composition
  globals.css       # theme tokens, glass/utility layers
  robots.ts · sitemap.ts · icon.svg
components/
  Background.tsx     # CSS cinematic atmosphere
  Navbar.tsx · Footer.tsx · Marquee.tsx
  Hero.tsx           # hero + holographic overlay panels
  three/             # HeroScene (Canvas) + AICore (3D centerpiece)
  sections/          # WhyLearn, Testimonials, Portfolio, Pricing, FinalCTA
  ui/                # Reveal, SectionHeading, ScrollProgress
```

## 🎨 Customizing the hero centerpiece

The 3D centerpiece is fully procedural and lives in
`components/three/AICore.tsx`. To swap in a custom GLB character model, load it
with `useGLTF` from `@react-three/drei` inside `HeroScene` and keep the existing
lighting, rings and motes for the surrounding atmosphere.

---

Crafted with cinematic precision — Tesla × Apple × SpaceX energy for a luxury
AI agency.
