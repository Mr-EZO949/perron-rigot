"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  Phone,
  Sparkles,
} from "lucide-react";
import { useExperience } from "@/components/providers/ExperienceProvider";
import type { City } from "@/lib/i18n";
import { ALTEG_BOOKING_URL } from "@/lib/config";
import {
  formatKzPhoneInput,
  isValidKzPhone,
  KZ_PHONE_EXAMPLE,
  KZ_PHONE_PATTERN,
} from "@/lib/phone";

type Status = "idle" | "submitting" | "ready" | "success" | "error";
type AvailabilitySlot = { time: string; datetime: string };

export function BookingWidget() {
  const {
    copy,
    city,
    setCity,
    cityDetails,
    services,
    locale,
    formatPrice,
    buildWhatsAppLink,
  } = useExperience();

  const availableServices = useMemo(
    () =>
      services.filter(
        (service) =>
          !service.availableCities || service.availableCities.includes(city),
      ),
    [city, services],
  );
  const availabilityFallbackError = "Could not load availability.";

  const [serviceId, setServiceId] = useState(
    availableServices[0]?.id ?? "signature-combo",
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [note, setNote] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [manageLink, setManageLink] = useState<string | null>(null);
  const [validatedSignature, setValidatedSignature] = useState<string | null>(
    null,
  );
  const [availableDates, setAvailableDates] = useState<string[]>([]);
  const [availableSlots, setAvailableSlots] = useState<AvailabilitySlot[]>([]);
  const [loadingDates, setLoadingDates] = useState(false);
  const [loadingSlots, setLoadingSlots] = useState(false);

  const selectedService = availableServices.find((s) => s.id === serviceId);
  const today = new Date().toISOString().split("T")[0];
  const ui =
    locale === "ru"
      ? {
          completeRequired: "Пожалуйста, заполните все обязательные поля.",
          phoneFormat: `Телефон должен быть в формате: ${KZ_PHONE_EXAMPLE}`,
          bookingLinkMissing: "Ссылка для записи не настроена. Добавьте NEXT_PUBLIC_ALTEG_BOOKING_URL.",
          waIntro: "Здравствуйте! Хочу записаться на процедуру.",
          city: "Город",
          service: "Услуга",
          date: "Дата",
          time: "Время",
          name: "Имя",
          waLabel: "WhatsApp",
          notes: "Комментарий",
          useFormat: "Используйте формат",
          chooseSlot: "Выберите время",
          loadingDates: "Загружаем доступные даты...",
          loadingSlots: "Загружаем доступное время...",
          dateUnavailable: "На выбранную дату нет доступного времени. Выберите другую дату.",
          noSlots: "На эту дату нет свободного времени.",
          optional: "Необязательно",
          checking: "Проверяем подключение...",
          creating: "Создаем запись...",
          runCheck: "Проверить подключение",
          createBooking: "Подтвердить и создать запись",
          checkOk: "Подключение к Altegio в порядке. Нажмите еще раз, чтобы создать запись.",
          finishInAlteg: "Завершите запись в Alteg:",
          sendToWhatsapp: "Отправить детали в WhatsApp",
          bookingRequest: "Заявка на запись",
          couldNotSubmit: "Не удалось отправить форму. Попробуйте через WhatsApp.",
        }
      : locale === "kz"
        ? {
            completeRequired: "Барлық міндетті өрістерді толтырыңыз.",
            phoneFormat: `Телефон форматы: ${KZ_PHONE_EXAMPLE}`,
            bookingLinkMissing: "Жазылу сілтемесі бапталмаған. NEXT_PUBLIC_ALTEG_BOOKING_URL қосыңыз.",
            waIntro: "Сәлем! Процедураға жазылғым келеді.",
            city: "Қала",
            service: "Қызмет",
            date: "Күні",
            time: "Уақыты",
            name: "Аты",
            waLabel: "WhatsApp",
            notes: "Ескерту",
            useFormat: "Формат",
            chooseSlot: "Уақытты таңдаңыз",
            loadingDates: "Қолжетімді күндер жүктелуде...",
            loadingSlots: "Қолжетімді уақыт жүктелуде...",
            dateUnavailable: "Таңдалған күнге бос уақыт жоқ. Басқа күнді таңдаңыз.",
            noSlots: "Бұл күнге бос уақыт жоқ.",
            optional: "Қосымша",
            checking: "Қосылым тексерілуде...",
            creating: "Жазылу жасалуда...",
            runCheck: "Қосылымды тексеру",
            createBooking: "Растау және жазылуды жасау",
            checkOk: "Altegio қосылымы дұрыс. Жазылуды жасау үшін тағы бір рет басыңыз.",
            finishInAlteg: "Жазылуды Alteg ішінде аяқтаңыз:",
            sendToWhatsapp: "Мәліметтерді WhatsApp-қа жіберу",
            bookingRequest: "Жазылу өтінімі",
            couldNotSubmit: "Форманы жіберу мүмкін болмады. WhatsApp арқылы көріңіз.",
          }
        : {
            completeRequired: "Please complete all required fields.",
            phoneFormat: `Phone must match this format: ${KZ_PHONE_EXAMPLE}`,
            bookingLinkMissing: "Booking link is not configured. Add NEXT_PUBLIC_ALTEG_BOOKING_URL.",
            waIntro: "Hello! I want to book a waxing appointment.",
            city: "City",
            service: "Service",
            date: "Date",
            time: "Time",
            name: "Name",
            waLabel: "WhatsApp",
            notes: "Notes",
            useFormat: "Use format",
            chooseSlot: "Choose a slot",
            loadingDates: "Loading available dates...",
            loadingSlots: "Loading available times...",
            dateUnavailable: "No times are available on this date. Please choose another date.",
            noSlots: "No slots available for this date.",
            optional: "Optional",
            checking: "Checking connection...",
            creating: "Creating booking...",
            runCheck: "Run connection check",
            createBooking: "Confirm and create booking",
            checkOk: "Altegio connection looks good. Submit one more time to create the booking.",
            finishInAlteg: "Finish booking in Alteg:",
            sendToWhatsapp: "Send details to WhatsApp",
            bookingRequest: "Booking request",
            couldNotSubmit: "We could not submit the form. Please try WhatsApp.",
          };

  const handleCityChange = (value: City) => {
    setCity(value);
    const nextService = services.find(
      (service) =>
        !service.availableCities || service.availableCities.includes(value),
    );
    if (nextService) {
      setServiceId(nextService.id);
    }
  };

  useEffect(() => {
    let isCancelled = false;

    const loadDates = async () => {
      if (!serviceId) return;
      setLoadingDates(true);
      try {
        const response = await fetch("/api/bookings/availability", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ city, serviceId }),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result?.error || availabilityFallbackError);
        }
        if (isCancelled) return;
        const dates = Array.isArray(result.dates) ? result.dates : [];
        setAvailableDates(dates);
        let clearedSelectedDate = false;
        setDate((prev) => {
          if (prev && !dates.includes(prev)) {
            clearedSelectedDate = true;
            return "";
          }
          return prev;
        });
        if (clearedSelectedDate) {
          setTime("");
        }
      } catch (error) {
        if (isCancelled) return;
        setAvailableDates([]);
        setAvailableSlots([]);
        setDate("");
        setTime("");
        setFeedback(
          error instanceof Error ? error.message : availabilityFallbackError,
        );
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
  }, [city, serviceId]);

  useEffect(() => {
    let isCancelled = false;

    const loadSlots = async () => {
      if (!serviceId || !date) {
        setAvailableSlots([]);
        setTime("");
        return;
      }
      setLoadingSlots(true);
      try {
        const response = await fetch("/api/bookings/availability", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ city, serviceId, date }),
        });
        const result = await response.json();
        if (!response.ok) {
          throw new Error(result?.error || availabilityFallbackError);
        }
        if (isCancelled) return;
        const slots = Array.isArray(result.slots)
          ? (result.slots as AvailabilitySlot[])
          : [];
        setAvailableSlots(slots);
        setTime((prev) =>
          prev && !slots.some((slot) => slot.time === prev) ? "" : prev,
        );
      } catch (error) {
        if (isCancelled) return;
        setAvailableSlots([]);
        setTime("");
        setFeedback(
          error instanceof Error ? error.message : availabilityFallbackError,
        );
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
  }, [city, serviceId, date]);

  const availableTimeSlots = availableSlots.map((slot) => slot.time);
  const slotDatetime = availableSlots.find((slot) => slot.time === time)?.datetime;
  const isDateAvailable = !date || availableDates.includes(date);

  const submissionSignature = JSON.stringify({
    city,
    serviceId,
    date,
    time,
    slotDatetime,
    specialist,
    name,
    phone,
    note,
    locale,
  });
  const isReadyToCreate = validatedSignature === submissionSignature;

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selectedService || !date || !time || !name || !phone) {
      setFeedback(ui.completeRequired);
      return;
    }
    if (!isDateAvailable) {
      setFeedback(ui.dateUnavailable);
      return;
    }
    if (!isValidKzPhone(phone)) {
      setFeedback(ui.phoneFormat);
      return;
    }
    if (!slotDatetime) {
      setFeedback(ui.noSlots);
      return;
    }

    setStatus("submitting");
    setFeedback(null);
    try {
      const action = isReadyToCreate ? "create" : "check";
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action,
          city,
          serviceId,
          date,
          time,
          slotDatetime,
          specialist,
          name,
          phone,
          note,
          locale,
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result?.error || ui.couldNotSubmit);
      }

      setManageLink(result.manageLink || ALTEG_BOOKING_URL);
      if (result.stage === "check") {
        setValidatedSignature(submissionSignature);
        setStatus("ready");
        setFeedback(ui.checkOk);
        return;
      }

      setValidatedSignature(null);
      setStatus("success");
      setFeedback(copy.booking.success.body);
    } catch (error) {
      setValidatedSignature(null);
      setStatus("error");
      setFeedback(error instanceof Error ? error.message : ui.couldNotSubmit);
    }
  };

  const handleWhatsApp = () => {
    if (!selectedService) return;
    const message = [
      ui.waIntro,
      `${ui.city}: ${cityDetails[city].label[locale]}`,
      `${ui.service}: ${selectedService.name[locale]} (${formatPrice(selectedService.price[city])})`,
      date ? `${ui.date}: ${date}` : "",
      time ? `${ui.time}: ${time}` : "",
      name ? `${ui.name}: ${name}` : "",
      phone ? `${ui.waLabel}: ${phone}` : "",
      note ? `${ui.notes}: ${note}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppLink(message, city), "_blank");
  };

  return (
    <div className="ink-card relative overflow-hidden rounded-3xl p-6">
      <div className="absolute -left-16 -top-16 h-48 w-48 rounded-full bg-rose/20 blur-3xl" />
      <div className="absolute -right-10 bottom-0 h-56 w-56 rounded-full bg-blush/30 blur-3xl" />
      <div className="relative space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-cream/70">
              {copy.hero.eyebrow}
            </p>
            <h3 className="font-display text-2xl text-cream">
              {copy.booking.title}
            </h3>
            <p className="text-sm text-cream/80">{copy.booking.subtitle}</p>
          </div>
          <div className="hidden rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-cream/80 sm:block">
            {copy.booking.micro}
          </div>
        </div>

        <form className="space-y-3" onSubmit={handleSubmit}>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm text-cream">
              {copy.booking.form.city}
              <select
                value={city}
                onChange={(e) => handleCityChange(e.target.value as City)}
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none transition focus:border-rose/60"
              >
                {Object.entries(cityDetails).map(([key, detail]) => (
                  <option key={key} value={key}>
                    {detail.label[locale]}
                  </option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-1 text-sm text-cream">
              {copy.booking.form.service}
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none transition focus:border-rose/60"
              >
                {availableServices.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name[locale]} · {formatPrice(service.price[city])}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm text-cream">
              {copy.booking.form.date}
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                <CalendarDays className="h-4 w-4 text-cream/70" />
                <input
                  type="date"
                  value={date}
                  min={today}
                  onChange={(e) => {
                    const nextDate = e.target.value;
                    setDate(nextDate);
                    setTime("");
                  }}
                  className="w-full bg-transparent text-cream outline-none"
                  required
                />
              </div>
              {loadingDates ? (
                <p className="text-xs text-cream/70">{ui.loadingDates}</p>
              ) : null}
            </label>
            <label className="flex flex-col gap-1 text-sm text-cream">
              {copy.booking.form.time}
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                <Clock className="h-4 w-4 text-cream/70" />
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  disabled={!date || loadingSlots}
                  className="w-full bg-transparent text-cream outline-none"
                >
                  <option value="">
                    {loadingSlots ? ui.loadingSlots : ui.chooseSlot}
                  </option>
                  {availableTimeSlots.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
              {!loadingSlots && date && availableTimeSlots.length === 0 ? (
                <p className="text-xs text-cream/70">{ui.noSlots}</p>
              ) : null}
            </label>
          </div>

          <label className="flex flex-col gap-1 text-sm text-cream">
            {copy.booking.form.specialist}
            <input
              type="text"
              value={specialist}
              onChange={(e) => setSpecialist(e.target.value)}
              placeholder={ui.optional}
              className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none transition focus:border-rose/60"
            />
          </label>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1 text-sm text-cream">
              {copy.booking.form.name}
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none transition focus:border-rose/60"
              />
            </label>
            <label className="flex flex-col gap-1 text-sm text-cream">
              {copy.booking.form.phone}
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                <Phone className="h-4 w-4 text-cream/70" />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(formatKzPhoneInput(e.target.value))}
                  pattern={KZ_PHONE_PATTERN}
                  placeholder={KZ_PHONE_EXAMPLE}
                  title={`${ui.useFormat} ${KZ_PHONE_EXAMPLE}`}
                  maxLength={16}
                  required
                  className="w-full bg-transparent text-cream outline-none"
                />
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-1 text-sm text-cream">
            {copy.booking.form.note}
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-cream outline-none transition focus:border-rose/60"
            />
          </label>

          {feedback && (
            <p
              className={`text-sm ${
                status === "ready" || status === "success"
                  ? "text-emerald-200"
                  : "text-rose-200"
              }`}
              role="alert"
            >
              {feedback}
            </p>
          )}

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 text-sm font-semibold text-ink shadow-lg shadow-rose/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
            >
              <Sparkles className="h-4 w-4" />
              {status === "submitting"
                ? isReadyToCreate
                  ? ui.creating
                  : ui.checking
                : isReadyToCreate
                  ? ui.createBooking
                  : ui.runCheck}
            </button>
            <button
              type="button"
              onClick={handleWhatsApp}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3 text-sm font-semibold text-cream transition hover:-translate-y-0.5"
            >
              {copy.booking.form.viaWhatsApp}
            </button>
          </div>
        </form>

        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 rounded-2xl bg-white/10 p-3 text-sm text-cream"
          >
            <CheckCircle2 className="h-5 w-5 text-blush" />
            <div>
              <p className="font-semibold">{copy.booking.success.title}</p>
              <p className="text-cream/80">{copy.booking.success.body}</p>
              {manageLink && (
                <div className="mt-3 space-y-2 text-xs text-cream/75">
                  <p>
                    {ui.finishInAlteg}{" "}
                    <a
                      href={manageLink}
                      className="underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {manageLink}
                    </a>
                  </p>
                  <a
                    href={buildWhatsAppLink(
                      `${ui.bookingRequest}: ${name} · ${selectedService?.name[locale]} · ${ui.date}: ${date} · ${ui.time}: ${time}. ${ui.finishInAlteg} ${manageLink}`,
                      city,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-2 font-semibold text-ink shadow-sm shadow-rose/30"
                  >
                    {ui.sendToWhatsapp}
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {status === "error" && (
          <div className="rounded-2xl bg-rose/20 p-3 text-sm text-cream">
            {ui.couldNotSubmit}
          </div>
        )}
      </div>
    </div>
  );
}
