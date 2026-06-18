"use client";

import { motion } from "framer-motion";
import { modules } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

type IconName = "sparkles" | "terminal" | "cube" | "bolt" | "layout" | "rocket";

export default function CourseModules() {
  return (
    <section id="modules" className="relative section-padding">
      <div className="container-x flex flex-col gap-14">
        <SectionHeading
          eyebrow="Curriculum"
          title="Six Modules to Mastery"
          subtitle="A complete, structured path from fundamentals to landing premium clients."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod, i) => (
            <motion.div
              key={mod.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: (i % 3) * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl glass-strong p-7 shadow-card transition-shadow duration-500 hover:shadow-glow"
            >
              {/* Hover gradient sheen */}
              <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-neon-violet/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100" />

              <div className="relative flex flex-col gap-4">
                <div className="flex items-center gap-4">
                  <span className="text-xs font-semibold tracking-widest text-white/30">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
                </div>

                {/* Floating icon */}
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.3,
                  }}
                  className="grid h-14 w-14 place-items-center rounded-2xl border border-white/10 bg-gradient-to-br from-neon-violet/30 to-neon-blue/20 text-neon-violet shadow-glow"
                >
                  <Icon name={mod.icon as IconName} className="h-7 w-7" />
                </motion.div>

                <h3 className="font-display text-xl font-semibold text-white">
                  {mod.title}
                </h3>
                <p className="text-sm leading-relaxed text-white/60">
                  {mod.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
