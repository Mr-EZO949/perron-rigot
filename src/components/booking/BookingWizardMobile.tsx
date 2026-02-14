"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronLeft, Home, Search } from "lucide-react";
import { useMemo, useReducer, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useExperience,
} from "@/components/providers/ExperienceProvider";
import { categoryLabels, type ServiceCategory } from "@/data/services";
import type { City } from "@/lib/i18n";
import {
  formatKzPhoneInput,
  isValidKzPhone,
  KZ_PHONE_EXAMPLE,
  KZ_PHONE_PATTERN,
} from "@/lib/phone";

type BookingMethod = "wax" | "laser";

type BookingService = {
  id: string;
  categoryId: ServiceCategory;
  name: string;
  durationMin: number;
  basePrice: number;
  tags: string[];
  oldBasePrice?: number;
};

type AvailabilityDay = {
  dateISO: string;
  dayLabel: string;
  dateLabel: string;
  slots: string[];
};

type Selections = {
  city: City | "";
  method: BookingMethod;
  categoryId: ServiceCategory | "";
  serviceIds: string[];
  dateISO: string;
  time: string;
  fullName: string;
  phone: string;
  email: string;
  comment: string;
  acceptedPolicy: boolean;
};

type WizardState = {
  currentStep: number;
  direction: 1 | -1;
  selections: Selections;
};

type Action =
  | { type: "BACK" }
  | { type: "NEXT" }
  | { type: "SET_STEP"; step: number; direction?: 1 | -1 }
  | { type: "SET_CITY"; city: City }
  | { type: "SET_METHOD"; method: BookingMethod }
  | { type: "SET_CATEGORY"; categoryId: ServiceCategory }
  | { type: "TOGGLE_SERVICE"; serviceId: string }
  | { type: "SET_DATE"; dateISO: string }
  | { type: "SET_TIME"; time: string }
  | {
      type: "SET_CLIENT_FIELD";
      field: "fullName" | "phone" | "email" | "comment";
      value: string;
    }
  | { type: "SET_ACCEPT_POLICY"; value: boolean };

const STEPS = [
  "Choose city",
  "Choose procedure",
  "Choose date & time",
  "Your details",
] as const;

function toISODate(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function generateAvailability(): AvailabilityDay[] {
  const dayFormatter = new Intl.DateTimeFormat("en-US", { weekday: "short" });
  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  });

  const presetSlots = [
    ["10:00", "11:15", "13:00", "15:30", "17:45"],
    ["09:30", "10:45", "12:30", "16:00", "18:00"],
    ["10:30", "12:00", "14:15", "16:30", "19:00"],
  ];

  return Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() + index);
    return {
      dateISO: toISODate(date),
      dayLabel: dayFormatter.format(date),
      dateLabel: dateFormatter.format(date),
      slots: presetSlots[index % presetSlots.length],
    };
  });
}

const AVAILABILITY = generateAvailability();

function reducer(state: WizardState, action: Action): WizardState {
  switch (action.type) {
    case "BACK":
      return {
        ...state,
        currentStep: Math.max(0, state.currentStep - 1),
        direction: -1,
      };
    case "NEXT":
      return {
        ...state,
        currentStep: Math.min(STEPS.length - 1, state.currentStep + 1),
        direction: 1,
      };
    case "SET_STEP":
      return {
        ...state,
        currentStep: action.step,
        direction:
          action.direction ?? (action.step >= state.currentStep ? 1 : -1),
      };
    case "SET_CITY":
      return {
        ...state,
        selections: {
          ...state.selections,
          city: action.city,
          dateISO: "",
          time: "",
        },
      };
    case "SET_METHOD":
      return {
        ...state,
        selections: {
          ...state.selections,
          method: action.method,
        },
      };
    case "SET_CATEGORY":
      return {
        ...state,
        selections: {
          ...state.selections,
          categoryId: action.categoryId,
          serviceIds: [],
          dateISO: "",
          time: "",
        },
      };
    case "TOGGLE_SERVICE": {
      const exists = state.selections.serviceIds.includes(action.serviceId);
      const serviceIds = exists
        ? state.selections.serviceIds.filter((id) => id !== action.serviceId)
        : [...state.selections.serviceIds, action.serviceId];

      return {
        ...state,
        selections: {
          ...state.selections,
          serviceIds,
          dateISO: "",
          time: "",
        },
      };
    }
    case "SET_DATE":
      return {
        ...state,
        selections: {
          ...state.selections,
          dateISO: action.dateISO,
          time: "",
        },
      };
    case "SET_TIME":
      return {
        ...state,
        selections: {
          ...state.selections,
          time: action.time,
        },
      };
    case "SET_CLIENT_FIELD":
      return {
        ...state,
        selections: {
          ...state.selections,
          [action.field]: action.value,
        },
      };
    case "SET_ACCEPT_POLICY":
      return {
        ...state,
        selections: {
          ...state.selections,
          acceptedPolicy: action.value,
        },
      };
    default:
      return state;
  }
}

