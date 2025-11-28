"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CalendarDays, Clock, ShieldCheck, XCircle } from "lucide-react";
import Link from "next/link";
import { useExperience } from "@/components/providers/ExperienceProvider";

type ManageStatus = "idle" | "working" | "done" | "error";

export default function ManagePage() {
  const params = useSearchParams();
  const { timeSlots, city } = useExperience();

  const [token, setToken] = useState("");
  const [otp, setOtp] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [status, setStatus] = useState<ManageStatus>("idle");
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    const tokenParam = params.get("token");
    const otpParam = params.get("otp");
    if (tokenParam) setToken(tokenParam);
    if (otpParam) setOtp(otpParam);
  }, [params]);

  const today = new Date().toISOString().split("T")[0];

  const updateBooking = async (action: "reschedule" | "cancel") => {
    setStatus("working");
    setMessage(null);
    try {
      const res = await fetch("/api/bookings/manage", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, otp, action, date, time }),
      });
      if (!res.ok) {
        throw new Error("Request failed");
      }
      setStatus("done");
      setMessage(
        action === "cancel"
          ? "Booking cancelled."
          : "Booking rescheduled. We will confirm via WhatsApp.",
      );
    } catch (error) {
      console.error(error);
      setStatus("error");
      setMessage("Could not update booking. Check the link or try again.");
    }
  };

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
              Secure magic link
            </h1>
            <p className="text-sm text-soft-ink">
              Paste the manage link we sent to WhatsApp to reschedule or cancel
              without logging in.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-rose/15 px-4 py-2 text-xs font-semibold text-ink">
            <ShieldCheck className="h-4 w-4" />
            OTP protected
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm text-ink">
            Manage token
            <input
              value={token}
              onChange={(e) => setToken(e.target.value)}
              className="rounded-2xl border border-ink/10 bg-white px-3 py-2 outline-none transition focus:border-rose/60"
              placeholder="Paste token from link"
            />
          </label>
          <label className="flex flex-col gap-1 text-sm text-ink">
            OTP (if required)
            <input
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              className="rounded-2xl border border-ink/10 bg-white px-3 py-2 outline-none transition focus:border-rose/60"
              placeholder="6-digit code"
            />
          </label>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          <label className="flex flex-col gap-1 text-sm text-ink">
            New date
            <div className="flex items-center gap-2 rounded-2xl border border-ink/10 bg-white px-3 py-2">
              <CalendarDays className="h-4 w-4 text-soft-ink/70" />
              <input
                type="date"
                min={today}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent outline-none"
              />
            </div>
          </label>
          <label className="flex flex-col gap-1 text-sm text-ink">
            New time
            <div className="flex items-center gap-2 rounded-2xl border border-ink/10 bg-white px-3 py-2">
              <Clock className="h-4 w-4 text-soft-ink/70" />
              <select
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-transparent outline-none"
              >
                <option value="">Select</option>
                {timeSlots[city].map((slot) => (
                  <option key={slot} value={slot}>
                    {slot}
                  </option>
                ))}
              </select>
            </div>
          </label>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={() => updateBooking("reschedule")}
            disabled={status === "working"}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream shadow-lg shadow-rose/30 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
          >
            Reschedule
          </button>
          <button
            onClick={() => updateBooking("cancel")}
            disabled={status === "working"}
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white px-4 py-2 text-sm font-semibold text-ink transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-70"
          >
            <XCircle className="h-4 w-4" />
            Cancel booking
          </button>
        </div>

        {message && (
          <div className="mt-4 rounded-2xl bg-rose/15 px-4 py-3 text-sm text-ink">
            {message}
          </div>
        )}
        {status === "idle" && (
          <p className="mt-4 text-xs uppercase tracking-[0.18em] text-soft-ink/70">
            Paste the exact link you received to verify ownership.
          </p>
        )}
      </div>
    </main>
  );
}
