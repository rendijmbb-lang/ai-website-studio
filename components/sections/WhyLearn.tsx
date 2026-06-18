'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { RevealGroup, itemVariants } from '../ui/Reveal';

const cards = [
  {
    title: 'No Coding Required',
    body: 'Design AAA-quality, interactive 3D websites with AI-assisted tools. Skip the syntax — focus on the vision.',
    icon: (
      <path d="M8 9l-3 3 3 3M16 9l3 3-3 3M13 6l-2 12" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Create Premium Websites',
    body: 'Ship cinematic experiences with glassmorphism, motion and real-time 3D that look like a $50K agency build.',
    icon: (
      <>
        <rect x="3.5" y="4.5" width="17" height="13" rx="2" />
        <path d="M3.5 9h17M8 21h8M12 17.5V21" strokeLinecap="round" />
      </>
    ),
  },
  {
    title: 'Sell Services Worldwide',
    body: 'Package your skills into a global offer. Land freelance clients, agencies and recurring retainers anywhere.',
    icon: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <path d="M3.5 12h17M12 3.5c2.5 2.3 3.8 5.3 3.8 8.5s-1.3 6.2-3.8 8.5c-2.5-2.3-3.8-5.3-3.8-8.5s1.3-6.2 3.8-8.5z" />
      </>
    ),
  },
];

export function WhyLearn() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Why Learn AI Website Design"
          title={
            <>
              The fastest path to a{' '}
              <span className="text-gradient-red">premium web career</span>
            </>
          }
          subtitle="Everything you need to design, build and sell world-class AI-powered websites — without writing a single line of code."
        />

        <RevealGroup className="mt-16 grid gap-6 md:grid-cols-3">
          {cards.map((c) => (
            <motion.article
              key={c.title}
              variants={itemVariants}
              className="group relative overflow-hidden rounded-3xl glass p-8 transition-all duration-500 hover:-translate-y-2 hover:border-blood-400/30"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blood-600/10 blur-2xl transition-opacity duration-500 group-hover:bg-blood-500/25" />
              <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blood-600/30 to-blood-900/20 ring-1 ring-blood-400/20">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  className="h-7 w-7 text-blood-300"
                >
                  {c.icon}
                </svg>
              </div>
              <h3 className="relative mt-6 font-display text-xl font-bold">{c.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-white/55">
                {c.body}
              </p>
              <div className="relative mt-6 h-px w-full ring-divider opacity-60" />
              <span className="relative mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-blood-300">
                Learn more
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </span>
            </motion.article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