function isStepValid(step: number, state: WizardState): boolean {
  const s = state.selections;
  if (step === 0) return Boolean(s.city);
  if (step === 1) return Boolean(s.categoryId) && s.serviceIds.length > 0;
  if (step === 2) return Boolean(s.dateISO && s.time);
  if (step === 3) {
    return Boolean(
      s.fullName.trim() &&
        isValidKzPhone(s.phone) &&
        s.acceptedPolicy &&
        s.city &&
        s.serviceIds.length > 0 &&
        s.dateISO &&
        s.time,
    );
  }
  return false;
}

function getPrice(basePrice: number, method: BookingMethod): number {
  if (method === "wax") return basePrice;
  return basePrice;
}

function OptionCard({
  selected,
  onClick,
  title,
  subtitle,
  darkSelected = false,
}: {
  selected: boolean;
  onClick: () => void;
  title: string;
  subtitle?: string;
  darkSelected?: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-2xl border px-4 py-4 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
        selected
          ? darkSelected
            ? "border-zinc-900 bg-zinc-900 text-white"
            : "border-rose-300 bg-rose-50 shadow-[0_10px_20px_rgba(232,169,195,0.25)]"
          : "border-zinc-200 bg-white hover:border-rose-200"
      }`}
      aria-pressed={selected}
    >
      <p className={`font-semibold ${selected && darkSelected ? "text-white" : "text-zinc-900"}`}>{title}</p>
      {subtitle ? (
        <p className={`mt-1 text-sm ${selected && darkSelected ? "text-zinc-200" : "text-zinc-600"}`}>{subtitle}</p>
      ) : null}
    </button>
  );
}

function PillOption({
  selected,
  label,
  onClick,
}: {
  selected: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
        selected
          ? "border-zinc-900 bg-zinc-900 text-white"
          : "border-zinc-300 bg-white text-zinc-700"
      }`}
      aria-pressed={selected}
    >
      {label}
    </button>
  );
}

