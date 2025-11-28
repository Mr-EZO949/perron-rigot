"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useInView } from "framer-motion";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { Cloud, Droplets, Sparkles } from "lucide-react";

export function WhyClientsSection() {
  const { copy } = useExperience();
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
  const icons = [Sparkles, Droplets, Cloud];

  return (
    <section ref={sectionRef} className="section-shell relative overflow-hidden bg-[#f9f5f3]">
      <div className="relative mx-auto flex max-w-6xl flex-col gap-7 py-14 sm:gap-9 sm:py-18 lg:gap-12 lg:py-24">
        <div className="space-y-1.5 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[rgba(29,15,24,0.5)] sm:text-[11px]">
            Why Perron Rigot
          </p>
          <h2 className="font-display text-[30px] leading-[1.28] text-[rgba(29,15,24,0.92)] sm:text-[32px] lg:text-[36px]">
            Why clients choose us
          </h2>
          <p className="mx-auto max-w-3xl text-[15px] leading-relaxed text-[rgba(29,15,24,0.7)]">
            {copy.why.subtitle}
          </p>
          <div className="mx-auto h-px w-16 bg-[rgba(29,15,24,0.12)]" />
        </div>

        <div className="grid gap-6 text-center sm:gap-7 md:grid-cols-3 md:gap-9 lg:gap-10">
          {features.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            const shouldAnimate = isDesktop && !prefersReducedMotion;
            return (
              <motion.div
                key={item.title}
                className="flex flex-col items-center gap-2.5 px-3 sm:px-5"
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
                <div className="flex flex-col items-center gap-1.5">
                  <Icon className="h-5 w-5 text-[rgba(233,155,184,0.75)] sm:h-5.5 sm:w-5.5 md:h-7 md:w-7" />
                  <h3 className="font-display text-[19px] font-semibold text-[rgba(29,15,24,0.9)] sm:text-[20px] lg:text-[21px]">
                    {item.title}
                  </h3>
                </div>
                <p className="max-w-[320px] text-sm leading-relaxed text-[rgba(29,15,24,0.72)] sm:max-w-[340px]">
                  {item.body}
                </p>
              </motion.div>
            );
          })}
        </div>

        <div className="flex justify-center pt-0 sm:pt-1">
          <a
            href="#services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[rgba(29,15,24,0.78)] underline decoration-2 decoration-[rgba(233,155,184,0.5)] underline-offset-6 transition hover:text-[rgba(29,15,24,0.9)]"
          >
            Explore services
            <span className="text-[rgba(29,15,24,0.6)]">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
