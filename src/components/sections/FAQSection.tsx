"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useExperience } from "@/components/providers/ExperienceProvider";

export function FAQSection() {
  const { copy } = useExperience();
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section className="section-shell space-y-6 pb-16" id="faq">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-soft-ink/80">
            {copy.hero.eyebrow}
          </p>
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            {copy.faq.title}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-soft-ink">
            {copy.faq.subtitle}
          </p>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-rose/15 px-4 py-2 text-xs font-semibold text-ink">
          + WhatsApp follow-up on every booking
        </div>
      </div>
      <div className="rounded-3xl border border-white/60 bg-white/70 shadow-xl shadow-rose/15">
        {copy.faq.items.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.question}
              className="border-b border-white/60 last:border-none"
            >
              <button
                onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-soft-ink/70">
                    {String(idx + 1).padStart(2, "0")}
                  </p>
                  <p className="font-display text-lg text-ink">{item.question}</p>
                </div>
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-full bg-rose/15 transition ${
                    isOpen ? "rotate-180" : ""
                  }`}
                >
                  <ChevronDown className="h-4 w-4 text-ink" />
                </div>
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="px-5 pb-4 text-sm leading-relaxed text-soft-ink"
                  >
                    {item.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
