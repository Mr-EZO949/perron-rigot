"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useExperience } from "@/components/providers/ExperienceProvider";

export function BrandStorySection() {
  const { copy } = useExperience();

  return (
    <section className="section-shell space-y-6 pb-16" id="about">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-white/60 bg-white/75 p-6 shadow-xl shadow-rose/20">
          <p className="text-xs uppercase tracking-[0.18em] text-soft-ink/80">
            {copy.hero.eyebrow}
          </p>
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            {copy.brand.title}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-soft-ink">
            {copy.brand.subtitle}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-soft-ink">
            {copy.brand.body}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <div className="rounded-2xl bg-rose/15 px-4 py-3 text-sm font-semibold text-ink shadow-sm">
              {copy.brand.stat}
            </div>
            <div className="text-xs uppercase tracking-[0.14em] text-soft-ink/80">
              Perron Rigot • Cirépil • Editorial care
            </div>
          </div>
        </div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-cream to-sand shadow-2xl shadow-rose/25"
        >
          <Image
            src="/laser-epilation-hair-removal-therapy.jpg"
            alt="Studio details"
            fill
            sizes="(max-width: 1024px) 100vw, 48vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-ink/20 to-ink/70" />
          <div className="absolute bottom-4 left-4 right-4 glass-card flex items-center gap-3 rounded-2xl p-3 text-sm text-ink">
            <div className="h-10 w-10 overflow-hidden rounded-xl">
              <Image
                src="/Logo.png"
                alt="Perron Rigot logo"
                width={64}
                height={64}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-semibold">Editorial interiors</p>
              <p className="text-xs text-soft-ink/80">
                Natural linen, rose-gold metal, calming playlists.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
