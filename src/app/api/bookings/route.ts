import { NextResponse } from "next/server";
import { randomUUID, randomInt } from "crypto";
import { services } from "@/data/services";
import { supabaseClient, type BookingRecord } from "@/lib/supabase";
import { formatPrice, type City, type Locale } from "@/lib/i18n";
import { cityCopy, contentByLocale } from "@/data/content";

export async function POST(request: Request) {
  const body = await request.json();

  const {
    city,
    serviceId,
    date,
    time,
    specialist,
    name,
    phone,
    note,
    locale = "en",
  } = body;

  if (!city || !serviceId || !date || !time || !name || !phone) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 },
    );
  }

  const service = services.find((item) => item.id === serviceId);
  if (!service) {
    return NextResponse.json({ error: "Unknown service" }, { status: 400 });
  }

  const manageToken = randomUUID();
  const otp = String(randomInt(100000, 999999));

  const manageBase =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const manageLink = `${manageBase}/manage?token=${manageToken}&otp=${otp}`;

  const booking: BookingRecord = {
    city,
    service_id: serviceId,
    service_name: service.name[locale] ?? service.name.en,
    price: service.price[city] || service.price.astana,
    date,
    time,
    specialist,
    name,
    phone,
    note,
    locale,
    manage_token: manageToken,
    otp,
    status: "pending",
  };

  if (supabaseClient) {
    const { error } = await supabaseClient.from("bookings").insert(booking);
    if (error) {
      console.error("Supabase insert error", error);
      return NextResponse.json(
        { error: "Unable to save booking" },
        { status: 500 },
      );
    }
  } else {
    console.info(
      "[offline-mode] Booking payload",
      JSON.stringify(booking, null, 2),
    );
  }

  const localeKey = locale as Locale;
  const cityKey = city as City;

  const whatsappPreview = [
    `${contentByLocale[localeKey]?.hero.eyebrow ?? "Perron Rigot"} · ${
      cityCopy[cityKey]?.label[localeKey] ?? city
    }`,
    `${service.name[locale] ?? service.name.en} — ${formatPrice(
      service.price[city] || service.price.astana,
      locale,
    )}`,
    `${date} • ${time}`,
    name,
    phone,
  ].join(" | ");

  return NextResponse.json({
    ok: true,
    manageLink,
    otp,
    manageToken,
    whatsappPreview,
  });
}
