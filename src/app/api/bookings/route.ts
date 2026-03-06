import { NextResponse } from "next/server";
import { services } from "@/data/services";
import { cityCopy, contentByLocale } from "@/data/content";
import { formatPrice, type City, type Locale } from "@/lib/i18n";
import { ALTEG_BOOKING_URL } from "@/lib/config";
import { isValidKzPhone, KZ_PHONE_EXAMPLE } from "@/lib/phone";
import {
  AltegioApiError,
  AltegioConfigError,
  checkAltegioConnection,
  createAltegioBooking,
} from "@/lib/altegio";

type BookingAction = "check" | "create";
const DEFAULT_BOOKING_SERVICE_ID = "signature-combo";

type NormalizedBooking = {
  action: BookingAction;
  city: City;
  locale: Locale;
  date: string;
  time: string;
  slotDatetime?: string;
  name: string;
  phone: string;
  email?: string;
  note?: string;
  serviceIds: string[];
};

function asLocale(value: unknown): Locale {
  if (value === "ru" || value === "kz" || value === "en") {
    return value;
  }
  return "en";
}

function asCity(value: unknown): City | null {
  if (value === "astana" || value === "pavlodar") {
    return value;
  }
  return null;
}

function normalizeAction(value: unknown): BookingAction {
  return value === "create" ? "create" : "check";
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object";
}

function firstNonEmpty(...values: unknown[]): string {
  for (const value of values) {
    const text = String(value ?? "").trim();
    if (text) return text;
  }
  return "";
}

function normalizeBody(body: unknown): NormalizedBooking {
  if (!isRecord(body)) {
    throw new Error("Invalid payload.");
  }

  const selections = isRecord(body.selections) ? body.selections : {};
  const client = isRecord(body.client) ? body.client : {};

  const city = asCity(body.city ?? selections.city);
  const date = String(body.date ?? selections.dateISO ?? "").trim();
  const time = String(body.time ?? selections.time ?? "").trim();
  const slotDatetime = String(body.slotDatetime ?? selections.slotDatetime ?? "").trim();
  const name = firstNonEmpty(client.fullName, body.name);
  const phone = firstNonEmpty(body.phone, client.phone);
  const email = firstNonEmpty(body.email, client.email);
  const note = firstNonEmpty(body.note, client.comment);

  const singleServiceId = String(body.serviceId ?? "").trim();
  const serviceIdsFromSelection = Array.isArray(selections.serviceIds)
    ? selections.serviceIds.map((value) => String(value).trim()).filter(Boolean)
    : [];
  const serviceIds = singleServiceId
    ? [singleServiceId]
    : serviceIdsFromSelection;

  if (!city || !date || !time || !name || !phone || serviceIds.length === 0) {
    throw new Error("Missing required fields.");
  }

  return {
    action: normalizeAction(body.action),
    city,
    locale: asLocale(body.locale),
    date,
    time,
    slotDatetime: slotDatetime || undefined,
    name,
    phone,
    email: email || undefined,
    note: note || undefined,
    serviceIds,
  };
}

function toDisplaySummary(payload: NormalizedBooking) {
  const selectedServices = payload.serviceIds.map((serviceId) => {
    const service = services.find((item) => item.id === serviceId);
    if (!service) {
      throw new Error(`Unknown service: ${serviceId}`);
    }
    return service;
  });
  const totalPrice = selectedServices.reduce((sum, service) => {
    const cityPrice = service.price[payload.city] || service.price.astana;
    return sum + cityPrice;
  }, 0);

  const serviceNames = selectedServices.map(
    (service) => service.name[payload.locale] ?? service.name.en,
  );
  const serviceLabel = serviceNames.join(" + ");

  const whatsappPreview = [
    `${contentByLocale[payload.locale]?.hero.eyebrow ?? "Perron Rigot"} · ${
      cityCopy[payload.city]?.label[payload.locale] ?? payload.city
    }`,
    `${serviceLabel} — ${formatPrice(totalPrice, payload.locale)}`,
    `${payload.date} • ${payload.time}`,
    payload.name,
    payload.phone,
  ].join(" | ");

  return {
    serviceLabel,
    totalPrice,
    whatsappPreview,
  };
}

function toAltegioDatetime(
  date: string,
  time: string,
  slotDatetime?: string,
): string {
  return slotDatetime || `${date} ${time}`;
}

function buildAltegioComment(
  clientName: string,
  note: string | undefined,
  serviceLabel: string,
  date: string,
  time: string,
): string {
  const lines = [
    `Client name: ${clientName}`,
    `Website selection: ${serviceLabel}`,
    `Requested slot: ${date} ${time}`,
  ];
  if (note) {
    lines.push(`Client note: ${note}`);
  }
  return lines.join(" | ");
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const payload = normalizeBody(body);

    if (!isValidKzPhone(payload.phone)) {
      return NextResponse.json(
        { error: `Phone must match format ${KZ_PHONE_EXAMPLE}` },
        { status: 400 },
      );
    }

    const { serviceLabel, totalPrice, whatsappPreview } = toDisplaySummary(payload);
    const manageLink = ALTEG_BOOKING_URL;

    if (payload.action === "check") {
      const check = await checkAltegioConnection(payload.city);
      return NextResponse.json({
        ok: true,
        stage: "check",
        manageLink,
        canCreate: true,
        message: "Altegio connection is OK. Submit once more to create booking.",
        check,
        summary: {
          city: payload.city,
          services: serviceLabel,
          totalPrice,
          date: payload.date,
          time: payload.time,
        },
        whatsappPreview,
      });
    }

    const created = await createAltegioBooking({
      city: payload.city,
      phone: payload.phone,
      fullName: payload.name,
      email: payload.email,
      comment: buildAltegioComment(
        payload.name,
        payload.note,
        serviceLabel,
        payload.date,
        payload.time,
      ),
      datetime: toAltegioDatetime(
        payload.date,
        payload.time,
        payload.slotDatetime,
      ),
      localServiceIds: [DEFAULT_BOOKING_SERVICE_ID],
    });

    console.info("[booking] Altegio booking created", {
      city: payload.city,
      name: payload.name,
      services: payload.serviceIds,
      locationId: created.locationId,
      staffId: created.staffId,
      date: payload.date,
      time: payload.time,
    });

    return NextResponse.json({
      ok: true,
      stage: "created",
      manageLink,
      summary: {
        city: payload.city,
        services: serviceLabel,
        totalPrice,
        date: payload.date,
        time: payload.time,
      },
      provider: {
        locationId: created.locationId,
        staffId: created.staffId,
        serviceIds: created.serviceIds,
      },
      whatsappPreview,
    });
  } catch (error) {
    if (error instanceof AltegioConfigError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    if (error instanceof AltegioApiError) {
      return NextResponse.json(
        {
          error: "Altegio API request failed.",
          details: error.details,
        },
        { status: 502 },
      );
    }
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }
    console.error("[booking] unexpected error", error);
    return NextResponse.json(
      { error: "Unexpected booking error." },
      { status: 500 },
    );
  }
}
