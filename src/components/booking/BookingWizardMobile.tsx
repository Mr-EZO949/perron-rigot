"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ChevronLeft, Home, Search } from "lucide-react";
import { useEffect, useMemo, useReducer, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useExperience,
} from "@/components/providers/ExperienceProvider";
import { categoryLabels, type ServiceCategory } from "@/data/services";
import type { City, Locale } from "@/lib/i18n";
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
};

type AvailabilitySlot = {
  time: string;
  datetime: string;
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

const LOCALE_TO_INTL: Record<Locale, string> = {
  en: "en-US",
  ru: "ru-RU",
  kz: "kk-KZ",
};
const DEFAULT_APPOINTMENT_DURATION_MIN = 30;
const TOTAL_STEPS = 4;

function buildAvailabilityDays(locale: Locale, dateIsoList: string[]): AvailabilityDay[] {
  const resolvedLocale = LOCALE_TO_INTL[locale];
  const dayFormatter = new Intl.DateTimeFormat(resolvedLocale, { weekday: "short" });
  const dateFormatter = new Intl.DateTimeFormat(resolvedLocale, {
    month: "short",
    day: "numeric",
  });

  return dateIsoList
    .map((dateISO) => {
      const date = new Date(`${dateISO}T00:00:00`);
      return {
        dateISO,
        dayLabel: dayFormatter.format(date),
        dateLabel: dateFormatter.format(date),
      };
    })
    .sort((a, b) => a.dateISO.localeCompare(b.dateISO));
}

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
        currentStep: Math.min(TOTAL_STEPS - 1, state.currentStep + 1),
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
  chooseTimeAria,
}: {
  selected: boolean;
  label: string;
  onClick: () => void;
  chooseTimeAria: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300 ${
        selected ? "bg-zinc-900 text-white" : "bg-zinc-100 text-zinc-700"
      }`}
      aria-pressed={selected}
      aria-label={`${chooseTimeAria} ${label}`}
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
  labels,
}: {
  cityLabel: string;
  method: BookingMethod;
  category?: string;
  services: BookingService[];
  date?: AvailabilityDay;
  time?: string;
  labels: {
    city: string;
    method: string;
    methodWax: string;
    methodLaser: string;
    category: string;
    services: string;
    serviceSingular: string;
    servicesSelected: string;
    date: string;
    time: string;
    bookingSummary: string;
    total: string;
  };
}) {
  const totalPrice = services.reduce(
    (sum, item) => sum + getPrice(item.basePrice, method),
    0,
  );

  const rows = [
    { label: labels.city, value: cityLabel },
    { label: labels.method, value: method === "wax" ? labels.methodWax : labels.methodLaser },
    { label: labels.category, value: category ?? "-" },
    {
      label: labels.services,
      value:
        services.length === 0
          ? "-"
          : services.length === 1
            ? `${labels.serviceSingular}: ${services[0].name}`
            : `${services.length} ${labels.servicesSelected}`,
    },
    { label: labels.date, value: date ? `${date.dayLabel}, ${date.dateLabel}` : "-" },
    { label: labels.time, value: time || "-" },
  ];

  return (
    <div className="rounded-2xl border border-zinc-200 bg-zinc-50/70 px-4 py-3">
      <p className="text-xs uppercase tracking-[0.14em] text-zinc-500">
        {labels.bookingSummary}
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
          <span className="text-sm text-zinc-500">{labels.total}</span>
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
  labels,
}: {
  step: number;
  total: number;
  onBack: () => void;
  chips: Array<{ label: string; step: number; visible: boolean }>;
  onJumpToStep: (step: number) => void;
  locale: string;
  setLocale: (locale: "en" | "ru" | "kz") => void;
  homeHref: string;
  labels: {
    goBackHome: string;
    goBackPrevious: string;
    switchLanguageTo: string;
    backToHome: string;
    stepOf: (step: number, total: number) => string;
  };
}) {
  const langs: Array<"en" | "ru" | "kz"> = ["en", "ru", "kz"];

  return (
    <header className="space-y-3">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          aria-label={step === 0 ? labels.goBackHome : labels.goBackPrevious}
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
                aria-label={`${labels.switchLanguageTo} ${lang.toUpperCase()}`}
              >
                {lang}
              </button>
            );
          })}
        </div>

        <a
          href={homeHref}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:bg-zinc-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
          aria-label={labels.backToHome}
        >
          <Home className="h-4 w-4" />
        </a>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <p className="text-xs uppercase tracking-[0.14em] text-zinc-500">
            {labels.stepOf(step + 1, total)}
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
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "submitting" | "ready" | "error"
  >("idle");
  const [submitFeedback, setSubmitFeedback] = useState<string | null>(null);
  const [validatedSignature, setValidatedSignature] = useState<string | null>(
    null,
  );
  const [availableDatesIso, setAvailableDatesIso] = useState<string[]>([]);
  const [availableSlots, setAvailableSlots] = useState<AvailabilitySlot[]>([]);
  const [loadingDates, setLoadingDates] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const t =
    locale === "ru"
      ? {
          stepChooseCity: "Выбор города",
          stepChooseProcedure: "Выбор процедуры",
          stepChooseDateTime: "Выбор даты и времени",
          stepYourDetails: "Ваши данные",
          city: "Город",
          method: "Метод",
          methodWax: "Воск",
          methodLaser: "Лазер",
          category: "Раздел",
          services: "Услуги",
          serviceSingular: "Услуга",
          servicesSelected: "услуг выбрано",
          date: "Дата",
          time: "Время",
          dateTime: "Дата и время",
          chooseCityTitle: "Выберите город",
          chooseCitySubtitle: "Где хотите записаться",
          opensWhatsAppBooking: "Откроется запись в WhatsApp",
          astanaWhatsAppMessage: "Здравствуйте! Хочу записаться в Астане.",
          astanaWhatsAppAria: "Записаться в Астане через WhatsApp",
          chooseProcedureTitle: "Выберите процедуру",
          chooseProcedureSubtitle: "Метод + раздел + несколько услуг",
          serviceMethodAria: "Метод услуги",
          searchServicesAria: "Поиск услуг",
          searchServicesPlaceholder: "Поиск услуги",
          comboTag: "СИГНАТУРНЫЙ КОМБО",
          minutesShort: "мин",
          noServicesFound: "Услуги не найдены.",
          chooseSectionError: "Выберите раздел и минимум одну услугу.",
          chooseDateTitle: "Выберите дату и время",
          chooseDateSubtitle: "Рабочее время 09:00–20:00, вторник — выходной.",
          chooseDateSubtitleAstana: "Рабочее время 10:00–21:00, без выходных.",
          pickDayHint: "Выберите день, чтобы увидеть свободное время.",
          chooseTimeAria: "Выбрать время",
          loadingDates: "Загружаем доступные даты...",
          loadingSlots: "Загружаем доступное время...",
          noDatesAvailable: "Для выбранных услуг нет доступных дат.",
          noSlotsAvailable: "На выбранную дату свободного времени нет.",
          clientDetailsTitle: "Данные клиента",
          clientDetailsSubtitle: "Проверьте данные записи",
          fullName: "Имя и фамилия",
          phone: "Телефон",
          emailOptional: "Email (необязательно)",
          commentOptional: "Комментарий (необязательно)",
          useFormat: "Используйте формат",
          policyAgree: "Я согласен(на) с правилами отмены",
          policyAgreeAria: "Согласиться с правилами отмены",
          bookingSummary: "СВОДКА ЗАПИСИ",
          total: "Итого",
          back: "Назад",
          continue: "Продолжить",
          confirmBooking: "Подтвердить запись",
          runConnectionCheck: "Проверить подключение",
          creatingBooking: "Создаем запись...",
          checkingConnection: "Проверяем подключение...",
          connectionOk: "Подключение к Altegio в порядке. Нажмите еще раз, чтобы создать запись.",
          booked: "Записано!",
          backToHomeButton: "На главную",
          backToHomeAria: "На главную",
          goBackHomeAria: "Вернуться на главную",
          goBackPreviousAria: "Назад к предыдущему шагу",
          switchLanguageTo: "Сменить язык на",
          stepOf: (step: number, total: number) => `Шаг ${step} из ${total}`,
        }
      : locale === "kz"
        ? {
            stepChooseCity: "Қаланы таңдау",
            stepChooseProcedure: "Процедураны таңдау",
            stepChooseDateTime: "Күн мен уақытты таңдау",
            stepYourDetails: "Сіздің деректеріңіз",
            city: "Қала",
            method: "Әдіс",
            methodWax: "Балауыз",
            methodLaser: "Лазер",
            category: "Бөлім",
            services: "Қызметтер",
            serviceSingular: "Қызмет",
            servicesSelected: "қызмет таңдалды",
            date: "Күні",
            time: "Уақыты",
            dateTime: "Күн мен уақыт",
            chooseCityTitle: "Қаланы таңдаңыз",
            chooseCitySubtitle: "Қай жерде жазыласыз",
            opensWhatsAppBooking: "WhatsApp арқылы жазылу ашылады",
            astanaWhatsAppMessage: "Сәлем! Астанада жазылғым келеді.",
            astanaWhatsAppAria: "Астанаға WhatsApp арқылы жазылу",
            chooseProcedureTitle: "Процедураны таңдаңыз",
            chooseProcedureSubtitle: "Әдіс + бөлім + бірнеше қызмет",
            serviceMethodAria: "Қызмет әдісі",
            searchServicesAria: "Қызмет іздеу",
            searchServicesPlaceholder: "Қызмет іздеу",
            comboTag: "СИГНАТУРЛЫ КОМБО",
            minutesShort: "мин",
            noServicesFound: "Қызметтер табылмады.",
            chooseSectionError: "Бөлімді және кемінде бір қызметті таңдаңыз.",
            chooseDateTitle: "Күн мен уақытты таңдаңыз",
            chooseDateSubtitle: "Жұмыс уақыты 09:00–20:00, сейсенбі — демалыс.",
            chooseDateSubtitleAstana: "Жұмыс уақыты 10:00–21:00, демалыссыз.",
            pickDayHint: "Бос уақыттарды көру үшін күнді таңдаңыз.",
            chooseTimeAria: "Уақытты таңдау",
            loadingDates: "Қолжетімді күндер жүктелуде...",
            loadingSlots: "Қолжетімді уақыт жүктелуде...",
            noDatesAvailable: "Таңдалған қызметтерге қолжетімді күндер жоқ.",
            noSlotsAvailable: "Таңдалған күнге бос уақыт жоқ.",
            clientDetailsTitle: "Клиент деректері",
            clientDetailsSubtitle: "Жазылу деректерін растаңыз",
            fullName: "Аты-жөні",
            phone: "Телефон",
            emailOptional: "Email (қосымша)",
            commentOptional: "Пікір (қосымша)",
            useFormat: "Формат",
            policyAgree: "Болдырмау ережелерімен келісемін",
            policyAgreeAria: "Болдырмау ережелерімен келісу",
            bookingSummary: "ЖАЗЫЛУ ҚОРЫТЫНДЫСЫ",
            total: "Жалпы",
            back: "Артқа",
            continue: "Жалғастыру",
            confirmBooking: "Жазылуды растау",
            runConnectionCheck: "Қосылымды тексеру",
            creatingBooking: "Жазылу жасалуда...",
            checkingConnection: "Қосылым тексерілуде...",
            connectionOk: "Altegio қосылымы дұрыс. Жазылуды жасау үшін тағы бір рет басыңыз.",
            booked: "Жазылдыңыз!",
            backToHomeButton: "Басты бетке",
            backToHomeAria: "Басты бетке",
            goBackHomeAria: "Басты бетке оралу",
            goBackPreviousAria: "Алдыңғы қадамға оралу",
            switchLanguageTo: "Тілді ауыстыру",
            stepOf: (step: number, total: number) => `${total}-ден ${step}-қадам`,
          }
        : {
            stepChooseCity: "Choose city",
            stepChooseProcedure: "Choose procedure",
            stepChooseDateTime: "Choose date & time",
            stepYourDetails: "Your details",
            city: "City",
            method: "Method",
            methodWax: "Wax",
            methodLaser: "Laser",
            category: "Category",
            services: "Services",
            serviceSingular: "Service",
            servicesSelected: "services selected",
            date: "Date",
            time: "Time",
            dateTime: "Date & Time",
            chooseCityTitle: "Choose city",
            chooseCitySubtitle: "Select where you want to book",
            opensWhatsAppBooking: "Opens WhatsApp booking",
            astanaWhatsAppMessage: "Hi! I want to book in Astana.",
            astanaWhatsAppAria: "Book Astana on WhatsApp",
            chooseProcedureTitle: "Choose procedure",
            chooseProcedureSubtitle: "Method + category + multiple services",
            serviceMethodAria: "Service method",
            searchServicesAria: "Search services",
            searchServicesPlaceholder: "Search service",
            comboTag: "SIGNATURE COMBO",
            minutesShort: "min",
            noServicesFound: "No services found.",
            chooseSectionError: "Please choose a section and at least one service.",
            chooseDateTitle: "Choose date & time",
            chooseDateSubtitle: "Working hours are 09:00–20:00, Tuesday is off.",
            chooseDateSubtitleAstana: "Working hours are 10:00–21:00, open daily.",
            pickDayHint: "Pick a day to reveal available times.",
            chooseTimeAria: "Choose time",
            loadingDates: "Loading available dates...",
            loadingSlots: "Loading available times...",
            noDatesAvailable: "No available dates for selected services.",
            noSlotsAvailable: "No available times for selected date.",
            clientDetailsTitle: "Client details",
            clientDetailsSubtitle: "Confirm your booking information",
            fullName: "Full name",
            phone: "Phone",
            emailOptional: "Email (optional)",
            commentOptional: "Comment (optional)",
            useFormat: "Use format",
            policyAgree: "I agree to cancellation policy",
            policyAgreeAria: "Agree to cancellation policy",
            bookingSummary: "BOOKING SUMMARY",
            total: "Total",
            back: "Back",
            continue: "Continue",
            confirmBooking: "Confirm booking",
            runConnectionCheck: "Run connection check",
            creatingBooking: "Creating booking...",
            checkingConnection: "Checking connection...",
            connectionOk: "Altegio connection looks good. Tap once more to create the booking.",
            booked: "Booked!",
            backToHomeButton: "Back to home",
            backToHomeAria: "Back to home",
            goBackHomeAria: "Go back to home",
            goBackPreviousAria: "Go back to previous step",
            switchLanguageTo: "Switch language to",
            stepOf: (step: number, total: number) => `Step ${step} of ${total}`,
          };
  const steps = [
    t.stepChooseCity,
    t.stepChooseProcedure,
    t.stepChooseDateTime,
    t.stepYourDetails,
  ] as const;

  const [state, dispatch] = useReducer(reducer, {
    currentStep: 0,
    direction: 1,
    selections: {
      city: "pavlodar",
      method: "wax",
      categoryId: "legs",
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

  const availableServices = useMemo<BookingService[]>(() => {
    const selectedCity = state.selections.city || city;
    const signatureComboOriginalPriceByCity: Record<City, number> = {
      astana: 20000,
      pavlodar: 14000,
    };
    return services
      .filter(
        (service) =>
          !service.availableCities || service.availableCities.includes(selectedCity),
      )
      .map((service) => ({
        id: service.id,
        categoryId: service.category,
        name: service.name[locale],
        durationMin: DEFAULT_APPOINTMENT_DURATION_MIN,
        basePrice: service.price[selectedCity],
        oldBasePrice:
          service.id === "signature-combo" &&
          signatureComboOriginalPriceByCity[selectedCity] > service.price[selectedCity]
            ? signatureComboOriginalPriceByCity[selectedCity]
            : undefined,
        tags: (service.tags ?? []).filter((tag) => tag !== "signature-combo"),
      }));
  }, [city, locale, services, state.selections.city]);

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
    const byCategory = availableServices.filter((service) => {
      const hasCategory = Boolean(state.selections.categoryId);
      if (!hasCategory) return service.id === "signature-combo";
      return service.categoryId === state.selections.categoryId || service.id === "signature-combo";
    });
    const sorted = [...byCategory].sort((a, b) => {
      const aCombo = a.id === "signature-combo" ? 1 : 0;
      const bCombo = b.id === "signature-combo" ? 1 : 0;
      if (aCombo !== bCombo) return bCombo - aCombo;
      return a.basePrice - b.basePrice;
    });
    if (!searchQuery.trim()) return sorted;
    const query = searchQuery.toLowerCase();
    return sorted.filter(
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

  const currentCity = state.selections.city || city;
  const availabilityLoadError = "Could not load availability.";
  const availability = useMemo(
    () => buildAvailabilityDays(locale, availableDatesIso),
    [locale, availableDatesIso],
  );
  const selectedDate = useMemo(
    () => availability.find((day) => day.dateISO === state.selections.dateISO),
    [availability, state.selections.dateISO],
  );
  const selectedSlotDatetime = useMemo(
    () =>
      availableSlots.find((slot) => slot.time === state.selections.time)?.datetime,
    [availableSlots, state.selections.time],
  );

  useEffect(() => {
    let isCancelled = false;

    const loadDates = async () => {
      if (state.selections.serviceIds.length === 0) {
        setAvailableDatesIso([]);
        setAvailableSlots([]);
        return;
      }
      setLoadingDates(true);
      try {
        const response = await fetch("/api/bookings/availability", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            city: currentCity,
            serviceIds: state.selections.serviceIds,
          }),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result?.error || availabilityLoadError);
        }
        if (isCancelled) return;
        const dates = Array.isArray(result.dates) ? result.dates : [];
        setAvailableDatesIso(dates);
        if (state.selections.dateISO && !dates.includes(state.selections.dateISO)) {
          dispatch({ type: "SET_DATE", dateISO: "" });
        }
      } catch (error) {
        if (isCancelled) return;
        setAvailableDatesIso([]);
        setAvailableSlots([]);
        dispatch({ type: "SET_DATE", dateISO: "" });
        setSubmitFeedback(
          error instanceof Error ? error.message : availabilityLoadError,
        );
        setSubmitStatus("error");
      } finally {
        if (!isCancelled) {
          setLoadingDates(false);
        }
      }
    };

    void loadDates();
    return () => {
      isCancelled = true;
    };
  }, [currentCity, state.selections.serviceIds, state.selections.dateISO]);

  useEffect(() => {
    let isCancelled = false;

    const loadSlots = async () => {
      if (!state.selections.dateISO || state.selections.serviceIds.length === 0) {
        setAvailableSlots([]);
        return;
      }
      setLoadingSlots(true);
      try {
        const response = await fetch("/api/bookings/availability", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            city: currentCity,
            serviceIds: state.selections.serviceIds,
            date: state.selections.dateISO,
          }),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result?.error || availabilityLoadError);
        }
        if (isCancelled) return;
        const slots = Array.isArray(result.slots)
          ? (result.slots as AvailabilitySlot[])
          : [];
        setAvailableSlots(slots);
        if (
          state.selections.time &&
          !slots.some((slot) => slot.time === state.selections.time)
        ) {
          dispatch({ type: "SET_TIME", time: "" });
        }
      } catch (error) {
        if (isCancelled) return;
        setAvailableSlots([]);
        dispatch({ type: "SET_TIME", time: "" });
        setSubmitFeedback(
          error instanceof Error ? error.message : availabilityLoadError,
        );
        setSubmitStatus("error");
      } finally {
        if (!isCancelled) {
          setLoadingSlots(false);
        }
      }
    };

    void loadSlots();
    return () => {
      isCancelled = true;
    };
  }, [
    currentCity,
    state.selections.dateISO,
    state.selections.serviceIds,
    state.selections.time,
  ]);

  const cityLabel = cityDetails[currentCity].label[locale];
  const dateStepSubtitle =
    currentCity === "astana" ? t.chooseDateSubtitleAstana : t.chooseDateSubtitle;
  const validNow =
    state.currentStep === 2
      ? isStepValid(state.currentStep, state) && Boolean(selectedSlotDatetime)
      : isStepValid(state.currentStep, state);
  const submitSignature = JSON.stringify({
    city: currentCity,
    method: state.selections.method,
    categoryId: state.selections.categoryId,
    serviceIds: [...state.selections.serviceIds].sort(),
    dateISO: state.selections.dateISO,
    time: state.selections.time,
    slotDatetime: selectedSlotDatetime,
    fullName: state.selections.fullName,
    phone: state.selections.phone,
    email: state.selections.email,
    comment: state.selections.comment,
  });
  const isReadyToCreate = validatedSignature === submitSignature;

  const chips = [
    { label: `${t.city}: ${cityLabel}`, step: 0, visible: Boolean(currentCity) },
    {
      label: `${t.method}: ${state.selections.method === "wax" ? t.methodWax : t.methodLaser}`,
      step: 1,
      visible: true,
    },
    {
      label: selectedCategoryLabel
        ? `${t.category}: ${selectedCategoryLabel}`
        : t.category,
      step: 1,
      visible: Boolean(selectedCategoryLabel),
    },
    {
      label:
        selectedServices.length === 0
          ? t.services
          : selectedServices.length === 1
            ? `${t.serviceSingular}: ${selectedServices[0].name}`
            : `${selectedServices.length} ${t.servicesSelected}`,
      step: 1,
      visible: selectedServices.length > 0,
    },
    {
      label:
        selectedDate && state.selections.time
          ? `${selectedDate.dateLabel} ${state.selections.time}`
          : t.dateTime,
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
    if (state.currentStep < steps.length - 1) {
      dispatch({ type: "NEXT" });
    }
  };

  const handleConfirm = async () => {
    if (!isStepValid(3, state)) return;
    if (!selectedSlotDatetime) return;

    const payload = {
      locale,
      selections: {
        city: currentCity,
        method: state.selections.method,
        categoryId: state.selections.categoryId,
        serviceIds: state.selections.serviceIds,
        dateISO: state.selections.dateISO,
        time: state.selections.time,
        slotDatetime: selectedSlotDatetime,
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

    const submitBookingRequest = async (action: "check" | "create") => {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ ...payload, action }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || "Booking request failed.");
      }

      return result;
    };

    setSubmitStatus("submitting");
    setSubmitFeedback(null);
    try {
      if (!isReadyToCreate) {
        const checkResult = await submitBookingRequest("check");
        if (checkResult.stage !== "check") {
          throw new Error("Booking check failed.");
        }
        setValidatedSignature(submitSignature);
      }

      const createResult = await submitBookingRequest("create");
      if (createResult.stage !== "created") {
        throw new Error("Booking creation failed.");
      }

      setValidatedSignature(null);
      setSubmitStatus("idle");
      setSubmitFeedback(null);
      setIsSuccess(true);
    } catch (error) {
      setValidatedSignature(null);
      setSubmitStatus("error");
      setSubmitFeedback(
        error instanceof Error ? error.message : "Booking request failed.",
      );
    }
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-gradient-to-b from-[#fffdfa] via-[#fff8f8] to-[#fff1f6] px-4 pb-8 pt-6">
        <div className="mx-auto flex min-h-[86vh] w-full max-w-[430px] flex-col items-center justify-center rounded-[28px] border border-zinc-200/80 bg-white/90 p-8 text-center shadow-[0_28px_56px_rgba(24,24,27,0.08)]">
          <CheckCircle2 className="h-16 w-16 text-zinc-900" aria-hidden="true" />
          <h1 className="mt-5 font-display text-4xl text-zinc-900">{t.booked}</h1>
          <p className="mt-2 text-sm text-zinc-600">
            {selectedDate?.dayLabel}, {selectedDate?.dateLabel} {t.time.toLowerCase()}: {state.selections.time}
          </p>
          <p className="text-sm text-zinc-600">
            {selectedServices.length === 1
              ? selectedServices[0].name
              : `${selectedServices.length} ${t.servicesSelected}`}
          </p>
          <p className="text-sm text-zinc-600">{cityLabel}</p>

          <button
            type="button"
            className="mt-8 w-full rounded-full bg-zinc-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            onClick={() => router.push("/")}
          >
            {t.backToHomeButton}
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
          total={steps.length}
          onBack={handleBack}
          chips={chips}
          onJumpToStep={(step) => dispatch({ type: "SET_STEP", step })}
          locale={locale}
          setLocale={setLocale}
          homeHref="/"
          labels={{
            goBackHome: t.goBackHomeAria,
            goBackPrevious: t.goBackPreviousAria,
            switchLanguageTo: t.switchLanguageTo,
            backToHome: t.backToHomeAria,
            stepOf: t.stepOf,
          }}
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
                  title={t.chooseCityTitle}
                  subtitle={t.chooseCitySubtitle}
                >
                  <div className="space-y-3">
                    <a
                      href={buildWhatsAppLink(t.astanaWhatsAppMessage, "astana")}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={t.astanaWhatsAppAria}
                      className="block rounded-2xl border border-zinc-200 bg-zinc-50 p-4 text-left transition hover:border-[#25D366] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366]"
                    >
                      <p className="font-semibold text-zinc-900">
                        {cityDetails.astana.label[locale]}
                      </p>
                      <p className="mt-1 text-sm text-zinc-600">
                        {cityDetails.astana.schedule[locale]}
                      </p>
                      <p className="mt-2 text-xs text-zinc-500">{t.opensWhatsAppBooking}</p>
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
                  title={t.chooseProcedureTitle}
                  subtitle={t.chooseProcedureSubtitle}
                >
                  <div className="space-y-3">
                    <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-2">
                      <div
                        className="grid grid-cols-2 gap-2"
                        role="tablist"
                        aria-label={t.serviceMethodAria}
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
                          {t.methodWax}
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
                          {t.methodLaser}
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
                        aria-label={t.searchServicesAria}
                        placeholder={t.searchServicesPlaceholder}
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
                        const price = getPrice(
                          service.basePrice,
                          state.selections.method,
                        );
                        const oldPrice = service.oldBasePrice
                          ? getPrice(service.oldBasePrice, state.selections.method)
                          : undefined;
                        const isCombo = service.id === "signature-combo";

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
                                    {t.comboTag}
                                  </span>
                                ) : null}
                                <p className="mt-1 font-medium">{service.name}</p>
                                <p
                                  className={`text-xs ${
                                    isSelected ? "text-zinc-200" : "text-zinc-500"
                                  }`}
                                >
                                  {service.durationMin} {t.minutesShort}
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
                          {t.noServicesFound}
                        </p>
                      ) : null}
                      {showStepError && state.currentStep === 1 && !validNow ? (
                        <p className="rounded-xl border border-zinc-300 bg-zinc-50 px-3 py-2 text-sm text-zinc-700">
                          {t.chooseSectionError}
                        </p>
                      ) : null}
                    </div>
                  </div>
                </StepContainer>
              ) : null}

              {state.currentStep === 2 ? (
                <StepContainer
                  title={t.chooseDateTitle}
                  subtitle={dateStepSubtitle}
                >
                  <div className="space-y-3">
                    {loadingDates ? (
                      <p className="text-sm text-zinc-500">{t.loadingDates}</p>
                    ) : null}
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {availability.map((day) => (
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
                      {availableSlots.map((slot) => (
                        <TimeSlot
                          key={slot.datetime}
                          label={slot.time}
                          selected={state.selections.time === slot.time}
                          onClick={() =>
                            dispatch({ type: "SET_TIME", time: slot.time })
                          }
                          chooseTimeAria={t.chooseTimeAria}
                        />
                      ))}
                    </div>
                    {loadingSlots && selectedDate ? (
                      <p className="text-sm text-zinc-500">{t.loadingSlots}</p>
                    ) : null}
                    {!loadingDates && availability.length === 0 ? (
                      <p className="text-sm text-zinc-500">{t.noDatesAvailable}</p>
                    ) : null}
                    {!loadingSlots && selectedDate && availableSlots.length === 0 ? (
                      <p className="text-sm text-zinc-500">{t.noSlotsAvailable}</p>
                    ) : null}
                    {!selectedDate ? (
                      <p className="text-sm text-zinc-500">
                        {t.pickDayHint}
                      </p>
                    ) : null}
                  </div>
                </StepContainer>
              ) : null}

              {state.currentStep === 3 ? (
                <StepContainer
                  title={t.clientDetailsTitle}
                  subtitle={t.clientDetailsSubtitle}
                >
                  <div className="space-y-3">
                    <label className="block text-sm text-zinc-700">
                      {t.fullName}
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
                        aria-label={t.fullName}
                      />
                    </label>

                    <label className="block text-sm text-zinc-700">
                      {t.phone}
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
                        aria-label={t.phone}
                        inputMode="tel"
                        pattern={KZ_PHONE_PATTERN}
                        placeholder={KZ_PHONE_EXAMPLE}
                        title={`${t.useFormat} ${KZ_PHONE_EXAMPLE}`}
                        maxLength={16}
                      />
                      {state.selections.phone &&
                      !isValidKzPhone(state.selections.phone) ? (
                        <p className="mt-1 text-xs text-rose-600">
                          {t.useFormat} {KZ_PHONE_EXAMPLE}
                        </p>
                      ) : null}
                    </label>

                    <label className="block text-sm text-zinc-700">
                      {t.emailOptional}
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
                        aria-label={t.emailOptional}
                        inputMode="email"
                      />
                    </label>

                    <label className="block text-sm text-zinc-700">
                      {t.commentOptional}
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
                        aria-label={t.commentOptional}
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
                        aria-label={t.policyAgreeAria}
                      />
                      <span>{t.policyAgree}</span>
                    </label>

                    <SummaryReceipt
                      cityLabel={cityLabel}
                      method={state.selections.method}
                      category={selectedCategoryLabel}
                      services={selectedServices}
                      date={selectedDate}
                      time={state.selections.time}
                      labels={{
                        city: t.city,
                        method: t.method,
                        methodWax: t.methodWax,
                        methodLaser: t.methodLaser,
                        category: t.category,
                        services: t.services,
                        serviceSingular: t.serviceSingular,
                        servicesSelected: t.servicesSelected,
                        date: t.date,
                        time: t.time,
                        bookingSummary: t.bookingSummary,
                        total: t.total,
                      }}
                    />
                    {submitFeedback ? (
                      <p
                        className={`text-sm ${
                          submitStatus === "ready"
                            ? "text-emerald-700"
                            : "text-rose-700"
                        }`}
                        role="alert"
                      >
                        {submitFeedback}
                      </p>
                    ) : null}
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
            {t.back}
          </button>

          {state.currentStep === 3 ? (
            <button
              type="button"
              onClick={handleConfirm}
              disabled={!validNow || submitStatus === "submitting"}
              className="w-2/3 rounded-full bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-zinc-800 disabled:cursor-not-allowed disabled:bg-zinc-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-300"
            >
              {submitStatus === "submitting"
                ? isReadyToCreate
                  ? t.creatingBooking
                  : t.checkingConnection
                : t.confirmBooking}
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
              {t.continue}
            </button>
          )}
        </div>
      </div>
    </main>
  );
}
