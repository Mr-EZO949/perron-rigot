"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import type { MouseEvent } from "react";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { BOOKING_URL } from "@/lib/booking";

export function HeroSection() {
  const { copy } = useExperience();
  const heroPrimary = "/wax_closeup3.png";
  const heroPrimaryMobile = "/wax_mobile.png";

  const handleServicesClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector("#services");
    if (!target) return;

    event.preventDefault();
    const headerOffset = 88;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    <section className="section-shell relative overflow-hidden pb-12 pt-12 sm:pb-16 sm:pt-20 lg:pt-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 bg-cover bg-[position:50%_55%] bg-no-repeat sm:hidden"
          style={{ backgroundImage: `url(${heroPrimaryMobile})`, filter: "contrast(1.06)" }}
        />
        <div
          className="absolute inset-0 hidden bg-cover bg-[position:70%_86%] bg-no-repeat sm:block"
          style={{ backgroundImage: `url(${heroPrimary})`, filter: "contrast(1.06)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-l from-[rgba(255,255,255,0.18)] via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[rgba(255,255,255,0.6)] via-[rgba(255,248,246,0.46)] to-[rgba(255,242,240,0.36)]" />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(255,255,255,0.18)] via-[rgba(255,248,245,0.16)] to-[rgba(255,240,238,0.16)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(255,255,255,0.18),transparent_38%),radial-gradient(circle_at_82%_18%,rgba(255,214,220,0.12),transparent_36%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_35%_55%,rgba(255,255,255,0.28),transparent_60%)]" />
      </div>

      <div className="relative grid min-h-[440px] items-start pt-8 sm:min-h-[680px] sm:items-center sm:pt-0">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mt-8 max-w-5xl space-y-4 overflow-hidden rounded-[18px] border border-white/30 bg-[linear-gradient(135deg,rgba(255,255,255,0.97),rgba(255,245,249,0.92))] px-4 py-6 shadow-[0_16px_44px_rgba(0,0,0,0.12)] backdrop-blur-[26px] sm:mt-0 sm:space-y-6 sm:bg-[linear-gradient(135deg,rgba(255,255,255,0.9),rgba(255,240,244,0.84))] sm:px-9 sm:py-12 lg:px-12 lg:py-16"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(0,0,0,0.06),transparent_65%)]" />
          <div className="flex flex-wrap items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-soft-ink/65 sm:text-[11px]">
            <span className="h-1.5 w-1.5 rounded-full bg-hot" />
            {copy.hero.eyebrow}
          </div>

          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="font-display text-[33px] leading-[1.18] tracking-[0.02em] text-[rgba(29,15,24,0.94)] sm:text-[34px] md:text-[54px] lg:text-[68px]"
            >
              {copy.hero.title}
            </motion.h1>
            <p className="max-w-full text-[13px] leading-relaxed text-[rgba(29,15,24,0.8)] sm:max-w-[75%] md:max-w-[65%] md:text-[15px]">
              {copy.hero.subtitle}
            </p>
          </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4 lg:gap-6 pt-1">
          <motion.a
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.99 }}
            className="group inline-flex items-center gap-2 rounded-full border border-rose/30 bg-gradient-to-b from-[#fff5f8] to-[#f6dbe6] px-7 py-3 text-[12px] font-semibold text-[rgba(29,15,24,0.92)] shadow-[0_8px_22px_rgba(0,0,0,0.12)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(0,0,0,0.16)] sm:px-10 sm:py-[15px] sm:text-sm"
            href={BOOKING_URL}
          >
            <MessageCircle className="h-4 w-4" />
            {copy.hero.ctaPrimary}
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            className="inline-flex items-center rounded-full border border-[rgba(29,15,24,0.35)] bg-white/30 px-7 py-3 text-[12px] font-semibold text-[rgba(29,15,24,0.8)] transition hover:-translate-y-0.5 hover:border-[rgba(29,15,24,0.55)] hover:bg-[rgba(255,243,246,0.5)] hover:text-[rgba(29,15,24,0.92)] sm:px-9 sm:py-[15px] sm:text-sm"
            href="#services"
            onClick={handleServicesClick}
          >
            {copy.hero.ctaSecondary}
          </motion.a>
        </div>
        </motion.div>
      </div>
    </section>
  );
}
