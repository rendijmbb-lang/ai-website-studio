"use client";

import { motion } from "framer-motion";
import { topStudents } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import TiltCard from "./ui/TiltCard";

export default function TopStudents() {
  return (
    <section className="relative section-padding">
      <div className="container-x flex flex-col gap-14">
        <SectionHeading
          eyebrow="Hall of Fame"
          title="Meet Our Top Students"
          subtitle="Real designers who turned their skills into premium income streams."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {topStudents.map((student, i) => (
            <motion.div
              key={student.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="perspective"
            >
              <TiltCard className="group relative h-full rounded-3xl">
                {/* Animated glow border */}
                <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-neon-violet/60 via-transparent to-neon-blue/60 opacity-0 blur-sm transition-opacity duration-500 group-hover:opacity-100" />

                <div className="glass-strong relative flex h-full flex-col items-center gap-4 rounded-3xl p-7 text-center transition-transform duration-500 group-hover:-translate-y-1.5">
                  <div
                    className={`grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br ${student.accent} font-display text-lg font-bold text-white shadow-glow`}
                    style={{ transform: "translateZ(40px)" }}
                  >
                    {student.avatar}
                  </div>
                  <div style={{ transform: "translateZ(25px)" }}>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {student.name}
                    </h3>
                    <p className="mt-1 text-sm text-white/55">{student.role}</p>
                  </div>
                  <span
                    className="mt-auto rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5 text-sm font-semibold text-emerald-300"
                    style={{ transform: "translateZ(25px)" }}
                  >
                    {student.revenue}
                  </span>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
