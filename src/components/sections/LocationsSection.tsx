"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { useExperience } from "@/components/providers/ExperienceProvider";

type Studio = {
  key: string;
  label: string;
  name: string;
  address: string;
  hours: string;
  phone: string;
  description: string;
  mapUrl: string;
  openUrl: string;
};

const studios: Studio[] = [
  {
    key: "pavlodar",
    label: "Pavlodar",
    name: "Pavlodar Studio",
    address: "ул. Каирбаева 72, Павлодар",
    hours: "Mon–Sun: 10:00–20:00",
    phone: "+7 777 000 0000",
    description: "Calm, sensitive-skin friendly studio focused on precise shaping and gentle waxing.",
    mapUrl:
      "https://www.google.com/maps?q=%D1%83%D0%BB.+%D0%9A%D0%B0%D0%B8%D1%80%D0%B1%D0%B0%D0%B5%D0%B2%D0%B0+72,+%D0%9F%D0%B0%D0%B2%D0%BB%D0%BE%D0%B4%D0%B0%D1%80&output=embed&hl=ru&iwloc=near",
    openUrl:
      "https://www.google.com/maps?q=%D1%83%D0%BB.+%D0%9A%D0%B0%D0%B8%D1%80%D0%B1%D0%B0%D0%B5%D0%B2%D0%B0+72,+%D0%9F%D0%B0%D0%B2%D0%BB%D0%BE%D0%B4%D0%B0%D1%80&hl=ru",
  },
  {
    key: "astana",
    label: "Astana",
    name: "Astana Studio",
    address: "переулок Саркырама 1/2, Астана",
    hours: "Mon–Sun: 10:00–20:00",
    phone: "+7 777 000 0000",
    description: "Light-filled urban studio with fast, gentle waxing and a polished finish.",
    mapUrl:
      "https://www.google.com/maps?q=%D0%BF%D0%B5%D1%80%D0%B5%D1%83%D0%BB%D0%BE%D0%BA+%D0%A1%D0%B0%D1%80%D0%BA%D1%8B%D1%80%D0%B0%D0%BC%D0%B0+1/2,+%D0%90%D1%81%D1%82%D0%B0%D0%BD%D0%B0&output=embed&hl=ru&iwloc=near",
    openUrl:
      "https://www.google.com/maps?q=%D0%BF%D0%B5%D1%80%D0%B5%D1%83%D0%BB%D0%BE%D0%BA+%D0%A1%D0%B0%D1%80%D0%BA%D1%8B%D1%80%D0%B0%D0%BC%D0%B0+1/2,+%D0%90%D1%81%D1%82%D0%B0%D0%BD%D0%B0&hl=ru",
  },
];

