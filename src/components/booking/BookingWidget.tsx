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

type Status = "idle" | "submitting" | "success" | "error";

export function BookingWidget() {
  const {
    copy,
    city,
    setCity,
    cityDetails,
    services,
    timeSlots,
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

  const [serviceId, setServiceId] = useState(
    availableServices[0]?.id ?? "signature-brazilian",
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
  const [otpCode, setOtpCode] = useState<string | null>(null);

  useEffect(() => {
    const first = availableServices[0];
    if (first) setServiceId(first.id);
  }, [availableServices]);

  const selectedService = availableServices.find((s) => s.id === serviceId);
  const today = new Date().toISOString().split("T")[0];

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!selectedService || !date || !time || !name || !phone) {
      setFeedback("Please complete all required fields.");
      return;
    }

    setStatus("submitting");
    setFeedback(null);

    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          city,
          serviceId,
          date,
          time,
          specialist,
          name,
          phone,
          note,
          locale,
        }),
      });

      if (!res.ok) {
        throw new Error("Network error");
      }
      const payload = await res.json();
      setManageLink(payload.manageLink);
      setOtpCode(payload.otp);
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
      setFeedback("Could not send booking. Try WhatsApp instead.");
    }
  };

  const handleWhatsApp = () => {
    if (!selectedService) return;
    const message = [
      "Hello! I want to book a waxing appointment.",
      `City: ${cityDetails[city].label[locale]}`,
      `Service: ${selectedService.name[locale]} (${formatPrice(selectedService.price[city])})`,
      date ? `Date: ${date}` : "",
      time ? `Time: ${time}` : "",
      name ? `Name: ${name}` : "",
      phone ? `WhatsApp: ${phone}` : "",
      note ? `Notes: ${note}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    window.open(buildWhatsAppLink(message), "_blank");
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
                onChange={(e) => setCity(e.target.value as City)}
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
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-transparent text-cream outline-none"
                  required
                />
              </div>
            </label>
            <label className="flex flex-col gap-1 text-sm text-cream">
              {copy.booking.form.time}
              <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
                <Clock className="h-4 w-4 text-cream/70" />
                <select
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="w-full bg-transparent text-cream outline-none"
                >
                  <option value="">Choose a slot</option>
                  {timeSlots[city].map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </label>
          </div>

          <label className="flex flex-col gap-1 text-sm text-cream">
            {copy.booking.form.specialist}
            <input
              type="text"
              value={specialist}
              onChange={(e) => setSpecialist(e.target.value)}
              placeholder="Optional"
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
                  onChange={(e) => setPhone(e.target.value)}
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
            <p className="text-sm text-rose-200" role="alert">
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
                ? "Sending..."
                : copy.booking.form.submit}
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
                    Manage link:{" "}
                    <a
                      href={manageLink}
                      className="underline"
                      target="_blank"
                      rel="noreferrer"
                    >
                      {manageLink}
                    </a>{" "}
                    {otpCode && `(OTP ${otpCode})`}
                  </p>
                  <a
                    href={buildWhatsAppLink(
                      `Booking confirmed for ${name} · ${selectedService?.name[locale]} on ${date} at ${time}. Manage: ${manageLink}${
                        otpCode ? ` (OTP ${otpCode})` : ""
                      }`,
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-cream px-3 py-2 font-semibold text-ink shadow-sm shadow-rose/30"
                  >
                    Send confirmation to WhatsApp
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {status === "error" && (
          <div className="rounded-2xl bg-rose/20 p-3 text-sm text-cream">
            We could not submit the form. Please try WhatsApp.
          </div>
        )}
      </div>
    </div>
  );
}
