"use client";

import Image from "next/image";
import { ArrowUpRight, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  useExperience,
  useLanguageOptions,
} from "@/components/providers/ExperienceProvider";

export function Header() {
  const { copy, locale, setLocale } = useExperience();
  const languageOptions = useLanguageOptions();
  const [isVisible, setIsVisible] = useState(true);
  const lastYRef = useRef(0);
  const lastTouchYRef = useRef<number | null>(null);

  useEffect(() => {
    lastYRef.current = window.scrollY;

    const updateByDirection = (delta: number) => {
      const currentY = window.scrollY;
      if (currentY <= 24) {
        setIsVisible(true);
        return;
      }
      if (delta > 1) setIsVisible(false);
      if (delta < -1) setIsVisible(true);
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - lastYRef.current;
      updateByDirection(delta);
      lastYRef.current = currentY;
    };

    const onWheel = (event: WheelEvent) => {
      updateByDirection(event.deltaY);
    };

    const onTouchStart = (event: TouchEvent) => {
      lastTouchYRef.current = event.touches[0]?.clientY ?? null;
    };

    const onTouchMove = (event: TouchEvent) => {
      const currentTouchY = event.touches[0]?.clientY;
      if (currentTouchY == null || lastTouchYRef.current == null) return;
      const delta = lastTouchYRef.current - currentTouchY;
      updateByDirection(delta);
      lastTouchYRef.current = currentTouchY;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
    };
  }, []);

  const locationsLabel =
    locale === "ru" ? "Локации" : locale === "kz" ? "Локациялар" : "Locations";
  const professionalsLabel =
    locale === "ru" ? "Мастера" : locale === "kz" ? "Мамандар" : "Professionals";

  const navItems = [
    { href: "#services", label: copy.nav.services },
    { href: "#locations", label: locationsLabel },
    { href: "#professionals", label: professionalsLabel },
    { href: "#faq", label: copy.nav.faq },
    { href: "#contact", label: copy.nav.contact },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] border-b border-white/50 bg-white/96 shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-md transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="section-shell mx-auto flex items-center justify-between gap-3 py-2 sm:py-3">
        <div className="flex items-center gap-3">
          <div className="relative h-8 w-8 overflow-hidden rounded-full border border-ink/10 bg-white/90 shadow-inner sm:h-9 sm:w-9">
            <Image
              src="/Logo.png"
              alt="Perron Rigot"
              fill
              className="object-contain p-1"
              sizes="32px"
            />
          </div>
          <div>
            <div className="text-[9px] uppercase tracking-[0.22em] text-soft-ink/70 sm:text-xs max-[1100px]:text-[11px]">
              French Waxing
            </div>
            <div className="text-[13px] font-semibold text-ink sm:text-base max-[1100px]:text-[14px]">
              Perron Rigot Studio
            </div>
          </div>
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <nav className="flex items-center gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm font-semibold text-soft-ink/80 transition hover:text-ink hover:underline hover:decoration-rose hover:underline-offset-4 max-[1100px]:text-[13px]"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="h-5 w-px bg-soft-ink/15" />
          <div className="inline-flex items-center gap-1 rounded-full border border-rose/40 bg-white/70 px-2 py-1 text-xs font-semibold text-ink shadow-sm">
            {languageOptions.map((option) => {
              const active = option.value === locale;
              return (
                <button
                  key={option.value}
                  onClick={() => setLocale(option.value)}
                  className={`rounded-full px-2 py-1 transition ${
                    active ? "bg-hot text-ink shadow-sm shadow-rose/30" : "text-soft-ink/80"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="flex md:hidden">
            <div className="inline-flex items-center gap-1 rounded-full border border-rose/30 bg-white/80 px-2 py-1 text-[11px] font-semibold text-ink shadow-[0_6px_16px_rgba(0,0,0,0.08)] max-[1100px]:text-[10px]">
              {languageOptions.map((option) => {
                const active = option.value === locale;
                return (
                  <button
                    key={option.value}
                    onClick={() => setLocale(option.value)}
                    className={`rounded-full px-2 py-1 transition ${
                      active ? "bg-rose/70 text-ink shadow-sm" : "text-soft-ink/80 hover:bg-rose/20"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>
          <a
            href="/booking"
            className="group hidden lg:inline-flex items-center gap-1.5 rounded-full border border-rose/30 bg-white/85 px-3.5 py-2 text-xs font-semibold text-ink shadow-[0_6px_18px_rgba(0,0,0,0.12)] backdrop-blur transition hover:-translate-y-0.5 sm:px-4 sm:text-sm max-[1100px]:text-[13px]"
          >
            <MessageCircle className="h-4 w-4" />
            {copy.hero.ctaPrimary}
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </header>
  );
}
