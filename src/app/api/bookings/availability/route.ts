import { NextResponse } from "next/server";
import type { City } from "@/lib/i18n";
import {
  AltegioApiError,
  AltegioConfigError,
  getAltegioAvailableDates,
  getAltegioAvailableTimes,
} from "@/lib/altegio";

type AvailabilityRequest = {
  city?: City;
  serviceId?: string;
  serviceIds?: string[];
  date?: string;
};
const DEFAULT_BOOKING_SERVICE_ID = "signature-combo";

function asCity(value: unknown): City | null {
  if (value === "astana" || value === "pavlodar") {
    return value;
  }
  return null;
}

function normalizeServiceIds(body: AvailabilityRequest): string[] {
  if (Array.isArray(body.serviceIds) && body.serviceIds.length > 0) {
    return body.serviceIds.map((value) => String(value).trim()).filter(Boolean);
  }
  if (body.serviceId) {
    return [String(body.serviceId).trim()];
  }
  return [];
}

function isIsoDate(value: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as AvailabilityRequest;
    const city = asCity(body.city);
    const requestedServiceIds = normalizeServiceIds(body);
    const serviceIds = [DEFAULT_BOOKING_SERVICE_ID];
    const date = String(body.date || "").trim();

    if (!city || requestedServiceIds.length === 0) {
      return NextResponse.json(
        { error: "city and at least one service id are required." },
        { status: 400 },
      );
    }

    if (date) {
      if (!isIsoDate(date)) {
        return NextResponse.json(
          { error: "date must be in YYYY-MM-DD format." },
          { status: 400 },
        );
      }
      const result = await getAltegioAvailableTimes({
        city,
        localServiceIds: serviceIds,
        date,
      });
      return NextResponse.json({
        ok: true,
        kind: "times",
        ...result,
      });
    }

    const result = await getAltegioAvailableDates({
      city,
      localServiceIds: serviceIds,
    });
    return NextResponse.json({
      ok: true,
      kind: "dates",
      ...result,
    });
  } catch (error) {
    if (error instanceof AltegioConfigError) {
      return NextResponse.json({ error: error.message }, { status: 503 });
    }
    if (error instanceof AltegioApiError) {
      return NextResponse.json(
        {
          error: "Altegio availability request failed.",
          details: error.details,
        },
        { status: 502 },
      );
    }
    if (error instanceof SyntaxError) {
      return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
    }
    console.error("[booking-availability] unexpected error", error);
    return NextResponse.json(
      { error: "Unexpected availability error." },
      { status: 500 },
    );
  }
}
