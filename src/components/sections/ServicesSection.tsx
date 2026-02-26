"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Droplets, Smile, Shield } from "lucide-react";
import { useExperience } from "@/components/providers/ExperienceProvider";

type City = "astana" | "pavlodar";

type PriceMap = {
  astana: number;
  pavlodar: number;
};

type ServiceItem = {
  name: string;
  price: PriceMap;
  availableCities?: City[];
};

type Category = {
  key: string;
  title: string;
  description: string;
  image: string;
  background: string;
  services: ServiceItem[];
  icon: React.ElementType;
  iconColorClass?: string;
  iconSizeClass?: string;
};

function FemaleHipsIcon({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className ?? ""}`}
      style={{
        WebkitMaskImage: "url(/female-hips-and-waist.svg)",
        maskImage: "url(/female-hips-and-waist.svg)",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "132%",
        maskSize: "132%",
      }}
    />
  );
}

function LegsIcon({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 bg-current ${className ?? ""}`}
      style={{
        WebkitMaskImage: "url(/legs.svg)",
        maskImage: "url(/legs.svg)",
        WebkitMaskRepeat: "no-repeat",
        maskRepeat: "no-repeat",
        WebkitMaskPosition: "center",
        maskPosition: "center",
        WebkitMaskSize: "132%",
        maskSize: "132%",
      }}
    />
  );
}

