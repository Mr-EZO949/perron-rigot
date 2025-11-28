"use client";

import { BookingWidget } from "@/components/booking/BookingWidget";
import { BookingStepsSection } from "@/components/sections/BookingStepsSection";
import { useExperience } from "@/components/providers/ExperienceProvider";
import { ArrowUpRight } from "lucide-react";

export function BookingSection() {
  const { copy } = useExperience();

  return (
    <section className="section-shell space-y-6 pb-16" id="booking">
      <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <BookingWidget />
        <div className="space-y-4">
          <BookingStepsSection />
          <div className="glass-card flex flex-col gap-2 rounded-3xl p-4 text-sm text-ink shadow-xl">
            <div className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-soft-ink/80">
              <span className="h-1.5 w-6 rounded-full bg-rose/70" />
              {copy.booking.management.title}
            </div>
            <p className="text-base font-semibold">{copy.booking.management.body}</p>
            <a
              href="/manage"
              className="inline-flex items-center gap-2 text-sm font-semibold text-ink underline decoration-rose decoration-2 underline-offset-4"
            >
              {copy.booking.management.cta}
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
