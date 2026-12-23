"use client";

import { motion } from "framer-motion";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { BOOKING_URL } from "@/lib/booking";

export function BookingStepsSection() {
  const { copy } = useExperience();

  return (
    <div className="space-y-6 rounded-3xl bg-ink text-cream p-6 shadow-2xl shadow-rose/20">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-cream/70">
            {copy.hero.eyebrow}
          </p>
          <h3 className="font-display text-2xl sm:text-3xl">
            {copy.steps.title}
          </h3>
          <p className="mt-2 max-w-xl text-sm text-cream/80">
            {copy.steps.subtitle}
          </p>
        </div>
        <a
          href={BOOKING_URL}
          className="inline-flex items-center gap-2 rounded-full bg-cream/95 px-4 py-2 text-sm font-semibold text-ink shadow-lg shadow-rose/30 transition hover:-translate-y-0.5"
        >
          {copy.steps.cta}
        </a>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        {copy.steps.items.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05, duration: 0.35 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-4"
          >
            <div className="absolute -right-8 -top-8 h-20 w-20 rounded-full bg-rose/20 blur-2xl" />
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cream/70">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-base font-semibold">
                {idx + 1}
              </span>
              {item.micro}
            </div>
            <h4 className="mt-3 font-display text-xl">{item.title}</h4>
            <p className="mt-2 text-sm text-cream/80">{item.body}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
