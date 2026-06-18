"use client";

import { motion } from "framer-motion";
import { stats } from "@/lib/content";
import Counter from "./ui/Counter";

export default function Stats() {
  return (
    <section className="relative section-padding !py-14">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="glass-strong grid grid-cols-2 gap-px overflow-hidden rounded-3xl shadow-card lg:grid-cols-4"
        >
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="group relative flex flex-col items-center gap-2 px-6 py-10 text-center transition-colors hover:bg-white/[0.03]"
            >
              {/* Divider accent */}
              {i > 0 && (
                <span className="absolute left-0 top-1/2 hidden h-12 w-px -translate-y-1/2 bg-white/10 lg:block" />
              )}
              <span className="font-display text-3xl font-bold text-gradient-neon sm:text-4xl md:text-5xl">
                <Counter
                  to={stat.value}
                  decimals={"decimals" in stat ? stat.decimals : 0}
                  prefix={"prefix" in stat ? stat.prefix : ""}
                  suffix={stat.suffix}
                />
              </span>
              <span className="text-sm font-medium uppercase tracking-wider text-white/55">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
