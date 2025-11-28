"use client";

import { Phone, MapPin, MessageCircle } from "lucide-react";
import { useExperience } from "@/components/providers/ExperienceProvider";

export function ContactSection() {
  const { copy, cityDetails, locale, buildWhatsAppLink } = useExperience();

  return (
    <section className="section-shell space-y-6 pb-16" id="contact">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-soft-ink/80">
            {copy.hero.eyebrow}
          </p>
          <h2 className="font-display text-3xl text-ink sm:text-4xl">
            {copy.contact.title}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-soft-ink">
            {copy.contact.subtitle}
          </p>
        </div>
        <a
          href={buildWhatsAppLink("Hello! I want to book a visit.")}
          className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream shadow-lg shadow-rose/30 transition hover:-translate-y-0.5"
        >
          <MessageCircle className="h-4 w-4" />
          {copy.contact.whatsappCta}
        </a>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {Object.entries(cityDetails).map(([cityKey, details]) => (
          <div
            key={cityKey}
            className="glass-card flex flex-col gap-3 rounded-3xl p-5 shadow-xl"
          >
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-soft-ink/80">
              <span className="h-2 w-2 rounded-full bg-rose" />
              {details.label[locale]}
            </div>
            <p className="font-display text-xl text-ink">{details.area[locale]}</p>
            <p className="text-sm text-soft-ink">{details.address[locale]}</p>
            <p className="text-xs text-soft-ink/80">{details.schedule[locale]}</p>
            <div className="flex flex-wrap items-center gap-3 pt-2 text-sm">
              <a
                href={`tel:${details.phone}`}
                className="inline-flex items-center gap-2 rounded-full bg-rose/20 px-3 py-2 font-semibold text-ink"
              >
                <Phone className="h-4 w-4" />
                {copy.contact.phoneLabel}
              </a>
              <a
                href={details.map}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-3 py-2 font-semibold text-ink"
              >
                <MapPin className="h-4 w-4" />
                {copy.contact.mapCta}
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
