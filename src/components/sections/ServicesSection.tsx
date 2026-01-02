"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles, Droplets, Feather, Smile } from "lucide-react";
import { useExperience } from "@/components/providers/ExperienceProvider";

type Category = {
  key: string;
  title: string;
  description: string;
  image: string;
  background: string;
  pricing: { name: string; price: string }[];
  icon: React.ElementType;
};

export function ServicesSection() {
  const { locale } = useExperience();

  const eyebrow =
    locale === "ru" ? "Каталог услуг" : locale === "kz" ? "Қызметтер каталогы" : "Curated Service Catalog";
  const heading =
    locale === "ru"
      ? "Откройте восковые услуги, созданные для вашей кожи."
      : locale === "kz"
        ? "Теріңізге арналған балауыз қызметтерін таңдаңыз."
        : "Explore the waxing styles tailored to your skin.";
  const subheading =
    locale === "ru"
      ? "Технику, услуги и цены — всё в одном изящном разделе."
      : locale === "kz"
        ? "Техника, қызмет түрлері және бағалар — барлығы бір бөлімде."
        : "Choose a waxing focus to explore technique, curated menu, and clear pricing — in one elegant view.";

  const categories: Category[] = useMemo(
    () => [
      {
        key: "legs",
        title: locale === "ru" ? "Ноги" : locale === "kz" ? "Аяқ" : "Leg Waxing",
        description:
          locale === "ru"
            ? "Длинные, мягкие движения французским Cirépil дают сатиновую гладкость без липкости."
            : locale === "kz"
              ? "Cirépil балауызымен ұзын, тегіс қозғалыстар — жібектей тегіс әрі таза нәтиже."
              : "Long, even strokes with French Cirépil wax leave a satin finish and smooth glow without residue.",
        image: "aaaa.png",
        background: "aaaa.png",
        pricing: [
          { name: locale === "ru" ? "Ноги до колена" : locale === "kz" ? "Тізеге дейін" : "Legs to the knee", price: "4,000₸" },
          { name: locale === "ru" ? "Ноги выше колена" : locale === "kz" ? "Тізеден жоғары" : "Above the knee", price: "5,000₸" },
          { name: locale === "ru" ? "Глубокое бикини" : locale === "kz" ? "Терең бикини" : "Deep bikini", price: "7,000₸" },
        ],
        icon: Sparkles,
      },
      {
        key: "arms",
        title:
          locale === "ru" ? "Руки и подмышки" : locale === "kz" ? "Қол және қолтық" : "Arm & Underarm",
        description:
          locale === "ru"
            ? "Длинные, мягкие движения французским Cirépil дают сатиновую гладкость без липкости."
            : locale === "kz"
              ? "Cirépil балауызымен ұзын, тегіс қозғалыстар — жібектей тегіс әрі таза нәтиже."
              : "Long, even strokes with French Cirépil wax leave a satin finish and smooth glow without residue.",
        image: "armsbg.png",
        background: "armsbg.png",
        pricing: [
          { name: locale === "ru" ? "Руки до локтя" : locale === "kz" ? "Шынтаққа дейін" : "Arms to elbow", price: "4,000₸" },
          { name: locale === "ru" ? "Руки полностью" : locale === "kz" ? "Қол толық" : "Full arms", price: "7,000₸" },
          { name: locale === "ru" ? "Подмышки" : locale === "kz" ? "Қолтық" : "Underarms", price: "2,000₸" },
        ],
        icon: Droplets,
      },
      {
        key: "body",
        title: locale === "ru" ? "Тело" : locale === "kz" ? "Дене" : "Body Waxing",
        description:
          locale === "ru"
            ? "Длинные, мягкие движения французским Cirépil дают сатиновую гладкость без липкости."
            : locale === "kz"
              ? "Cirépil балауызымен ұзын, тегіс қозғалыстар — жібектей тегіс әрі таза нәтиже."
              : "Long, even strokes with French Cirépil wax leave a satin finish and smooth glow without residue.",
        image: "bodybg.png",
        background: "bodybg.png",
        pricing: [
          { name: locale === "ru" ? "Живот" : locale === "kz" ? "Іш" : "Stomach", price: "5,000₸" },
          { name: locale === "ru" ? "Спина" : locale === "kz" ? "Арқа" : "Back", price: "6,000₸" },
          { name: locale === "ru" ? "Поясница" : locale === "kz" ? "Бел" : "Lower back", price: "3,000₸" },
        ],
        icon: Feather,
      },
      {
        key: "face",
        title: locale === "ru" ? "Лицо" : locale === "kz" ? "Бет" : "Face Waxing",
        description:
          locale === "ru"
            ? "Длинные, мягкие движения французским Cirépil дают сатиновую гладкость без липкости."
            : locale === "kz"
              ? "Cirépil балауызымен ұзын, тегіс қозғалыстар — жібектей тегіс әрі таза нәтиже."
              : "Long, even strokes with French Cirépil wax leave a satin finish and smooth glow without residue.",
        image: "aaaa.png",
        background: "aaaa.png",
        pricing: [
          { name: locale === "ru" ? "Верхняя губа" : locale === "kz" ? "Жоғарғы ерін" : "Upper lip", price: "1,000₸" },
          { name: locale === "ru" ? "Подбородок" : locale === "kz" ? "Иек" : "Chin", price: "2,000₸" },
          { name: locale === "ru" ? "Нос" : locale === "kz" ? "Мұрын" : "Nose", price: "2,000₸" },
        ],
        icon: Smile,
      },
    ],
    [locale],
  );

  const [activeKey, setActiveKey] = useState("legs");
  const activeCategory = categories.find((cat) => cat.key === activeKey) ?? categories[0];
  const backgroundSrc = activeCategory.background.startsWith("/")
    ? activeCategory.background
    : `/${activeCategory.background}`;

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-gradient-to-b from-[#fdf4ef] via-[#fbeee8] to-[#f6e2da] py-10 sm:py-12 lg:py-24"
    >
      {/* Background wash with crossfade */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.key}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
            className="absolute inset-0 overflow-hidden"
          >
            <Image
              src={backgroundSrc}
              alt={`${activeCategory.title} background`}
              fill
              sizes="100vw"
              priority={activeCategory.key === categories[0].key}
              className="object-cover blur-[10px] brightness-96 md:blur-[14px]"
            />
          </motion.div>
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-b from-[#fff9fb]/78 via-[#fff5f8]/74 to-[#f9e8ee]/58" />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 sm:px-8 lg:px-12">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.32em] text-[rgba(29,15,24,0.6)] sm:text-[13px] lg:text-[14px]">
            <span className="h-1.5 w-1.5 rounded-full bg-rose" />
            {eyebrow}
          </div>
          <h2 className="font-display text-[28px] leading-[1.16] text-[#3A2C29] sm:text-[34px] lg:text-[44px]">
            {heading}
          </h2>
          <p className="max-w-3xl text-[15px] leading-relaxed text-[rgba(29,15,24,0.7)] sm:text-[17px] lg:text-[19px]">
            {subheading}
          </p>
          {/* Category selector */}
          <div className="sticky top-4 z-20 mx-auto mt-1 w-full max-w-[1100px]">
            <div className="flex items-center gap-3 overflow-x-auto rounded-[22px] bg-white/85 px-3 py-3 shadow-[0_14px_36px_rgba(0,0,0,0.08)] backdrop-blur-md sm:justify-center">
              {categories.map((cat) => {
                const isActive = cat.key === activeKey;
                const Icon = cat.icon;
                return (
                  <button
                    key={cat.key}
                    onClick={() => setActiveKey(cat.key)}
                    className={`flex min-w-[170px] flex-none items-center justify-center gap-3 rounded-full px-5 py-3 text-[14px] font-semibold transition sm:min-w-[190px] sm:px-6 sm:py-3.5 ${
                      isActive
                        ? "bg-gradient-to-r from-[#ffe9f0] to-[#f8d9e4] text-[rgba(29,15,24,0.95)] shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
                        : "bg-white text-[rgba(29,15,24,0.7)] shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:-translate-y-0.5"
                    }`}
                  >
                    <Icon className="h-4 w-4 text-rose/70 lg:h-4.5 lg:w-4.5" />
                    <span>{cat.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Content block */}
        <div className="relative flex flex-col items-center gap-8 lg:gap-10">
          {/* Pricing card */}
          <motion.div
            key={`${activeCategory.key}-card`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full max-w-[1100px] overflow-hidden rounded-[20px] bg-white/94 px-5 py-8 shadow-[0_20px_60px_rgba(0,0,0,0.1)] ring-1 ring-white/15 backdrop-blur-sm sm:px-10 sm:py-16"
          >
            <div className="mb-6 flex items-center justify-center gap-3 text-[15px] font-semibold uppercase tracking-[0.22em] text-[rgba(29,15,24,0.7)] sm:mb-8 sm:gap-4 sm:text-[16px] sm:tracking-[0.28em]">
              <span className="h-px w-12 bg-[rgba(233,155,184,0.45)] sm:w-16" aria-hidden />
              <span>Luxury Waxing</span>
              <span className="h-px w-12 bg-[rgba(233,155,184,0.45)] sm:w-16" aria-hidden />
            </div>
            <p className="mx-auto max-w-3xl text-center text-[14px] leading-[1.85] text-[rgba(29,15,24,0.78)] sm:text-[18px] sm:leading-[2.0]">
              {activeCategory.description}
            </p>
            <div className="mt-10 flex flex-col gap-5 sm:mt-12 sm:gap-8">
              {activeCategory.pricing.map((item, idx) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: "easeOut", delay: 0.08 * idx }}
                  className="flex flex-row items-baseline justify-between gap-2 border-t border-dashed border-[rgba(233,155,184,0.38)] pt-4 first:border-t-0 first:pt-0 sm:gap-4 sm:pt-6"
                >
                  <span className="font-display text-[15px] text-[rgba(29,15,24,0.92)] sm:text-[21px]">
                    {item.name}
                  </span>
                  <span className="text-[12px] font-semibold text-[rgba(29,15,24,0.85)] sm:text-[18px]">
                    {item.price}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