export function LocationsSection() {
  const { locale } = useExperience();
  const [activeKey, setActiveKey] = useState<Studio["key"]>("pavlodar");
  const activeStudio = useMemo(
    () => studios.find((studio) => studio.key === activeKey) ?? studios[0],
    [activeKey],
  );

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(addressValue);
    } catch (error) {
      // eslint-disable-next-line no-console
      console.error("Copy failed", error);
    }
  };

  const label =
    locale === "ru"
      ? "КУРАТОРСКИЕ ЛОКАЦИИ СТУДИЙ"
      : locale === "kz"
        ? "СТУДИЯЛАРДЫҢ ЛОКАЦИЯЛАРЫ"
        : "CURATED STUDIO LOCATIONS";
  const heading =
    locale === "ru"
      ? "Студии в Павлодаре и Астане"
      : locale === "kz"
        ? "Павлодар және Астана студиялары"
        : "Studios in Pavlodar and Astana";
  const subheading =
    locale === "ru"
      ? "Выберите студию, чтобы увидеть адрес, график и карту."
      : locale === "kz"
        ? "Мекенжай, уақыт және картаны көру үшін студияны таңдаңыз."
        : "Choose a studio to see the address, hours, and a live map.";

  const pillLabel = (studio: Studio) => {
    if (locale === "ru") return studio.key === "pavlodar" ? "Павлодар" : "Астана";
    if (locale === "kz") return studio.key === "pavlodar" ? "Павлодар" : "Астана";
    return studio.label;
  };

  const localizedStudioName =
    locale === "ru"
      ? activeStudio.key === "pavlodar"
        ? "ПАВЛОДАР СТУДИЯ"
        : "АСТАНА СТУДИЯ"
      : locale === "kz"
        ? activeStudio.key === "pavlodar"
          ? "ПАВЛОДАР СТУДИЯСЫ"
          : "АСТАНА СТУДИЯСЫ"
        : activeStudio.name.toUpperCase();

  const addressValue =
    locale === "ru"
      ? activeStudio.key === "pavlodar"
        ? "ул. Каирбаева 72, Павлодар"
        : "переулок Саркырама 1/2, Астана"
      : locale === "kz"
        ? activeStudio.key === "pavlodar"
          ? "Қайырбаева 72, Павлодар"
          : "Сарқырама көшесі 1/2, Астана"
        : activeStudio.address;

  const hoursValue =
    locale === "ru" ? "Пн–Вс: 10:00–20:00" : locale === "kz" ? "Дс–Жс: 10:00–20:00" : activeStudio.hours;

  const notesValue =
    locale === "ru"
      ? activeStudio.key === "pavlodar"
        ? "Спокойная студия для чувствительной кожи — точная работа и мягкая эпиляция."
        : "Светлая городская студия — быстрая, мягкая эпиляция с аккуратным финишем."
      : locale === "kz"
        ? activeStudio.key === "pavlodar"
          ? "Сезімтал теріге қолайлы тыныш студия — дәл және жұмсақ балауыз."
          : "Жарық студия — жылдам әрі жұмсақ балауыз, таза нәтиже."
        : activeStudio.description;

  return (
    <section
      id="locations"
      className="relative overflow-hidden bg-[#fff7f3] py-14 sm:py-16 lg:py-20"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_10%,rgba(255,200,218,0.08),transparent_32%),radial-gradient(circle_at_80%_0%,rgba(255,214,227,0.08),transparent_28%)]" />

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-3 text-left">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.32em] text-[rgba(29,15,24,0.6)] sm:text-[13px]">
              <span className="h-1.5 w-1.5 rounded-full bg-rose" />
              {label}
            </div>
            <h2 className="font-display text-[28px] leading-[1.18] text-[#3A2C29] sm:text-[34px] lg:text-[40px]">
              {heading}
            </h2>
            <p className="max-w-xl text-[15px] leading-[1.7] text-[rgba(29,15,24,0.7)] sm:text-[16px]">
              {subheading}
            </p>
          </div>

        <div className="overflow-hidden rounded-[36px] border border-[rgba(233,155,184,0.22)] bg-white/92 shadow-[0_18px_60px_rgba(0,0,0,0.08)] backdrop-blur-sm">
          <div className="flex flex-col gap-6 px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-8">
            <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(233,155,184,0.35)] bg-white/90 px-2 py-2 shadow-[0_10px_26px_rgba(0,0,0,0.08)] backdrop-blur-sm">
                {studios.map((studio) => {
                  const isActive = studio.key === activeKey;
                  return (
                    <button
                      key={studio.key}
                      onClick={() => setActiveKey(studio.key)}
                      className={`flex min-w-[140px] items-center justify-center gap-2 rounded-full px-4 py-2 text-[13px] font-semibold transition ${
                        isActive
                          ? "bg-gradient-to-r from-[#ffe9f0] to-[#f8d9e4] text-[rgba(29,15,24,0.95)] shadow-[0_10px_24px_rgba(0,0,0,0.12)]"
                          : "bg-white text-[rgba(29,15,24,0.7)] shadow-[0_6px_14px_rgba(0,0,0,0.08)]"
                      }`}
                    >
                      <MapPin className="h-4 w-4 text-rose/70" />
                      <span>{pillLabel(studio)}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-[2fr_3fr] lg:items-stretch">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeStudio.key}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="flex flex-col rounded-[28px] border border-[rgba(233,155,184,0.22)] bg-white/95 px-5 py-5 shadow-[0_12px_34px_rgba(0,0,0,0.08)] backdrop-blur-sm sm:px-6 sm:py-6"
                >
                  <div className="mb-3 text-[12px] font-semibold uppercase tracking-[0.2em] text-[rgba(58,44,41,0.65)] sm:text-[13px]">
                    {localizedStudioName}
                  </div>
                  <div className="flex flex-col gap-3 text-[14px] text-[rgba(29,15,24,0.82)] sm:text-[15px]">
                    <div className="grid grid-cols-[110px_1fr] items-start gap-2">
                      <span className="text-[12px] uppercase tracking-[0.14em] text-[rgba(58,44,41,0.6)]">
                        {locale === "ru" ? "Адрес" : locale === "kz" ? "Мекенжай" : "Address"}
                      </span>
                      <span className="font-display text-[16px] text-[#3A2C29] sm:text-[17px] leading-[1.4]">
                        {addressValue}
                      </span>
                    </div>
                    <div className="h-px border-t border-dashed border-[rgba(233,155,184,0.28)]" />
                    <div className="grid grid-cols-[110px_1fr] items-center gap-2">
                      <span className="text-[12px] uppercase tracking-[0.14em] text-[rgba(58,44,41,0.6)]">
                        {locale === "ru" ? "График" : locale === "kz" ? "Уақыт" : "Hours"}
                      </span>
                      <span className="text-[14px] text-[rgba(29,15,24,0.78)] sm:text-[15px]">{hoursValue}</span>
                    </div>
                    <div className="grid grid-cols-[110px_1fr] items-center gap-2">
                      <span className="text-[12px] uppercase tracking-[0.14em] text-[rgba(58,44,41,0.6)]">
                        {locale === "ru" ? "Телефон" : locale === "kz" ? "Телефон" : "Phone"}
                      </span>
                      <span className="text-[14px] text-[rgba(29,15,24,0.78)] sm:text-[15px]">{activeStudio.phone}</span>
                    </div>
                    <div className="grid grid-cols-[110px_1fr] items-start gap-2 leading-[1.7]">
                      <span className="text-[12px] uppercase tracking-[0.14em] text-[rgba(58,44,41,0.6)]">
                        {locale === "ru" ? "Заметки" : locale === "kz" ? "Ескертпе" : "Notes"}
                      </span>
                      <p>{notesValue}</p>
                    </div>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-4 text-[13px] font-semibold text-[rgba(29,15,24,0.75)] sm:text-[14px]">
                    <a
                      href={activeStudio.openUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 underline decoration-rose/50 underline-offset-6 transition hover:text-[rgba(29,15,24,0.9)]"
                    >
                      Open in Google Maps →
                    </a>
                    <button
                      onClick={copyAddress}
                      className="inline-flex items-center gap-2 underline decoration-rose/50 underline-offset-6 transition hover:text-[rgba(29,15,24,0.9)]"
                    >
                      Copy taxi address →
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeStudio.key}-map`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="relative flex h-full items-stretch overflow-hidden rounded-[32px] border border-[rgba(233,155,184,0.2)] bg-white/85 shadow-[0_24px_70px_rgba(0,0,0,0.12)]"
                >
              <div className="absolute left-5 top-4 z-10 rounded-full bg-white/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[rgba(58,44,41,0.65)] shadow-[0_6px_16px_rgba(0,0,0,0.08)] sm:text-[12px]">
                {locale === "ru" ? "Живая карта" : locale === "kz" ? "Тікелей карта" : "Live map"}
              </div>
                  <div className="absolute inset-0 bg-gradient-to-b from-white/35 via-transparent to-transparent pointer-events-none" />
                  <iframe
                    title={`${activeStudio.name} map`}
                    src={activeStudio.mapUrl}
                    className="h-[320px] w-full sm:h-[360px] lg:h-[430px]"
                    loading="lazy"
                    allowFullScreen
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
