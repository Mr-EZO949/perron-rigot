"use client";

import { BookingWidget } from "@/components/booking/BookingWidget";
import { BookingStepsSection } from "@/components/sections/BookingStepsSection";

export function BookingSection() {
  return (
    <section className="section-shell space-y-6 pb-16" id="booking">
      <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
        <BookingWidget />
        <BookingStepsSection />
      </div>
    </section>
  );
}
