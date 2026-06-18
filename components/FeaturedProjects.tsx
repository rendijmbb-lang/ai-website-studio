"use client";

import { motion } from "framer-motion";
import { projects } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

export default function FeaturedProjects() {
  return (
    <section id="projects" className="relative section-padding">
      <div className="container-x flex flex-col gap-14">
        <SectionHeading
          eyebrow="Showcase"
          title="Featured Student Projects"
          subtitle="A glimpse of the premium 3D experiences our students ship for real clients."
        />

        <div className="grid auto-rows-[200px] grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, scale: 0.94, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.6,
                delay: (i % 3) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 ${project.span}`}
            >
              {/* Gradient preview surface */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${project.gradient} transition-transform duration-700 ease-out group-hover:scale-110`}
              />
              <div className="absolute inset-0 bg-ink-900/40 backdrop-blur-[2px]" />

              {/* Mock browser preview */}
              <div className="absolute inset-0 flex flex-col">
                <div className="flex items-center gap-1.5 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-white/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                </div>
                <div className="flex flex-1 items-center justify-center opacity-40 transition-opacity duration-500 group-hover:opacity-70">
                  <div className="h-16 w-16 rotate-12 rounded-2xl border border-white/30 bg-white/10 backdrop-blur-xl transition-transform duration-700 group-hover:rotate-0" />
                </div>
              </div>

              {/* Dynamic shadow + glass info bar */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-ink-950/90 to-transparent p-5">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wider text-purple-200/80">
                    {project.category}
                  </p>
                  <h3 className="mt-0.5 font-display text-lg font-semibold text-white">
                    {project.title}
                  </h3>
                </div>
                <span className="grid h-9 w-9 shrink-0 translate-y-2 place-items-center rounded-full border border-white/15 bg-white/10 text-white opacity-0 backdrop-blur-md transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <Icon name="arrow" className="h-4 w-4" />
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
