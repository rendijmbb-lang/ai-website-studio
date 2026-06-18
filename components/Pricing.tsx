"use client";

import { motion } from "framer-motion";
import { pricingFeatures } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

export default function Pricing() {
  return (
    <section id="pricing" className="relative section-padding">
      <div className="container-x flex flex-col gap-14">
        <SectionHeading
          eyebrow="Pricing"
          title="One Premium Course. Lifetime Value."
          subtitle="Everything you need to master AI 3D web design and start selling — in a single plan."
        />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-lg"
        >
          {/* Outer glow */}
          <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-neon-violet/50 via-neon-blue/40 to-neon-cyan/40 opacity-60 blur-2xl" />

          <div className="relative overflow-hidden rounded-[2rem] glass-strong p-8 shadow-card sm:p-10">
            {/* Shimmer top accent */}
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/60 to-transparent"
            />

            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-purple-200/80">
                  Premium Course
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white">
                  AI 3D Web Design Mastery
                </h3>
              </div>
              <span className="rounded-full border border-neon-violet/30 bg-neon-violet/10 px-3 py-1 text-xs font-semibold text-purple-200">
                Best Value
              </span>
            </div>

            <div className="mt-8 flex items-end gap-2">
              <span className="font-display text-5xl font-bold text-gradient-neon">
                Rp99.000
              </span>
              <span className="mb-1.5 text-sm text-white/45 line-through">
                Rp499.000
              </span>
            </div>
            <p className="mt-2 text-sm text-white/55">
              One-time payment · No subscription · Instant access
            </p>

            <ul className="mt-8 grid gap-3.5">
              {pricingFeatures.map((feature) => (
                <li key={feature} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-gradient-to-br from-neon-violet to-neon-blue text-white">
                    <Icon name="check" className="h-3.5 w-3.5" />
                  </span>
                  <span className="text-sm text-white/80">{feature}</span>
                </li>
              ))}
            </ul>

            <a href="#top" className="btn-primary group mt-9 w-full py-4 text-base">
              Enroll Now
              <Icon
                name="arrow"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>
            <p className="mt-4 text-center text-xs text-white/40">
              30-day money-back guarantee · Secure checkout
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