function TimeSlot({
  selected,
  label,
  onClick,
}: {
  selected: boolean;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
        selected ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-700"
      }`}
      aria-pressed={selected}
      aria-label={`Choose time ${label}`}
    >
      {label}
    </button>
  );
}

function StepContainer({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-[24px] border border-zinc-200/80 bg-white/95 p-5 shadow-[0_24px_48px_rgba(24,24,27,0.08)]">
      <h2 className="font-display text-2xl text-zinc-900">{title}</h2>
      {subtitle ? <p className="mt-1 text-sm text-zinc-500">{subtitle}</p> : null}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function SummaryReceipt({
  cityLabel,
  method,
  category,
  services,
  date,
  time,
}: {
  cityLabel: string;
  method: BookingMethod;
  category?: string;
  services: BookingService[];
  date?: AvailabilityDay;
  time?: string;
}) {
  const totalPrice = services.reduce(
    (sum, item) => sum + getPrice(item.basePrice, method),
    0,
  );

  const rows = [
    { label: "City", value: cityLabel },
    { label: "Method", value: method === "wax" ? "Wax" : "Laser" },
    { label: "Category", value: category ?? "-" },
    {
      label: "Services",
      value:
        services.length === 0
          ? "-"
          : services.length === 1
            ? services[0].name
            : `${services.length} services selected`,
    },
    { label: "Date", value: date ? `${date.dayLabel}, ${date.dateLabel}` : "-" },
    { label: "Time", value: time || "-" },
  ];

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.14em] text-zinc-500">
        Booking Summary
      </p>
      <div className="mt-2 space-y-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="flex items-center justify-between border-b border-zinc-200/80 pb-2 text-sm last:border-none last:pb-0"
          >
            <span className="text-zinc-500">{row.label}</span>
            <span className="max-w-[62%] text-right font-medium text-zinc-900">
              {row.value}
            </span>
          </div>
        ))}
        <div className="flex items-center justify-between border-t border-zinc-300 pt-2">
          <span className="text-sm text-zinc-500">Total</span>
          <span className="font-semibold text-zinc-900">
            {totalPrice ? `${totalPrice.toLocaleString("ru-RU")}₸` : "-"}
          </span>
        </div>
      </div>
    </div>
  );
}

function ProgressHeader({
  step,
  total,
  onBack,
  chips,
  onJumpToStep,
  locale,
  setLocale,
  homeHref,
}: {
  step: number;
  total: number;
  onBack: () => void;
  chips: Array<{ label: string; step: number; visible: boolean }>;
  onJumpToStep: (step: number) => void;
  locale: string;
  setLocale: (locale: "en" | "ru" | "kz") => void;
  homeHref: string;
}) {
  const langs: Array<"en" | "ru" | "kz"> = ["en", "ru", "kz"];

  return (
    <header className="space-y-3">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          aria-label={step === 0 ? "Go back to home" : "Go back to previous step"}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-1 rounded-full border border-zinc-200 bg-white p-1">
          {langs.map((lang) => {
            const active = locale === lang;
            return (
              <button
                key={lang}
                type="button"
                onClick={() => setLocale(lang)}
                className={`rounded-full px-2 py-1 text-[10px] font-semibold uppercase transition ${
                  active
                    ? "bg-zinc-900 text-white"
                    : "text-zinc-600 hover:bg-zinc-100"
                }`}
                aria-label={`Switch language to ${lang.toUpperCase()}`}
              >
                {lang}
              </button>
            );
          })}
        </div>

        <a
          href={homeHref}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          aria-label="Back to home"
        >
          <Home className="h-4 w-4" />
        </a>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.14em] text-zinc-500">
            Step {step + 1} of {total}
          </p>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: total }, (_, index) => (
              <span
                key={index}
                className={`h-1.5 w-5 rounded-full ${
                  index <= step ? "bg-zinc-900" : "bg-zinc-200"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
        </div>

        {step >= 1 ? (
          <div className="mt-2 flex flex-wrap gap-2">
            {chips
              .filter((chip) => chip.visible)
              .map((chip) => (
                <button
                  key={`${chip.step}-${chip.label}`}
                  type="button"
                  onClick={() => onJumpToStep(chip.step)}
                  className="rounded-full border border-zinc-300 bg-white px-3 py-1 text-xs text-zinc-700 transition hover:border-zinc-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                >
                  {chip.label}
                </button>
              ))}
          </div>
        ) : null}
      </div>
    </header>
  );
}

