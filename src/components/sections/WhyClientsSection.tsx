"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { useExperience } from "@/components/providers/ExperienceProvider";

const advantageIcons = [
  {
    iconSrc: "/icon-cirepil-formulas.svg",
    iconAlt: "Cirépil formulas",
    iconNudgeClassName: "",
  },
  {
    iconSrc: "/icon-trained-specialists.svg",
    iconAlt: "Trained specialists",
    iconNudgeClassName: "",
  },
  {
    iconSrc: "/icon-smart-care.svg",
    iconAlt: "Smart care",
    iconNudgeClassName: "translate-y-[0.5px]",
  },
] as const;

export function WhyClientsSection() {
  const { copy, locale } = useExperience();
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef(null);
  const inView = useInView(sectionRef, { once: true, margin: "-40px" });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const features = copy.why.pillars.slice(0, 3);
  const eyebrow =
    locale === "ru" ? "Почему Albina Studio" : locale === "kz" ? "Неге Albina Studio" : "Why Albina Studio";
  const exploreLabel =
    locale === "ru" ? "Смотреть услуги" : locale === "kz" ? "Қызметтерді көру" : "View services";
  const handleServicesClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const target = document.querySelector("#services");
    if (!target) return;

    event.preventDefault();
    const headerOffset = 88;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
  };

  return (
    <section id="why" ref={sectionRef} className="section-shell relative overflow-hidden bg-[#f9f5f3]">
      <div className="absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-white via-[#f9f5f3] to-transparent sm:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-[rgba(29,15,24,0.08)] sm:hidden" />
      <div className="relative mx-auto flex max-w-7xl flex-col gap-6 py-7 sm:gap-9 sm:py-14 lg:gap-12 lg:py-18">
        <div className="space-y-1 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[rgba(29,15,24,0.5)] sm:text-[11px]">
            {eyebrow}
          </p>
          <h2 className="font-display text-[24px] leading-[1.3] text-[rgba(29,15,24,0.92)] sm:text-[30px] lg:text-[36px]">
            {copy.why.title}
          </h2>
          {copy.why.subtitle ? (
            <p className="mx-auto max-w-[85%] text-[15px] leading-relaxed text-[rgba(29,15,24,0.7)] sm:max-w-3xl">
              {copy.why.subtitle}
            </p>
          ) : null}
          <div className="mx-auto h-px w-28 bg-[rgba(29,15,24,0.12)]" />
        </div>

        <div className="grid gap-6 text-center sm:gap-8 md:grid-cols-3 md:gap-9 md:text-center lg:gap-12">
          {features.map((item, idx) => {
            const { iconSrc, iconAlt, iconNudgeClassName } = advantageIcons[idx % advantageIcons.length];
            const shouldAnimate = isDesktop && !prefersReducedMotion;
            return (
              <motion.div
                key={item.title}
                className="flex flex-col items-center gap-2.5 px-2 sm:px-4 md:items-center md:gap-2.5 lg:px-5"
                initial={shouldAnimate ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }}
                animate={
                  inView && shouldAnimate
                    ? {
                        opacity: 1,
                        y: 0,
                        transition: {
                          duration: 0.5,
                          ease: "easeOut",
                          delay: idx * 0.1,
                        },
                      }
                    : undefined
                }
              >
                <div className="flex flex-col items-center gap-1">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[rgba(233,155,184,0.12)]">
                    <span
                      role="img"
                      aria-label={iconAlt}
                      className={`block h-[22px] w-[22px] bg-[rgba(233,155,184,0.92)] ${iconNudgeClassName}`}
                      style={{
                        WebkitMaskImage: `url(${iconSrc})`,
                        maskImage: `url(${iconSrc})`,
                        WebkitMaskRepeat: "no-repeat",
                        maskRepeat: "no-repeat",
                        WebkitMaskPosition: "center",
                        maskPosition: "center",
                        WebkitMaskSize: "contain",
                        maskSize: "contain",
                      }}
                    />
                  </span>
                  <h3 className="font-display text-[18px] font-semibold text-[rgba(29,15,24,0.9)] sm:text-[20px] lg:text-[21px]">
                    {item.title}
                  </h3>
                </div>
                <p className="max-w-[85%] text-[13px] leading-relaxed text-[rgba(29,15,24,0.72)] sm:max-w-[320px] sm:text-center sm:text-sm">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center pt-4 sm:pt-2">
          <a
            href="#services"
            onClick={handleServicesClick}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[rgba(29,15,24,0.78)] underline decoration-2 decoration-[rgba(233,155,184,0.5)] underline-offset-6 transition hover:text-[rgba(29,15,24,0.9)]"
          >
            {exploreLabel}
            <span className="text-[rgba(29,15,24,0.6)]">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
