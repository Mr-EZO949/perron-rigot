"use client";

import {
  createContext,
  useContext,
  useMemo,
  useState,
} from "react";
import { contentByLocale, cityCopy, timeSlots } from "@/data/content";
import { services } from "@/data/services";
import {
  City,
  Locale,
  defaultCity,
  defaultLocale,
  locales,
  cities,
  formatPrice,
} from "@/lib/i18n";
import type { SiteCopy } from "@/data/content";

type ExperienceContextValue = {
  locale: Locale;
  city: City;
  setLocale: (locale: Locale) => void;
  setCity: (city: City) => void;
  copy: SiteCopy;
  cityDetails: typeof cityCopy;
  services: typeof services;
  timeSlots: typeof timeSlots;
  formatPrice: (value: number) => string;
  buildWhatsAppLink: (message: string, city?: City) => string;
};

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+7 702 999 9483";
const ASTANA_BOOKING_WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_ASTANA_BOOKING_WHATSAPP_NUMBER || "+7 775 555 5160";

export const ExperienceProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [locale, setLocale] = useState<Locale>(defaultLocale);
  const [city, setCity] = useState<City>(defaultCity);

  const value = useMemo<ExperienceContextValue>(() => {
    const buildWhatsAppLink = (message: string, city?: City) => {
      const number = city === "astana" ? ASTANA_BOOKING_WHATSAPP_NUMBER : WHATSAPP_NUMBER;
      return `https://wa.me/${number.replace(/\D/g, "")}?text=${encodeURIComponent(
        message,
      )}`;
    };

    return {
      locale,
      city,
      setLocale,
      setCity,
      copy: contentByLocale[locale],
      cityDetails: cityCopy,
      services,
      timeSlots,
      formatPrice: (value: number) => formatPrice(value, locale),
      buildWhatsAppLink,
    };
  }, [city, locale]);

  return (
    <ExperienceContext.Provider value={value}>
      {children}
    </ExperienceContext.Provider>
  );
};

export const useExperience = () => {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used within ExperienceProvider");
  }
  return ctx;
};

export const useCityOptions = () =>
  cities.map((city) => ({
    value: city,
    label: cityCopy[city].label,
  }));

export const useLanguageOptions = () =>
  locales.map((code) => ({
    value: code,
    label: code.toUpperCase(),
  }));
