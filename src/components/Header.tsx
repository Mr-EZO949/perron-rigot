"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Menu, MessageCircle, X } from "lucide-react";
import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import {
  useExperience,
  useLanguageOptions,
} from "@/components/providers/ExperienceProvider";
import { BOOKING_URL } from "@/lib/booking";

export function Header() {
  const { copy, locale, setLocale } = useExperience();
  const languageOptions = useLanguageOptions();
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastYRef = useRef(0);
  const lastTouchYRef = useRef<number | null>(null);
  const mobileMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileMenuToggleRef = useRef<HTMLButtonElement | null>(null);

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

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;
      if (mobileMenuRef.current?.contains(target)) return;
      if (mobileMenuToggleRef.current?.contains(target)) return;
      setIsMobileMenuOpen(false);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const locationsLabel =
    locale === "ru" ? "Локации" : locale === "kz" ? "Локациялар" : "Locations";
  const professionalsLabel =
    locale === "ru" ? "Мастера" : locale === "kz" ? "Мамандар" : "Professionals";
  const isCyrillicLocale = locale === "ru" || locale === "kz";
  const headerTextWeightClass = isCyrillicLocale ? "font-semibold" : "font-medium";

  const navItems = [
    { href: "#why", label: copy.nav.why },
    { href: "#services", label: copy.nav.services },
    { href: "#locations", label: locationsLabel },
    { href: "#professionals", label: professionalsLabel },
    { href: "#faq", label: copy.nav.faq },
    { href: "#contact", label: copy.nav.contact },
  ];

  const handleSectionClick = (href: string, closeMenu = false) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (!href.startsWith("#")) return;

    const target = document.querySelector(href);
    if (!target) return;

    event.preventDefault();
    const headerOffset = 88;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });

    if (closeMenu) setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-[1000] border-b border-white/50 bg-white/96 shadow-[0_10px_30px_rgba(0,0,0,0.1)] backdrop-blur-md transition-transform duration-300 ${
        isVisible || isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="section-shell mx-auto flex items-center justify-between gap-3 py-2 sm:py-3 max-[380px]:gap-2 max-[380px]:!px-3">
        <Link href="/" aria-label="Home" className="block">
          <div className="relative h-12 w-40 sm:h-12 sm:w-44 max-[380px]:h-10 max-[380px]:w-28">
            <Image
              src="/albina_logo_traced_v2.svg"
              alt="Perron Rigot"
              fill
              className="object-contain object-left"
              sizes="176px"
            />
          </div>
        </Link>

        <div className="hidden items-center gap-5 md:flex">
          <nav className="flex items-center gap-4">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleSectionClick(item.href)}
                className={`text-sm ${headerTextWeightClass} text-soft-ink/80 transition hover:text-ink hover:underline hover:decoration-rose hover:underline-offset-4 max-[1100px]:text-[13px]`}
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

        <div className="flex items-center gap-2 max-[380px]:gap-1">
          <Link
            href={BOOKING_URL}
            className={`group inline-flex items-center gap-1.5 rounded-full border border-rose/30 bg-white/85 px-3 py-2 text-[11px] ${headerTextWeightClass} text-ink shadow-[0_6px_18px_rgba(0,0,0,0.12)] backdrop-blur transition hover:-translate-y-0.5 md:hidden max-[380px]:hidden`}
          >
            <MessageCircle className="h-3.5 w-3.5" />
            {copy.hero.ctaPrimary}
            <ArrowUpRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <button
            ref={mobileMenuToggleRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-header-menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-rose/30 bg-white/85 text-ink shadow-[0_6px_18px_rgba(0,0,0,0.1)] transition hover:bg-white md:hidden max-[380px]:h-8 max-[380px]:w-8"
          >
            {isMobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
          <a
            href={BOOKING_URL}
            className={`group hidden lg:inline-flex items-center gap-1.5 rounded-full border border-rose/30 bg-white/85 px-3.5 py-2 text-xs ${headerTextWeightClass} text-ink shadow-[0_6px_18px_rgba(0,0,0,0.12)] backdrop-blur transition hover:-translate-y-0.5 sm:px-4 sm:text-sm max-[1100px]:text-[13px]`}
          >
            <MessageCircle className="h-4 w-4" />
            {copy.hero.ctaPrimary}
            <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>

      <div
        ref={mobileMenuRef}
        id="mobile-header-menu"
        className={`border-t border-rose/15 bg-white/96 transition-[max-height,opacity] duration-300 md:hidden ${
          isMobileMenuOpen ? "max-h-[75vh] opacity-100" : "max-h-0 overflow-hidden opacity-0"
        }`}
      >
        <div className="section-shell py-4">
          <nav className={`flex flex-col gap-3 text-sm ${headerTextWeightClass} text-soft-ink/85`}>
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={handleSectionClick(item.href, true)}
                className="rounded-lg px-1.5 py-1.5 transition hover:bg-rose/10 hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="mt-4 inline-flex items-center gap-1 rounded-full border border-rose/30 bg-white/80 p-1 text-[11px] font-semibold text-ink shadow-[0_6px_16px_rgba(0,0,0,0.08)]">
            {languageOptions.map((option) => {
              const active = option.value === locale;
              return (
                <button
                  key={option.value}
                  onClick={() => setLocale(option.value)}
                  className={`min-w-[40px] rounded-full px-2.5 py-1.5 text-center transition ${
                    active ? "bg-rose/70 text-ink shadow-sm" : "text-soft-ink/80 hover:bg-rose/20"
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
          <a
            href={BOOKING_URL}
            onClick={() => setIsMobileMenuOpen(false)}
            className={`mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-rose/30 bg-white px-4 py-2.5 text-sm ${headerTextWeightClass} text-ink shadow-[0_6px_18px_rgba(0,0,0,0.1)]`}
          >
            <MessageCircle className="h-4 w-4" />
            {copy.hero.ctaPrimary}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}
