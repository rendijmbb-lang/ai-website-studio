'use client';

import { motion } from 'framer-motion';
import { SectionHeading } from '../ui/SectionHeading';
import { RevealGroup, itemVariants } from '../ui/Reveal';

const tiers = [
  {
    name: 'Starter',
    price: '$49',
    period: '/ one-time',
    tagline: 'For curious beginners',
    features: [
      'Core AI website design course',
      '10+ premium templates',
      'No-code workflow basics',
      'Community access',
      'Lifetime updates',
    ],
    featured: false,
  },
  {
    name: 'Professional',
    price: '$149',
    period: '/ one-time',
    tagline: 'For serious freelancers',
    features: [
      'Everything in Starter',
      'Advanced 3D & motion modules',
      '50+ cinematic templates',
      'Client-closing portfolio kit',
      'Live monthly workshops',
      'Priority support',
    ],
    featured: true,
  },
  {
    name: 'Agency',
    price: '$399',
    period: '/ one-time',
    tagline: 'For studios & teams',
    features: [
      'Everything in Professional',
      'Team licenses (up to 5 seats)',
      'White-label asset library',
      'Sales & pricing playbooks',
      '1:1 strategy call',
      'Dedicated success manager',
    ],
    featured: false,
  },
];

function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-4 w-4 shrink-0 text-blood-400">
      <path
        d="M5 10.5l3 3 7-7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5">
        <SectionHeading
          eyebrow="Pricing"
          title={
            <>
              Invest once. <span className="text-gradient-red">Earn for life.</span>
            </>
          }
          subtitle="Choose the path that matches your ambition. Every plan includes lifetime access and free updates."
        />

        <RevealGroup className="mt-16 grid items-stretch gap-6 lg:grid-cols-3" stagger={0.1}>
          {tiers.map((tier) => (
            <motion.div
              key={tier.name}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              className={`relative flex flex-col rounded-3xl p-8 ${
                tier.featured
                  ? 'glass-red btn-glow ring-1 ring-blood-400/40 lg:-mt-4 lg:mb-4'
                  : 'glass'
              }`}
            >
              {tier.featured && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-blood-500 to-blood-700 px-4 py-1 text-xs font-semibold btn-glow">
                  Most Popular
                </span>
              )}

              <div className="text-sm font-semibold uppercase tracking-wider text-blood-300">
                {tier.name}
              </div>
              <p className="mt-1 text-sm text-white/50">{tier.tagline}</p>

              <div className="mt-6 flex items-end gap-1">
                <span className="font-display text-5xl font-extrabold tracking-tightest">
                  {tier.price}
                </span>
                <span className="mb-1.5 text-sm text-white/45">{tier.period}</span>
              </div>

              <ul className="mt-8 flex-1 space-y-3.5">
                {tier.features.map((f) => (
                  <li key={f} className="flex gap-3 text-sm text-white/70">
                    <Check />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`mt-8 block rounded-xl px-6 py-3.5 text-center text-sm font-semibold transition-transform duration-300 hover:scale-[1.03] ${
                  tier.featured
                    ? 'bg-gradient-to-r from-blood-500 to-blood-700 btn-glow'
                    : 'glass hover:bg-white/10'
                }`}
              >
                {tier.featured ? 'Enroll Now' : 'Choose ' + tier.name}
              </a>
            </motion.div>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
