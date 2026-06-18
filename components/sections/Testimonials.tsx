'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { RevealGroup, itemVariants } from '../ui/Reveal';

const testimonials = [
  {
    name: 'Sofia Marchetti',
    role: 'Freelance Designer · Milan',
    initials: 'SM',
    quote:
      'I landed three €4k clients in my first month. The 3D hero sections alone make my proposals impossible to ignore.',
    result: '+€12k / mo',
  },
  {
    name: 'Daniel Okoro',
    role: 'Agency Founder · Lagos',
    initials: 'DO',
    quote:
      'We replaced our entire dev pipeline for landing pages. What took two weeks now ships in two days.',
    result: '7× faster',
  },
  {
    name: 'Mei Lin',
    role: 'Creator · Singapore',
    initials: 'ML',
    quote:
      'No coding background at all. I now sell premium website packages worldwide and I am fully booked.',
    result: 'Fully booked',
  },
  {
    name: 'Lucas Bauer',
    role: 'Indie Hacker · Berlin',
    initials: 'LB',
    quote:
      'My conversion rate doubled after rebuilding with these cinematic 3D layouts. Clients think I have a full team.',
    result: '2× conversions',
  },
  {
    name: 'Priya Nair',
    role: 'Web Studio Owner · Dubai',
    initials: 'PN',
    quote:
      'The pricing module and motion system are gold. My studio now competes with €50k agencies.',
    result: '+38 clients',
  },
  {
    name: 'Marco Silva',
    role: 'Digital Entrepreneur · São Paulo',
    initials: 'MS',
    quote:
      'Best investment I made this year. The portfolio templates closed deals before I even finished the call.',
    result: '320% ROI',
  },
];

function Stars() {
  return (
    <div className="flex gap-0.5 text-blood-400">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} viewBox="0 0 20 20" className="h-4 w-4 fill-current">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 15l-5.2 2.6 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section id="testimonials" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Student Results"
          title={
            <>
              Real people. <span className="text-gradient-red">Real revenue.</span>
            </>
          }
          subtitle="Join 3,000+ students who turned AI website design into a premium income stream."
        />

        <RevealGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
          {testimonials.map((t) => (
            <motion.figure
              key={t.name}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 22 }}
              className="group relative flex flex-col rounded-3xl glass p-7"
            >
              <div className="absolute right-6 top-6 rounded-full glass-red px-3 py-1 text-xs font-semibold text-blood-200">
                {t.result}
              </div>
              <Stars />
              <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/75">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-blood-500 to-blood-800 text-sm font-bold ring-1 ring-white/10">
                  {t.initials}
                </div>
                <div>
                  <div className="text-sm font-semibold">{t.name}</div>
                  <div className="text-xs text-white/45">{t.role}</div>
                </div>
              </figcaption>
              <div className="pointer-events-none absolute inset-0 rounded-3xl opacity-0 ring-1 ring-blood-400/30 transition-opacity duration-500 group-hover:opacity-100" />
            </motion.figure>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
