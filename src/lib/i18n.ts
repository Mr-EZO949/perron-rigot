export type Locale = "en" | "ru" | "kz";
export type City = "astana" | "pavlodar";

export const locales: Locale[] = ["en", "ru", "kz"];
export const cities: City[] = ["astana", "pavlodar"];

export const defaultLocale: Locale = "ru";
export const defaultCity: City = "pavlodar";

export const formatPrice = (value: number, locale: Locale) =>
  new Intl.NumberFormat(locale === "en" ? "en-US" : "ru-RU", {
    style: "currency",
    currency: "KZT",
    maximumFractionDigits: 0,
  }).format(value);
