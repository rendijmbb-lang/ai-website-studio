"use client";

import { testimonials } from "@/lib/content";
import SectionHeading from "./ui/SectionHeading";
import Icon from "./ui/Icon";

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5 text-amber-300">
      {Array.from({ length: count }).map((_, i) => (
        <Icon key={i} name="sparkles" className="h-4 w-4 fill-amber-300" />
      ))}
    </div>
  );
}

function Card({ t }: { t: (typeof testimonials)[number] }) {
  return (
    <figure className="flex w-[320px] shrink-0 flex-col gap-4 rounded-3xl glass-strong p-6 sm:w-[380px]">
      <Stars count={t.rating} />
      <blockquote className="text-sm leading-relaxed text-white/75">
        “{t.text}”
      </blockquote>
      <figcaption className="mt-auto flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-neon-violet to-neon-blue font-display text-sm font-bold text-white">
          {t.avatar}
        </span>
        <div>
          <p className="text-sm font-semibold text-white">{t.name}</p>
          <p className="text-xs text-white/50">{t.role}</p>
        </div>
      </figcaption>
    </figure>
  );
}

export default function Testimonials() {
  // Duplicate the list so the marquee can loop seamlessly (-50% translate).
  const loop = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className="relative section-padding overflow-hidden">
      <div className="container-x mb-14">
        <SectionHeading
          eyebrow="Loved by students"
          title="What Our Students Say"
          subtitle="Thousands of designers have transformed their careers with this academy."
        />
      </div>

      <div className="group relative flex flex-col gap-6">
        {/* Row 1 */}
        <div className="mask-fade-x flex w-max gap-6 animate-marquee group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <Card key={`a-${i}`} t={t} />
          ))}
        </div>
        {/* Row 2 (reverse-ish, slower) */}
        <div className="mask-fade-x flex w-max gap-6 animate-marquee-slow [animation-direction:reverse] group-hover:[animation-play-state:paused]">
          {loop.map((t, i) => (
            <Card key={`b-${i}`} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