export function ServicesSection() {
  const { locale } = useExperience();

  const [activeKey, setActiveKey] = useState("legs");
  const [selectedCity, setSelectedCity] = useState<City>("pavlodar");

  useEffect(() => {
    window.localStorage.setItem("pr_city", selectedCity);
  }, [selectedCity]);

  const heading =
    locale === "ru"
      ? "Каталог услуг"
      : locale === "kz"
        ? "Қызметтер каталогы"
        : "Service catalog";
  const subheading =
    locale === "ru"
      ? "Выберите зону и город — цены обновятся мгновенно."
      : locale === "kz"
        ? "Аймақты және қаланы таңдаңыз — бағалар бірден жаңарады."
        : "Choose a body area and city to reveal refined pricing in one elegant view.";

  const cityLabel = (city: City) => {
    if (locale === "ru") return city === "astana" ? "Астана" : "Павлодар";
    if (locale === "kz") return city === "astana" ? "Астана" : "Павлодар";
    return city === "astana" ? "Astana" : "Pavlodar";
  };

  const catalogLabel =
    locale === "ru"
      ? "Роскошная эпиляция"
      : locale === "kz"
        ? "Премиум эпиляция"
        : "Luxury Waxing";

  const comboLabel =
    locale === "ru"
      ? "СИГНАТУРНЫЙ КОМБО"
      : locale === "kz"
        ? "СИГНАТУРЛЫ КОМБО"
        : "SIGNATURE COMBO";

  const signatureCombo = useMemo(
    () => ({
      name:
        locale === "ru"
          ? "Идеальный силуэт"
          : locale === "kz"
            ? "Мінсіз силуэт"
            : "Perfect Silhouette",
      includes:
        locale === "ru"
          ? "Бикини · подмышки · ноги до колен"
          : locale === "kz"
            ? "Бикини · қолтық · тізеге дейінгі аяқ"
            : "Bikini · underarms · legs to the knee",
      price: {
        astana: 15000,
        pavlodar: 10000,
      },
      originalPrice: {
        astana: 20000,
        pavlodar: 14000,
      },
    }),
    [locale],
  );

  const descriptionText =
    locale === "ru"
      ? "Цены могут отличаться в зависимости от города."
      : locale === "kz"
        ? "Бағалар қалаға байланысты өзгеруі мүмкін."
        : "Prices may vary by city.";

  const categories: Category[] = useMemo(
    () => [
      {
        key: "legs",
        title: locale === "ru" ? "Ноги" : locale === "kz" ? "Аяқ" : "Legs",
        description: descriptionText,
        image: "aaaa.png",
        background: "aaaa.png",
        services: [
          {
            name: locale === "ru" ? "Глубокое бикини" : locale === "kz" ? "Терең бикини" : "Deep bikini",
            price: { astana: 8000, pavlodar: 6500 },
          },
          {
            name: locale === "ru" ? "Ноги до колена" : locale === "kz" ? "Тізеге дейін" : "Legs to the knee",
            price: { astana: 5000, pavlodar: 3500 },
          },
          {
            name: locale === "ru" ? "Ноги выше колена" : locale === "kz" ? "Тізеден жоғары" : "Above the knee",
            price: { astana: 7000, pavlodar: 4500 },
          },
        ],
        icon: LegsIcon,
        iconColorClass: "text-rose",
        iconSizeClass: "h-[22px] w-[22px] lg:h-[24px] lg:w-[24px]",
      },
      {
        key: "arms",
        title: locale === "ru" ? "Руки и подмышки" : locale === "kz" ? "Қол және қолтық" : "Arms & Underarms",
        description: descriptionText,
        image: "armsbg.png",
        background: "armsbg.png",
        services: [
          {
            name: locale === "ru" ? "Руки до локтя" : locale === "kz" ? "Шынтаққа дейін" : "Arms to elbow",
            price: { astana: 5000, pavlodar: 3500 },
          },
          {
            name: locale === "ru" ? "Руки полностью" : locale === "kz" ? "Қол толық" : "Full arms",
            price: { astana: 8000, pavlodar: 6500 },
          },
          {
            name: locale === "ru" ? "Подмышки" : locale === "kz" ? "Қолтық" : "Underarms",
            price: { astana: 3000, pavlodar: 1800 },
          },
        ],
        icon: Droplets,
      },
      {
        key: "body",
        title: locale === "ru" ? "Тело" : locale === "kz" ? "Дене" : "Body",
        description: descriptionText,
        image: "bodybg.png",
        background: "bodybg.png",
        services: [
          {
            name: locale === "ru" ? "Живот полностью" : locale === "kz" ? "Іш толық" : "Full stomach",
            price: { astana: 7000, pavlodar: 4500 },
          },
          {
            name: locale === "ru" ? "Спина" : locale === "kz" ? "Арқа" : "Back",
            price: { astana: 8000, pavlodar: 5500 },
          },
          {
            name: locale === "ru" ? "Поясница" : locale === "kz" ? "Бел" : "Lower back",
            price: { astana: 3000, pavlodar: 2700 },
          },
          {
            name: locale === "ru" ? "Ягодицы" : locale === "kz" ? "Бөксе" : "Buttocks",
            price: { astana: 5000, pavlodar: 5000 },
            availableCities: ["astana"],
          },
          {
            name: locale === "ru" ? "Шея" : locale === "kz" ? "Мойын" : "Neck",
            price: { astana: 2500, pavlodar: 2500 },
            availableCities: ["astana"],
          },
        ],
        icon: FemaleHipsIcon,
        iconColorClass: "text-rose",
        iconSizeClass: "h-[20px] w-[20px] lg:h-[22px] lg:w-[22px]",
      },
      {
        key: "face",
        title: locale === "ru" ? "Лицо" : locale === "kz" ? "Бет" : "Face",
        description: descriptionText,
        image: "aaaa.png",
        background: "aaaa.png",
        services: [
          {
            name: locale === "ru" ? "Лоб" : locale === "kz" ? "Маңдай" : "Forehead",
            price: { astana: 2000, pavlodar: 2000 },
            availableCities: ["astana"],
          },
          {
            name: locale === "ru" ? "Баки" : locale === "kz" ? "Самай шашы" : "Sideburns",
            price: { astana: 2000, pavlodar: 2000 },
            availableCities: ["astana"],
          },
          {
            name: locale === "ru" ? "Подбородок" : locale === "kz" ? "Иек" : "Chin",
            price: { astana: 2000, pavlodar: 1800 },
          },
          {
            name: locale === "ru" ? "Усики" : locale === "kz" ? "Жоғарғы ерін" : "Upper lip",
            price: { astana: 2000, pavlodar: 900 },
          },
          {
            name: locale === "ru" ? "Нос" : locale === "kz" ? "Мұрын" : "Nose",
            price: { astana: 2000, pavlodar: 1800 },
          },
        ],
        icon: Smile,
      },
      {
        key: "male",
        title: locale === "ru" ? "Мужские услуги" : locale === "kz" ? "Ерлерге арналған" : "Male Services",
        description:
          locale === "ru"
            ? "Чистая, аккуратная мужская эпиляция с деликатной техникой и комфортным темпом."
            : locale === "kz"
              ? "Жұмсақ техника және жайлы қарқынмен ерлерге арналған таза, ұқыпты эпиляция."
              : "Clean, refined male grooming with gentle technique and a comfortable pace.",
        image: "bodybg.png",
        background: "bodybg.png",
        services: [
          {
            name: locale === "ru" ? "Спина полностью" : locale === "kz" ? "Арқа толық" : "Full back",
            price: { astana: 9000, pavlodar: 8200 },
            availableCities: ["pavlodar"],
          },
          {
            name: locale === "ru" ? "Грудь + живот" : locale === "kz" ? "Кеуде + іш" : "Chest + stomach",
            price: { astana: 8500, pavlodar: 7700 },
            availableCities: ["pavlodar"],
          },
          {
            name: locale === "ru" ? "Плечи" : locale === "kz" ? "Иық" : "Shoulders",
            price: { astana: 5000, pavlodar: 4500 },
            availableCities: ["pavlodar"],
          },
          {
            name: locale === "ru" ? "Шея и контур бороды" : locale === "kz" ? "Мойын және сақал контуры" : "Neck & beard line",
            price: { astana: 3800, pavlodar: 3400 },
            availableCities: ["pavlodar"],
          },
        ],
        icon: Shield,
        iconColorClass: "text-sky-400",
      },
    ],
    [descriptionText, locale],
  );

  const activeCategory = categories.find((cat) => cat.key === activeKey) ?? categories[0];
  const isMaleCategorySelected = activeCategory.key === "male";
  const backgroundSrc = activeCategory.background.startsWith("/")
    ? activeCategory.background
    : `/${activeCategory.background}`;
  const activeServices = activeCategory.services.filter(
    (item) => !item.availableCities || item.availableCities.includes(selectedCity),
  );
  const formatPrice = (value: number) => `${value.toLocaleString("ru-RU")}₸`;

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
          <h2 className="font-display text-[28px] leading-[1.16] text-[#3A2C29] sm:text-[34px] lg:text-[44px]">
            {heading}
          </h2>
          <p className="max-w-3xl text-[15px] leading-relaxed text-[rgba(29,15,24,0.7)] sm:text-[17px] lg:text-[19px]">
            {subheading}
          </p>
          {/* Category selector */}
          <div className="sticky top-4 z-20 mx-auto mt-1 w-full max-w-[1100px]">
            <div className="flex items-center justify-start gap-3 overflow-x-scroll rounded-[22px] bg-white/85 px-4 py-3 shadow-[0_14px_36px_rgba(0,0,0,0.08)] backdrop-blur-md">
              {categories.map((cat) => {
                const isActive = cat.key === activeKey;
                const Icon = cat.icon;
                const isMale = cat.key === "male";
                return (
                  <button
                    key={cat.key}
                    onClick={() => {
                      setActiveKey(cat.key);
                      if (cat.key === "male") {
                        setSelectedCity("pavlodar");
                      }
                    }}
                    className={`min-w-[196px] flex-none rounded-full px-5 py-3 text-[14px] font-semibold transition sm:min-w-[212px] sm:px-6 sm:py-3.5 ${
                      isActive
                        ? isMale
                          ? "bg-gradient-to-r from-[#e9f5ff] to-[#d9ecff] text-[rgba(29,15,24,0.95)] shadow-[0_12px_28px_rgba(125,173,211,0.25)]"
                          : "bg-gradient-to-r from-[#ffe9f0] to-[#f8d9e4] text-[rgba(29,15,24,0.95)] shadow-[0_12px_28px_rgba(0,0,0,0.12)]"
                        : "bg-white text-[rgba(29,15,24,0.7)] shadow-[0_6px_16px_rgba(0,0,0,0.06)] hover:-translate-y-0.5"
                    }`}
                  >
                    <span className="flex items-center justify-center gap-2.5">
                      <Icon
                        className={`${cat.iconSizeClass ?? "h-4 w-4 lg:h-4.5 lg:w-4.5"} ${cat.iconColorClass ?? "text-rose/70"}`}
                      />
                      <span>{cat.title}</span>
                    </span>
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
            className="w-full max-w-[1100px] overflow-hidden rounded-[24px] bg-white/94 px-6 py-10 shadow-[0_20px_60px_rgba(0,0,0,0.1)] ring-1 ring-white/15 backdrop-blur-sm sm:px-12 sm:py-16"
          >
            <div className="mb-6 flex flex-col items-center gap-3 sm:mb-8">
              <div className="flex items-center justify-center gap-3 text-[12px] font-semibold uppercase tracking-[0.18em] text-[rgba(29,15,24,0.7)] sm:gap-4 sm:text-[15px] sm:tracking-[0.28em]">
                <span className="h-px w-10 bg-[rgba(233,155,184,0.45)] sm:w-14" aria-hidden />
                <span className="whitespace-nowrap">{catalogLabel}</span>
                <span className="h-px w-10 bg-[rgba(233,155,184,0.45)] sm:w-14" aria-hidden />
              </div>
              <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[rgba(29,15,24,0.55)] sm:text-[12px]">
                <button
                  type="button"
                  onClick={() => {
                    if (isMaleCategorySelected) return;
                    setSelectedCity("astana");
                  }}
                  disabled={isMaleCategorySelected}
                  aria-pressed={selectedCity === "astana"}
                  className={`relative pb-1 transition-colors ${
                    isMaleCategorySelected
                      ? "cursor-not-allowed text-[rgba(29,15,24,0.25)]"
                      : selectedCity === "astana"
                      ? "text-[rgba(29,15,24,0.9)]"
                      : "text-[rgba(29,15,24,0.4)] hover:text-[rgba(29,15,24,0.7)]"
                  }`}
                >
                  {cityLabel("astana")}
                  <span
                    className={`absolute -bottom-0.5 left-0 right-0 h-px origin-left bg-[rgba(58,44,41,0.65)] transition-transform duration-300 ${
                      !isMaleCategorySelected && selectedCity === "astana" ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
                <span className="text-[rgba(29,15,24,0.35)]">·</span>
                <button
                  type="button"
                  onClick={() => setSelectedCity("pavlodar")}
                  aria-pressed={selectedCity === "pavlodar"}
                  className={`relative pb-1 transition-colors ${
                    selectedCity === "pavlodar"
                      ? "text-[rgba(29,15,24,0.9)]"
                      : "text-[rgba(29,15,24,0.4)] hover:text-[rgba(29,15,24,0.7)]"
                  }`}
                >
                  {cityLabel("pavlodar")}
                  <span
                    className={`absolute -bottom-0.5 left-0 right-0 h-px origin-left bg-[rgba(58,44,41,0.65)] transition-transform duration-300 ${
                      selectedCity === "pavlodar" ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </button>
              </div>
            </div>
            <p className="mx-auto max-w-3xl text-center text-[14px] leading-[1.85] text-[rgba(29,15,24,0.78)] sm:text-[18px] sm:leading-[2.0]">
              {activeCategory.description}
            </p>
            <div className="mt-10 sm:mt-12">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory.key}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  className="flex flex-col gap-5 sm:gap-7"
                >
                  {activeServices.map((item, idx) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, ease: "easeOut", delay: 0.06 * idx }}
                      className="flex flex-col gap-4"
                    >
                      {idx > 0 && (
                        <div className="h-px w-full bg-gradient-to-r from-transparent via-[rgba(233,155,184,0.4)] to-transparent" />
                      )}
                      <div className="flex flex-row items-baseline justify-between gap-4">
                        <span className="font-display text-[15px] text-[rgba(29,15,24,0.92)] sm:text-[21px]">
                          {item.name}
                        </span>
                        <div className="min-w-[90px] text-right text-[12px] font-semibold text-[rgba(29,15,24,0.85)] sm:min-w-[110px] sm:text-[18px] tabular-nums">
                          <AnimatePresence mode="wait">
                            <motion.span
                              key={`${selectedCity}-${item.name}`}
                              initial={{ opacity: 0, y: 6 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.25, ease: "easeOut" }}
                              className="block"
                            >
                              {formatPrice(item.price[selectedCity])}
                            </motion.span>
                          </AnimatePresence>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.4 }}
            className="w-full max-w-[1100px] rounded-[24px] bg-[#fffaf8] px-6 py-6 shadow-[0_20px_55px_rgba(0,0,0,0.08)] ring-1 ring-[rgba(233,155,184,0.2)] sm:px-10 sm:py-8"
          >
            <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.36em] text-[rgba(29,15,24,0.55)] sm:text-[12px]">
              {comboLabel}
            </div>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h3 className="font-display text-[20px] text-[#3A2C29] sm:text-[26px]">{signatureCombo.name}</h3>
                <p className="mt-2 text-[13px] uppercase tracking-[0.2em] text-[rgba(29,15,24,0.6)] sm:text-[14px]">
                  {signatureCombo.includes}
                </p>
              </div>
              <div className="text-right">
              <div className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[rgba(29,15,24,0.45)] line-through decoration-[rgba(29,15,24,0.35)] sm:text-[13px]">
                {formatPrice(signatureCombo.originalPrice[selectedCity])}
              </div>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${selectedCity}-combo`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className="mt-1 block text-[18px] font-semibold text-[rgba(29,15,24,0.9)] sm:text-[22px] tabular-nums"
                  >
                    {formatPrice(signatureCombo.price[selectedCity])}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
