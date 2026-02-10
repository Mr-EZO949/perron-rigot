"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useExperience } from "@/components/providers/ExperienceProvider";

type Coordinates = {
  lat: number;
  lng: number;
};

type LocalizedCopy = {
  ru: string;
  kz: string;
  en: string;
};

type Studio = {
  id: "astana" | "pavlodar";
  city: LocalizedCopy;
  heroAddressLine1: LocalizedCopy;
  heroAddressLine2: LocalizedCopy;
  description?: LocalizedCopy;
  address: LocalizedCopy;
  hours: LocalizedCopy;
  phone: string;
  coords: Coordinates;
  mapUrl: string;
  openUrl: string;
};

const MAP_STYLE = [
  { featureType: "all", elementType: "labels", stylers: [{ visibility: "off" }] },
  { featureType: "poi", elementType: "all", stylers: [{ visibility: "off" }] },
  { featureType: "transit", elementType: "all", stylers: [{ visibility: "off" }] },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#e2d4cd" }, { lightness: 22 }] },
  { featureType: "road", elementType: "geometry.stroke", stylers: [{ color: "#d4c5be" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#eaded7" }] },
  { featureType: "landscape", elementType: "geometry", stylers: [{ color: "#f6ede7" }] },
  { featureType: "administrative", elementType: "geometry", stylers: [{ color: "#e7dbd4" }] },
];

const studios: Studio[] = [
  {
    id: "astana",
    city: {
      ru: "Астана",
      kz: "Астана",
      en: "Astana",
    },
    heroAddressLine1: {
      ru: "САРКЫРАМА 1/2",
      kz: "САРҚЫРАМА 1/2",
      en: "SARKYRAMA 1/2",
    },
    heroAddressLine2: {
      ru: "АСТАНА",
      kz: "АСТАНА",
      en: "ASTANA",
    },
    description: {
      ru: "Тишина. Мягкость. Безупречная точность.",
      kz: "Жарық студия — жылдам әрі жұмсақ балауыз, таза нәтиже.",
      en: "A light-filled urban studio for quick, gentle waxing with a polished finish.",
    },
    address: {
      ru: "переулок Саркырама 1/2, Астана",
      kz: "Сарқырама көшесі 1/2, Астана",
      en: "Sarkyrama 1/2, Astana",
    },
    hours: {
      ru: "Пн–Вс · 10:00–20:00",
      kz: "Дс–Жс · 10:00–20:00",
      en: "Mon–Sun · 10:00–20:00",
    },
    phone: "+7 777 000 0000",
    coords: { lat: 51.1694, lng: 71.4491 },
    mapUrl: "https://maps.google.com/maps?ll=51.1694,71.4491&z=12&output=embed&hl=ru&iwloc=near",
    openUrl:
      "https://www.google.com/maps?q=%D0%BF%D0%B5%D1%80%D0%B5%D1%83%D0%BB%D0%BE%D0%BA+%D0%A1%D0%B0%D1%80%D0%BA%D1%8B%D1%80%D0%B0%D0%BC%D0%B0+1/2,+%D0%90%D1%81%D1%82%D0%B0%D0%BD%D0%B0&hl=ru",
  },
  {
    id: "pavlodar",
    city: {
      ru: "Павлодар",
      kz: "Павлодар",
      en: "Pavlodar",
    },
    heroAddressLine1: {
      ru: "КАИРБАЕВА 72",
      kz: "ҚАЙЫРБАЕВА 72",
      en: "KAIRBAYEVA 72",
    },
    heroAddressLine2: {
      ru: "ПАВЛОДАР",
      kz: "ПАВЛОДАР",
      en: "PAVLODAR",
    },
    description: {
      ru: "Тишина. Мягкость. Безупречная точность.",
      kz: "Сезімтал теріге қолайлы тыныш студия — дәл және жұмсақ балауыз.",
      en: "A calm, sensitive-skin studio focused on precise shaping and gentle waxing.",
    },
    address: {
      ru: "ул. Каирбаева 72, Павлодар",
      kz: "Қайырбаева 72, Павлодар",
      en: "Kairbayeva 72, Pavlodar",
    },
    hours: {
      ru: "Пн–Вс · 10:00–20:00",
      kz: "Дс–Жс · 10:00–20:00",
      en: "Mon–Sun · 10:00–20:00",
    },
    phone: "+7 777 000 0000",
    coords: { lat: 52.2873, lng: 76.9674 },
    mapUrl: "https://maps.google.com/maps?ll=52.2873,76.9674&z=12&output=embed&hl=ru&iwloc=near",
    openUrl:
      "https://www.google.com/maps?q=%D1%83%D0%BB.+%D0%9A%D0%B0%D0%B8%D1%80%D0%B1%D0%B0%D0%B5%D0%B2%D0%B0+72,+%D0%9F%D0%B0%D0%B2%D0%BB%D0%BE%D0%B4%D0%B0%D1%80&hl=ru",
  },
];

export function LocationsSection() {
  const { locale } = useExperience();
  const [activeId, setActiveId] = useState<Studio["id"]>("astana");
  const activeStudio = useMemo(
    () => studios.find((studio) => studio.id === activeId) ?? studios[0],
    [activeId],
  );

  const localeKey = locale === "ru" ? "ru" : locale === "kz" ? "kz" : "en";
  const t = (copy: LocalizedCopy) => copy[localeKey];
  const addressValue = t(activeStudio.address);
  const hoursValue = t(activeStudio.hours);
  const descriptionValue = activeStudio.description ? t(activeStudio.description) : null;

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

  const isAstana = activeStudio.id === "astana";
  const compositionShift = isAstana ? 130 : -130;
  const mobileMapOffset = isAstana ? "" : "translate-x-40 sm:translate-x-0";
  const mapShift = {
    x: (activeStudio.coords.lng - 74.5) * 12 + compositionShift,
    y: (activeStudio.coords.lat - 51.7) * -10,
  };

  return (
    <section
      id="locations"
      className="relative overflow-hidden bg-gradient-to-b from-[#fff7f1] via-[#f6e5dc] to-[#f1d8ce] py-20 sm:py-24 lg:py-32"
    >
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_15%_18%,rgba(255,228,219,0.55),transparent_52%),radial-gradient(circle_at_85%_12%,rgba(255,241,234,0.55),transparent_50%)]" />
      <div className="absolute inset-0 overflow-hidden" aria-hidden>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStudio.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="absolute inset-0"
            data-map-style={JSON.stringify(MAP_STYLE)}
          >
            <motion.div
              animate={{ x: mapShift.x, y: mapShift.y }}
              transition={{ duration: 1.2, ease: "easeInOut" }}
              className="absolute left-1/2 top-1/2 h-[125%] w-[150%] -translate-x-1/2 -translate-y-1/2"
            >
              <div className={`h-full w-full ${mobileMapOffset}`}>
                <iframe
                  title={`${activeStudio.city.en} map`}
                  src={activeStudio.mapUrl}
                  className="h-full w-full pointer-events-none select-none grayscale saturate-[0.08] contrast-[0.82] brightness-[1.08] blur-[3px] opacity-60 sm:blur-[2px]"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500 ${
          isAstana
            ? "bg-gradient-to-r from-[#fff8f2]/95 via-[#f3ded2]/55 to-transparent"
            : "bg-gradient-to-l from-[#fff8f2]/95 via-[#f3ded2]/55 to-transparent"
        } sm:from-[#fff7f1]/92 sm:via-[#f2dbcf]/48`}
      />

      <div className="relative z-10 flex min-h-[560px] items-center px-6 sm:px-10 lg:px-16">
        <div className={`w-full ${isAstana ? "lg:pl-24" : "lg:pr-24"}`}>
          <div
            className={`flex flex-col gap-8 sm:gap-10 ${
              isAstana ? "items-start text-left" : "items-start text-left lg:items-end lg:text-right"
            }`}
          >
            <div className={`flex flex-col gap-4 ${isAstana ? "items-start" : "items-start lg:items-end"}`}>
              <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.36em] text-[rgba(58,44,41,0.6)] sm:text-[12px]">
                <span className="h-7 w-px bg-[rgba(58,44,41,0.28)]" aria-hidden />
                <span>{label}</span>
              </div>
              <div
                className="flex items-center gap-8 text-[11px] font-semibold uppercase tracking-[0.36em] text-[rgba(58,44,41,0.52)] sm:text-[12px]"
                aria-label={locale === "ru" ? "Выберите город" : locale === "kz" ? "Қаланы таңдаңыз" : "Select city"}
              >
                {studios.map((studio) => {
                  const isActive = activeStudio.id === studio.id;
                  return (
                    <button
                      key={studio.id}
                      type="button"
                      onClick={() => setActiveId(studio.id)}
                      aria-pressed={isActive}
                      className={`relative pb-1 transition-colors ${
                        isActive
                          ? "text-[rgba(46,34,31,0.92)]"
                          : "text-[rgba(58,44,41,0.4)] hover:text-[rgba(58,44,41,0.7)]"
                      }`}
                    >
                      {t(studio.city)}
                      <span
                        className={`absolute -bottom-0.5 left-0 right-0 h-px origin-left bg-[rgba(58,44,41,0.6)] transition-transform duration-[450ms] ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeStudio.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6, transition: { duration: 0.2 } }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className={`flex max-w-[600px] flex-col gap-7 ${isAstana ? "items-start" : "items-start lg:items-end"}`}
              >
                <div className="font-display text-[42px] leading-[1.02] text-[rgba(58,44,41,0.9)] sm:text-[56px] lg:text-[84px]">
                  <span className="block uppercase tracking-[0.16em]">{t(activeStudio.heroAddressLine1)}</span>
                  <span className="block uppercase tracking-[0.22em]">{t(activeStudio.heroAddressLine2)}</span>
                </div>

                {descriptionValue ? (
                  <p className="text-[15px] leading-[1.9] text-[rgba(42,30,27,0.72)] sm:text-[16px] lg:text-[18px]">
                    {descriptionValue}
                  </p>
                ) : null}

                <div
                  className={`flex flex-col gap-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[rgba(58,44,41,0.55)] ${
                    isAstana ? "items-start" : "items-start lg:items-end"
                  }`}
                >
                  <div>
                    <div>{locale === "ru" ? "Адрес" : locale === "kz" ? "Мекенжай" : "Address"}</div>
                    <div className="mt-2 text-[14px] font-light normal-case tracking-normal text-[rgba(42,30,27,0.78)] sm:text-[15px]">
                      {addressValue}
                    </div>
                  </div>
                  <div>
                    <div>{locale === "ru" ? "График" : locale === "kz" ? "Уақыт" : "Hours"}</div>
                    <div className="mt-2 text-[14px] font-light normal-case tracking-normal text-[rgba(42,30,27,0.78)] sm:text-[15px]">
                      {hoursValue}
                    </div>
                  </div>
                  <div>
                    <div>{locale === "ru" ? "Телефон" : locale === "kz" ? "Телефон" : "Phone"}</div>
                    <div className="mt-2 text-[14px] font-light normal-case tracking-normal text-[rgba(42,30,27,0.78)] sm:text-[15px]">
                      {activeStudio.phone}
                    </div>
                  </div>
                </div>

                <div
                  className={`flex flex-col gap-2 text-[12px] font-semibold uppercase tracking-[0.2em] text-[rgba(58,44,41,0.6)] ${
                    isAstana ? "items-start" : "items-start lg:items-end"
                  }`}
                >
                  <a
                    href={activeStudio.openUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 underline decoration-rose/40 underline-offset-6 transition hover:text-[rgba(58,44,41,0.85)]"
                  >
                    Open in Google Maps →
                  </a>
                  <button
                    onClick={copyAddress}
                    className="inline-flex items-center gap-2 underline decoration-rose/40 underline-offset-6 transition hover:text-[rgba(58,44,41,0.85)]"
                  >
                    Copy taxi address →
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