export function BookingWizardMobile() {
  const { locale, city, setCity, setLocale, cityDetails, services, buildWhatsAppLink } =
    useExperience();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);
  const [showStepError, setShowStepError] = useState(false);

  const [state, dispatch] = useReducer(reducer, {
    currentStep: 0,
    direction: 1,
    selections: {
      city: "pavlodar",
      method: "wax",
      categoryId: "signature",
      serviceIds: [],
      dateISO: "",
      time: "",
      fullName: "",
      phone: "",
      email: "",
      comment: "",
      acceptedPolicy: false,
    },
  });

  const comboName =
    locale === "ru"
      ? "Идеальный силуэт"
      : locale === "kz"
        ? "Мінсіз силуэт"
        : "Perfect Silhouette";
  const comboTag =
    locale === "ru"
      ? "СИГНАТУРНЫЙ КОМБО"
      : locale === "kz"
        ? "СИГНАТУРЛЫ КОМБО"
        : "SIGNATURE COMBO";

  const availableServices = useMemo<BookingService[]>(() => {
    const selectedCity = state.selections.city || city;
    const core = services
      .filter(
        (service) =>
          !service.availableCities || service.availableCities.includes(selectedCity),
      )
      .map((service) => ({
        id: service.id,
        categoryId: service.category,
        name: service.name[locale],
        durationMin: service.duration,
        basePrice: service.price[selectedCity],
        tags: service.tags ?? [],
      }));

    const combo: BookingService = {
      id: "signature-combo",
      categoryId: "signature",
      name: comboName,
      durationMin: 45,
      basePrice: 10000,
      oldBasePrice: 14000,
      tags: [comboTag, "most-booked"],
    };

    return [combo, ...core];
  }, [city, comboName, comboTag, locale, services, state.selections.city]);

  const availableCategories = useMemo(() => {
    return Array.from(
      new Set(availableServices.map((service) => service.categoryId)),
    );
  }, [availableServices]);

  const selectedCategoryLabel =
    state.selections.categoryId
      ? categoryLabels[state.selections.categoryId][locale]
      : undefined;

  const filteredServices = useMemo(() => {
    const byCategory = availableServices.filter(
      (service) => service.categoryId === state.selections.categoryId,
    );

    const prioritized = [...byCategory].sort((a, b) => {
      const aCombo = a.id === "signature-combo" ? 1 : 0;
      const bCombo = b.id === "signature-combo" ? 1 : 0;
      if (aCombo !== bCombo) return bCombo - aCombo;
      return a.basePrice - b.basePrice;
    });

    if (!searchQuery.trim()) return prioritized;
    const query = searchQuery.toLowerCase();
    return prioritized.filter(
      (service) =>
        service.name.toLowerCase().includes(query) ||
        service.tags.some((tag) => tag.toLowerCase().includes(query)),
    );
  }, [availableServices, searchQuery, state.selections.categoryId]);

  const selectedServices = useMemo(() => {
    return availableServices.filter((service) =>
      state.selections.serviceIds.includes(service.id),
    );
  }, [availableServices, state.selections.serviceIds]);

  const selectedServicesTotal = useMemo(() => {
    return selectedServices.reduce(
      (sum, item) => sum + getPrice(item.basePrice, state.selections.method),
      0,
    );
  }, [selectedServices, state.selections.method]);

  const selectedDate = useMemo(
    () => AVAILABILITY.find((day) => day.dateISO === state.selections.dateISO),
    [state.selections.dateISO],
  );

  const currentCity = state.selections.city || city;
  const cityLabel = cityDetails[currentCity].label[locale];
  const validNow = isStepValid(state.currentStep, state);

  const chips = [
    { label: `City: ${cityLabel}`, step: 0, visible: Boolean(currentCity) },
    {
      label: `Method: ${state.selections.method === "wax" ? "Wax" : "Laser"}`,
      step: 1,
      visible: true,
    },
    {
      label: selectedCategoryLabel
        ? `Category: ${selectedCategoryLabel}`
        : "Category",
      step: 1,
      visible: Boolean(selectedCategoryLabel),
    },
    {
      label:
        selectedServices.length === 0
          ? "Services"
          : selectedServices.length === 1
            ? `Service: ${selectedServices[0].name}`
            : `${selectedServices.length} services`,
      step: 1,
      visible: selectedServices.length > 0,
    },
    {
      label:
        selectedDate && state.selections.time
          ? `${selectedDate.dateLabel} ${state.selections.time}`
          : "Date & Time",
      step: 2,
      visible: Boolean(selectedDate && state.selections.time),
    },
  ];

  const handleBack = () => {
    if (state.currentStep === 0) {
      router.push("/");
      return;
    }
    dispatch({ type: "BACK" });
  };

  const handleContinue = () => {
    if (!validNow) {
      setShowStepError(true);
      return;
    }
    setShowStepError(false);
    if (state.currentStep < STEPS.length - 1) {
      dispatch({ type: "NEXT" });
    }
  };

  const handleConfirm = () => {
    if (!isStepValid(3, state)) return;

    const payload = {
      source: "mobile-wizard-frontend",
      createdAt: new Date().toISOString(),
      selections: {
        city: currentCity,
        method: state.selections.method,
        categoryId: state.selections.categoryId,
        serviceIds: state.selections.serviceIds,
        dateISO: state.selections.dateISO,
        time: state.selections.time,
      },
      client: {
        fullName: state.selections.fullName,
        phone: state.selections.phone,
        email: state.selections.email || null,
        comment: state.selections.comment || null,
      },
      summary: {
        city: cityLabel,
        method: state.selections.method,
        category: selectedCategoryLabel ?? null,
        services: selectedServices.map((service) => service.name),
        totalPrice: selectedServicesTotal || null,
      },
    };

    console.log("booking_payload", payload);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#fffdfa] via-[#fff8f8] to-[#fff1f6] px-4 pb-8 pt-6">
        <div className="mx-auto flex min-h-[86vh] w-full max-w-[430px] flex-col items-center justify-center rounded-[28px] border border-zinc-200/80 bg-white/90 p-8 text-center shadow-[0_28px_56px_rgba(24,24,27,0.08)]">
          <CheckCircle2 className="h-16 w-16 text-zinc-900" aria-hidden="true" />
          <h1 className="mt-5 font-display text-4xl text-zinc-900">Booked!</h1>
          <p className="mt-2 text-sm text-zinc-600">
            {selectedDate?.dayLabel}, {selectedDate?.dateLabel} at {state.selections.time}
          </p>
          <p className="text-sm text-zinc-600">
            {selectedServices.length === 1
              ? selectedServices[0].name
              : `${selectedServices.length} services selected`}
          </p>
          <p className="text-sm text-zinc-600">{cityLabel}</p>

          <button
            type="button"
            className="mt-8 w-full rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            onClick={() => router.push("/")}
          >
            Back to home
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-[#fffdfa] via-[#fff8f8] to-[#fff1f6] px-4 pb-40 pt-5">
      <div className="mx-auto w-full max-w-[430px]">
        <ProgressHeader
          step={state.currentStep}
          total={STEPS.length}
          onBack={handleBack}
          chips={chips}
          onJumpToStep={(step) => dispatch({ type: "SET_STEP", step })}
          locale={locale}
          setLocale={setLocale}
          homeHref="/"
        />

        <div className="relative mt-4 overflow-hidden">
          <AnimatePresence mode="wait" custom={state.direction}>
            <motion.div
              key={state.currentStep}
              custom={state.direction}
              initial={{ x: state.direction > 0 ? 32 : -32, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: state.direction > 0 ? -32 : 32, opacity: 0 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              {state.currentStep === 0 ? (
                <StepContainer
                  title="Choose city"
                  subtitle="Select where you want to book"
                >
                  <div className="space-y-3">
                    <a
                      href={buildWhatsAppLink("Hi! I want to book in Astana.")}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Book Astana on WhatsApp"
                      className="block rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-left transition hover:border-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                    >
                      <p className="font-semibold text-zinc-900">
                        {cityDetails.astana.label[locale]}
                      </p>
                      <p className="mt-1 text-sm text-zinc-600">
                        {cityDetails.astana.schedule[locale]}
                      </p>
                      <p className="mt-2 text-xs text-zinc-500">Opens WhatsApp booking</p>
                    </a>
                    <OptionCard
                      selected={currentCity === "pavlodar"}
                      onClick={() => {
                        dispatch({ type: "SET_CITY", city: "pavlodar" });
                        setCity("pavlodar");
                      }}
                      title={cityDetails.pavlodar.label[locale]}
                      subtitle={cityDetails.pavlodar.schedule[locale]}
                      darkSelected
                    />
                  </div>
                </StepContainer>
              ) : null}

              {state.currentStep === 1 ? (
                <StepContainer
                  title="Choose procedure"
                  subtitle="Method + category + multiple services"
                >
                  <div className="space-y-3">
                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-2">
                      <div
                        className="grid grid-cols-2 gap-2"
                        role="tablist"
                        aria-label="Service method"
                      >
                        <button
                          type="button"
                          role="tab"
                          aria-selected={state.selections.method === "wax"}
                          onClick={() =>
                            dispatch({ type: "SET_METHOD", method: "wax" })
                          }
                          className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                            state.selections.method === "wax"
                              ? "bg-zinc-900 text-white"
                              : "bg-white text-zinc-700"
                          }`}
                        >
                          Wax
                        </button>
                        <button
                          type="button"
                          role="tab"
                          aria-selected={state.selections.method === "laser"}
                          onClick={() =>
                            dispatch({ type: "SET_METHOD", method: "laser" })
                          }
                          className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                            state.selections.method === "laser"
                              ? "bg-zinc-900 text-white"
                              : "bg-white text-zinc-700"
                          }`}
                        >
                          Laser
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {availableCategories.map((category) => (
                        <PillOption
                          key={category}
                          selected={state.selections.categoryId === category}
                          label={categoryLabels[category][locale]}
                          onClick={() =>
                            dispatch({ type: "SET_CATEGORY", categoryId: category })
                          }
                        />
                      ))}
                    </div>

                    <label className="relative block">
                      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
                      <input
                        aria-label="Search services"
                        placeholder="Search service"
                        value={searchQuery}
                        onChange={(event) => setSearchQuery(event.target.value)}
                        className="w-full rounded-xl border border-zinc-200 bg-zinc-50 px-9 py-2.5 text-sm text-zinc-800 outline-none placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-rose-300"
                      />
                    </label>

                    <div className="max-h-[56vh] space-y-2 overflow-y-auto pr-1">
                      {filteredServices.map((service) => {
                        const isSelected = state.selections.serviceIds.includes(
                          service.id,
                        );
                        const isCombo = service.id === "signature-combo";
                        const price = getPrice(
                          service.basePrice,
                          state.selections.method,
                        );
                        const oldPrice = service.oldBasePrice
                          ? getPrice(service.oldBasePrice, state.selections.method)
                          : undefined;

                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() =>
                              dispatch({
                                type: "TOGGLE_SERVICE",
                                serviceId: service.id,
                              })
                            }
                            className={`w-full rounded-2xl border px-4 py-3 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
                              isSelected
                                ? "border-zinc-900 bg-zinc-900 text-white"
                                : "border-zinc-200 bg-white"
                            }`}
                            aria-pressed={isSelected}
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                {isCombo ? (
                                  <span className="inline-block rounded-full border border-rose-300 bg-rose-100 px-2 py-0.5 text-[10px] font-semibold tracking-[0.1em] text-rose-700">
                                    {comboTag}
                                  </span>
                                ) : null}
                                <p className="mt-1 font-medium">{service.name}</p>
                                <p
                                  className={`text-xs ${
                                    isSelected ? "text-zinc-200" : "text-zinc-500"
                                  }`}
                                >
                                  {service.durationMin} min
                                </p>
                              </div>
                              <div className="text-right">
                                {oldPrice ? (
                                  <p className="text-xs text-zinc-400 line-through">
                                    {oldPrice.toLocaleString("ru-RU")}₸
                                  </p>
                                ) : null}
                                <p className="text-sm font-semibold">
                                  {price.toLocaleString("ru-RU")}₸
                                </p>
                              </div>
                            </div>
                            {service.tags.length ? (
                              <div className="mt-2 flex flex-wrap gap-1">
                                {service.tags.map((tag) => (
                                  <span
                                    key={tag}
                                    className={`rounded-full px-2 py-0.5 text-[11px] ${
                                      isSelected
                                        ? "bg-white/15 text-zinc-100"
                                        : "bg-zinc-100 text-zinc-600"
                                    }`}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </button>
                        );
                      })}
                      {filteredServices.length === 0 ? (
                        <p className="rounded-xl border border-dashed border-zinc-300 px-3 py-6 text-center text-sm text-zinc-500">
                          No services found.
                        </p>
                      ) : null}
                      {showStepError && state.currentStep === 1 && !validNow ? (
                        <p className="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-700">
                          Please choose a section and at least one service.
                        </p>
                      ) : null}
                    </div>
                  </div>
                </StepContainer>
              ) : null}

              {state.currentStep === 2 ? (
                <StepContainer
                  title="Choose date & time"
                  subtitle="Available slots for next 7 days"
                >
                  <div className="space-y-3">
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {AVAILABILITY.map((day) => (
                        <button
                          key={day.dateISO}
                          type="button"
                          onClick={() =>
                            dispatch({ type: "SET_DATE", dateISO: day.dateISO })
                          }
                          className={`min-w-[74px] rounded-2xl border px-3 py-2 text-left transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
                            state.selections.dateISO === day.dateISO
                              ? "border-zinc-900 bg-zinc-900 text-white"
                              : "border-zinc-200 bg-white text-zinc-700"
                          }`}
                          aria-pressed={state.selections.dateISO === day.dateISO}
                        >
                          <p className="text-xs">{day.dayLabel}</p>
                          <p className="text-sm font-medium">{day.dateLabel}</p>
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {(selectedDate?.slots ?? []).map((slot) => (
                        <TimeSlot
                          key={slot}
                          label={slot}
                          selected={state.selections.time === slot}
                          onClick={() => dispatch({ type: "SET_TIME", time: slot })}
                        />
                      ))}
                    </div>
                    {!selectedDate ? (
                      <p className="text-sm text-zinc-500">
                        Pick a day to reveal available times.
                      </p>
                    ) : null}
                  </div>
                </StepContainer>
              ) : null}

              {state.currentStep === 3 ? (
                <StepContainer
                  title="Client details"
                  subtitle="Confirm your booking information"
                >
                  <div className="space-y-3">
                    <label className="block text-sm text-zinc-700">
                      Full name
                      <input
                        value={state.selections.fullName}
                        onChange={(event) =>
                          dispatch({
                            type: "SET_CLIENT_FIELD",
                            field: "fullName",
                            value: event.target.value,
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                        required
                        aria-label="Full name"
                      />
                    </label>

                    <label className="block text-sm text-zinc-700">
                      Phone
                      <input
                        value={state.selections.phone}
                        onChange={(event) =>
                          dispatch({
                            type: "SET_CLIENT_FIELD",
                            field: "phone",
                            value: formatKzPhoneInput(event.target.value),
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                        required
                        aria-label="Phone"
                        inputMode="tel"
                        pattern={KZ_PHONE_PATTERN}
                        placeholder={KZ_PHONE_EXAMPLE}
                        title={`Use format ${KZ_PHONE_EXAMPLE}`}
                        maxLength={16}
                      />
                      {state.selections.phone &&
                      !isValidKzPhone(state.selections.phone) ? (
                        <p className="mt-1 text-xs text-rose-600">
                          Use format {KZ_PHONE_EXAMPLE}
                        </p>
                      ) : null}
                    </label>

                    <label className="block text-sm text-zinc-700">
                      Email (optional)
                      <input
                        value={state.selections.email}
                        onChange={(event) =>
                          dispatch({
                            type: "SET_CLIENT_FIELD",
                            field: "email",
                            value: event.target.value,
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                        aria-label="Email"
                        inputMode="email"
                      />
                    </label>

                    <label className="block text-sm text-zinc-700">
                      Comment (optional)
                      <textarea
                        value={state.selections.comment}
                        onChange={(event) =>
                          dispatch({
                            type: "SET_CLIENT_FIELD",
                            field: "comment",
                            value: event.target.value,
                          })
                        }
                        className="mt-1 w-full rounded-xl border border-zinc-200 bg-white px-3 py-2.5 outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
                        aria-label="Comment"
                        rows={3}
                      />
                    </label>

                    <label className="flex items-start gap-2 rounded-xl border border-zinc-200 px-3 py-2 text-sm text-zinc-700">
                      <input
                        type="checkbox"
                        checked={state.selections.acceptedPolicy}
                        onChange={(event) =>
                          dispatch({
                            type: "SET_ACCEPT_POLICY",
                            value: event.target.checked,
                          })
                        }
                        className="mt-1 h-4 w-4 rounded border-zinc-300 text-zinc-900 focus:ring-rose-300"
                        aria-label="Agree to cancellation policy"
                      />
                      <span>I agree to cancellation policy</span>
                    </label>

                    <SummaryReceipt
                      cityLabel={cityLabel}
                      method={state.selections.method}
                      category={selectedCategoryLabel}
                      services={selectedServices}
                      date={selectedDate}
                      time={state.selections.time}
                    />
                  </div>
                </StepContainer>
              ) : null}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-zinc-200 bg-white/95 px-4 py-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] backdrop-blur-sm">
        <div className="mx-auto flex w-full max-w-[430px] gap-2">
          <button
            type="button"
            onClick={handleBack}
            className="w-1/3 rounded-full border border-zinc-300 px-4 py-3 text-sm text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          >
            Back
          </button>

          {state.currentStep === 3 ? (
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!validNow}
              className="w-2/3 rounded-full bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              Confirm booking
            </button>
          ) : (
            <button
              type="button"
              onClick={handleContinue}
              className={`w-2/3 rounded-full px-4 py-3 text-sm font-medium text-white transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
                validNow
                  ? "bg-zinc-900 hover:bg-zinc-800"
                  : "bg-zinc-600 hover:bg-zinc-700"
              }`}
            >
              Continue
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
