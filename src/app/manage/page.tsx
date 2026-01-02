"use client";

import Link from "next/link";
import { ExternalLink, ShieldCheck } from "lucide-react";
import { ALTEG_BOOKING_URL, HAS_ALTEG_LINK } from "@/lib/config";

export default function ManagePage() {
  return (
    <main className="section-shell space-y-6 pb-16 pt-10">
      <Link
        href="/"
        className="inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3 py-2 text-sm font-semibold text-ink shadow-sm"
      >
        ← Back to homepage
      </Link>

      <div className="rounded-[28px] border border-white/60 bg-white/80 p-6 shadow-xl shadow-rose/20">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-soft-ink/80">
              Manage booking
            </p>
            <h1 className="font-display text-3xl text-ink">
              Managed in Alteg
            </h1>
            <p className="text-sm text-soft-ink">
              Reschedules and cancellations are handled directly in our Alteg
              booking portal.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-rose/15 px-4 py-2 text-xs font-semibold text-ink">
            <ShieldCheck className="h-4 w-4" />
            Secure portal
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <a
            href={ALTEG_BOOKING_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream shadow-lg shadow-rose/30 transition hover:-translate-y-0.5"
          >
            Open booking portal
            <ExternalLink className="h-4 w-4" />
          </a>
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5"
          >
            Back to site
          </Link>
        </div>

        {!HAS_ALTEG_LINK && (
          <p className="mt-4 rounded-2xl bg-rose/15 px-4 py-3 text-sm text-ink">
            Set NEXT_PUBLIC_ALTEG_BOOKING_URL in your environment to point this
            button at your Alteg booking page.
          </p>
        )}
      </div>
    </main>
  );
}
