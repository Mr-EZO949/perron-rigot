import { NextResponse } from "next/server";
import { services } from "@/data/services";
import { formatPrice, type City, type Locale } from "@/lib/i18n";
import { cityCopy, contentByLocale } from "@/data/content";
import { ALTEG_BOOKING_URL } from "@/lib/config";
import { isValidKzPhone, KZ_PHONE_EXAMPLE } from "@/lib/phone";

type BookingPayload = {
  city: City;
  service_id: string;
  service_name: string;
  price: number;
  date: string;
  time: string;
  specialist?: string;
  name: string;
  phone: string;
  note?: string;
  locale: Locale;
  status: "pending";
};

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
  if (!isValidKzPhone(phone)) {
    return NextResponse.json(
      { error: `Phone must match format ${KZ_PHONE_EXAMPLE}` },
      { status: 400 },
    );
  }

  const service = services.find((item) => item.id === serviceId);
  if (!service) {
    return NextResponse.json({ error: "Unknown service" }, { status: 400 });
  }

  const localeKey = (locale ?? "en") as Locale;
  const cityKey = (city ?? "astana") as City;
  const price = service.price[cityKey] || service.price.astana;

  const booking: BookingPayload = {
    city: cityKey,
    service_id: serviceId,
    service_name: service.name[localeKey] ?? service.name.en,
    price,
    date,
    time,
    specialist,
    name,
    phone,
    note,
    locale: localeKey,
    status: "pending",
  };

  console.info("[booking] forward to Alteg portal", {
    ...booking,
    manageLink: ALTEG_BOOKING_URL,
  });

  const whatsappPreview = [
    `${contentByLocale[localeKey]?.hero.eyebrow ?? "Perron Rigot"} · ${
      cityCopy[cityKey]?.label[localeKey] ?? city
    }`,
    `${service.name[localeKey] ?? service.name.en} — ${formatPrice(
      price,
      localeKey,
    )}`,
    `${date} • ${time}`,
    name,
    phone,
  ].join(" | ");

  return NextResponse.json({
    ok: true,
    manageLink: ALTEG_BOOKING_URL,
    whatsappPreview,
  });
}
