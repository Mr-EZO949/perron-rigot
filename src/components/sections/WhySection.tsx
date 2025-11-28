"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useExperience } from "@/components/providers/ExperienceProvider";

export function WhySection() {
  const { copy } = useExperience();

  return (
    <section className="section-shell relative overflow-hidden pb-16 pt-6" id="why">
      <div className="absolute inset-0 opacity-50">
        <Image
          src="/side-view-woman-waxing-leg.jpg"
          alt="Waxing leg"
          fill
          sizes="100vw"
          className="object-cover"
          priority={false}
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-cream via-cream/85 to-white/60 backdrop-blur-[4px]" />
      <div className="relative space-y-6 rounded-[32px] border border-rose/25 bg-white/75 p-8 shadow-2xl shadow-rose/25 backdrop-blur">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-soft-ink/80">
              {copy.hero.eyebrow}
            </p>
            <h2 className="font-display text-3xl text-ink sm:text-4xl">
              {copy.why.title}
            </h2>
            <p className="mt-2 max-w-2xl text-base leading-relaxed text-soft-ink">
              {copy.why.subtitle}
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-ink text-cream px-4 py-2 text-sm shadow-lg">
            <span className="h-2 w-2 rounded-full bg-blush" />
            Perron Rigot certified
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {copy.why.pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.06, duration: 0.4 }}
              viewport={{ once: true }}
              className="group rounded-2xl bg-white/85 p-5 shadow-lg shadow-rose/15 ring-1 ring-rose/15 transition hover:-translate-y-1.5 hover:shadow-rose/40"
            >
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-soft-ink/80">
                <span className="h-1.5 w-6 rounded-full bg-rose/70" />
                {pillar.tag}
              </div>
              <h3 className="mt-3 font-display text-xl text-ink">
                {pillar.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-soft-ink">
                {pillar.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
