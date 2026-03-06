import type { City } from "@/lib/i18n";

const DEFAULT_BASE_URL = "https://api.alteg.io/api/v1";

type NumberMap = Record<string, number>;

type AltegioConfig = {
  baseUrl: string;
  userToken: string;
  partnerToken?: string;
  companyId: number;
  defaultLocationId?: number;
  defaultStaffId?: number;
  fallbackServiceId?: number;
  defaultClientEmail?: string;
  locationMap: NumberMap;
  staffMap: NumberMap;
  serviceMap: NumberMap;
  bookingType?: string;
  notifyBySms?: number;
  notifyByEmail?: number;
  apiId?: number;
};

export class AltegioConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "AltegioConfigError";
  }
}

export class AltegioApiError extends Error {
  status: number;
  details: unknown;

  constructor(message: string, status: number, details: unknown) {
    super(message);
    this.name = "AltegioApiError";
    this.status = status;
    this.details = details;
  }
}

type AltegioEnvelope<T> = {
  success?: boolean;
  data?: T;
  error?: unknown;
  meta?: unknown;
};

export type AltegioCheckResult = {
  locationId: number | null;
  sampleSize: number;
};

export type CreateBookingArgs = {
  city: City;
  phone: string;
  fullName: string;
  email?: string;
  comment?: string;
  datetime: string; // YYYY-MM-DD HH:mm
  localServiceIds: string[];
};

export type CreateBookingResult = {
  locationId: number;
  staffId: number;
  serviceIds: number[];
  providerData: unknown;
};

export type AltegioTimeSlot = {
  time: string;
  datetime: string;
};

export type GetAvailableDatesArgs = {
  city: City;
  localServiceIds: string[];
  dateFrom?: string;
  dateTo?: string;
};

export type GetAvailableDatesResult = {
  locationId: number;
  staffId: number;
  serviceIds: number[];
  dates: string[];
};

export type GetAvailableTimesArgs = {
  city: City;
  localServiceIds: string[];
  date: string; // YYYY-MM-DD
};

export type GetAvailableTimesResult = {
  locationId: number;
  staffId: number;
  serviceIds: number[];
  date: string;
  slots: AltegioTimeSlot[];
};

type OnlineBookingAppointment = {
  id: number;
  services: number[];
  staff_id: number;
  datetime: string;
  custom_fields: Record<string, unknown>;
};

type CreateOnlineBookingBody = {
  phone: string;
  fullname: string;
  email?: string;
  code?: number;
  comment?: string;
  type?: string;
  notify_by_sms?: number;
  notify_by_email?: number;
  api_id?: number;
  appointments: OnlineBookingAppointment[];
};

type AltegioClientSearchItem = {
  id?: number;
  name?: string;
  phone?: string | number;
};

function parseIntFromEnv(name: string): number | undefined {
  const raw = process.env[name];
  if (!raw) return undefined;
  const value = Number(raw);
  if (!Number.isInteger(value) || value <= 0) {
    throw new AltegioConfigError(`${name} must be a positive integer.`);
  }
  return value;
}

function parseNonNegativeIntFromEnv(name: string): number | undefined {
  const raw = process.env[name];
  if (!raw) return undefined;
  const value = Number(raw);
  if (!Number.isInteger(value) || value < 0) {
    throw new AltegioConfigError(`${name} must be a non-negative integer.`);
  }
  return value;
}

function parseMapFromEnv(name: string): NumberMap {
  const raw = process.env[name];
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const entries = Object.entries(parsed);
    const map: NumberMap = {};
    for (const [key, value] of entries) {
      const numeric = Number(value);
      if (!Number.isInteger(numeric) || numeric <= 0) {
        throw new AltegioConfigError(
          `${name} contains an invalid value for "${key}". Values must be positive integers.`,
        );
      }
      map[key] = numeric;
    }
    return map;
  } catch (error) {
    if (error instanceof AltegioConfigError) {
      throw error;
    }
    throw new AltegioConfigError(`${name} must be valid JSON object.`);
  }
}

function loadConfig(): AltegioConfig {
  const userToken = process.env.ALTEGIO_USER_TOKEN;
  const companyId = parseIntFromEnv("ALTEGIO_COMPANY_ID");

  if (!userToken) {
    throw new AltegioConfigError("ALTEGIO_USER_TOKEN is required.");
  }
  if (!companyId) {
    throw new AltegioConfigError("ALTEGIO_COMPANY_ID is required.");
  }

  return {
    baseUrl: (process.env.ALTEGIO_API_BASE_URL || DEFAULT_BASE_URL).replace(
      /\/$/,
      "",
    ),
    userToken,
    partnerToken: process.env.ALTEGIO_PARTNER_TOKEN,
    companyId,
    defaultLocationId: parseIntFromEnv("ALTEGIO_LOCATION_ID"),
    defaultStaffId: parseNonNegativeIntFromEnv("ALTEGIO_DEFAULT_STAFF_ID"),
    fallbackServiceId: parseIntFromEnv("ALTEGIO_FALLBACK_SERVICE_ID"),
    defaultClientEmail: process.env.ALTEGIO_DEFAULT_CLIENT_EMAIL,
    locationMap: parseMapFromEnv("ALTEGIO_LOCATION_MAP_JSON"),
    staffMap: parseMapFromEnv("ALTEGIO_STAFF_MAP_JSON"),
    serviceMap: parseMapFromEnv("ALTEGIO_SERVICE_MAP_JSON"),
    bookingType: process.env.ALTEGIO_BOOKING_TYPE || "mobile",
    notifyBySms: parseNonNegativeIntFromEnv("ALTEGIO_NOTIFY_BY_SMS"),
    notifyByEmail: parseNonNegativeIntFromEnv("ALTEGIO_NOTIFY_BY_EMAIL"),
    apiId: parseNonNegativeIntFromEnv("ALTEGIO_API_ID"),
  };
}

function resolveLocationId(config: AltegioConfig, city: City): number | undefined {
  return config.locationMap[city] || config.defaultLocationId;
}

function resolveStaffId(config: AltegioConfig, city: City): number | undefined {
  return config.staffMap[city] ?? config.defaultStaffId ?? 0;
}

function requireLocationId(config: AltegioConfig, city: City): number {
  const locationId = resolveLocationId(config, city);
  if (!locationId) {
    throw new AltegioConfigError(
      `No location id configured for city "${city}". Set ALTEGIO_LOCATION_ID or ALTEGIO_LOCATION_MAP_JSON.`,
    );
  }
  return locationId;
}

function requireStaffId(config: AltegioConfig, city: City): number {
  const staffId = resolveStaffId(config, city);
  if (staffId === undefined) {
    throw new AltegioConfigError(
      `No staff id configured for city "${city}". Set ALTEGIO_DEFAULT_STAFF_ID or ALTEGIO_STAFF_MAP_JSON. Use 0 for any staff.`,
    );
  }
  return staffId;
}

function resolveServiceIds(
  config: AltegioConfig,
  localServiceIds: string[],
): number[] {
  const ids = localServiceIds.map((localServiceId) => {
    if (/^\d+$/.test(localServiceId)) {
      return Number(localServiceId);
    }
    const mapped = config.serviceMap[localServiceId];
    if (mapped) {
      return mapped;
    }
    if (config.fallbackServiceId) {
      return config.fallbackServiceId;
    }
    throw new AltegioConfigError(
      `No Altegio mapping found for local service "${localServiceId}". Add it to ALTEGIO_SERVICE_MAP_JSON or ALTEGIO_FALLBACK_SERVICE_ID.`,
    );
  });
  const uniqueIds = Array.from(new Set(ids));
  if (uniqueIds.length === 0) {
    throw new AltegioConfigError("At least one service id is required.");
  }
  return uniqueIds;
}

function normalizePhoneDigits(value: string | number | undefined): string {
  return String(value ?? "").replace(/\D/g, "");
}

function isSamePhone(left: string | number | undefined, right: string): boolean {
  const leftDigits = normalizePhoneDigits(left);
  if (!leftDigits || !right) return false;
  return (
    leftDigits === right ||
    leftDigits.endsWith(right) ||
    right.endsWith(leftDigits)
  );
}

async function requestAltegio<T>(
  config: AltegioConfig,
  path: string,
  init?: RequestInit,
): Promise<AltegioEnvelope<T>> {
  const headers = new Headers(init?.headers);
  headers.set("Authorization", `Bearer ${config.userToken}`);
  headers.set("Accept", "application/vnd.api.v2+json");
  if (config.partnerToken) {
    headers.set("Partner_token", config.partnerToken);
  }
  if (init?.method && init.method !== "GET") {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${config.baseUrl}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  const text = await response.text();
  let payload: AltegioEnvelope<T> = {};
  if (text) {
    try {
      payload = JSON.parse(text) as AltegioEnvelope<T>;
    } catch {
      throw new AltegioApiError(
        "Altegio returned a non-JSON response.",
        response.status,
        text,
      );
    }
  }

  if (!response.ok) {
    throw new AltegioApiError(
      `Altegio returned HTTP ${response.status}.`,
      response.status,
      payload || text,
    );
  }

  if (payload.success === false) {
    throw new AltegioApiError(
      "Altegio returned an unsuccessful response.",
      response.status,
      payload,
    );
  }

  return payload;
}

function getBusinessAuthHeader(config: AltegioConfig): string {
  if (config.partnerToken) {
    return `Bearer ${config.partnerToken}, User ${config.userToken}`;
  }
  return `Bearer ${config.userToken}`;
}

async function requestAltegioBusiness<T>(
  config: AltegioConfig,
  path: string,
  init?: RequestInit,
): Promise<AltegioEnvelope<T>> {
  const headers = new Headers(init?.headers);
  headers.set("Authorization", getBusinessAuthHeader(config));
  headers.set("Accept", "application/vnd.api.v2+json");
  if (init?.method && init.method !== "GET") {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(`${config.baseUrl}${path}`, {
    ...init,
    headers,
    cache: "no-store",
  });

  const text = await response.text();
  let payload: AltegioEnvelope<T> = {};
  if (text) {
    try {
      payload = JSON.parse(text) as AltegioEnvelope<T>;
    } catch {
      throw new AltegioApiError(
        "Altegio returned a non-JSON response.",
        response.status,
        text,
      );
    }
  }

  if (!response.ok) {
    throw new AltegioApiError(
      `Altegio returned HTTP ${response.status}.`,
      response.status,
      payload || text,
    );
  }

  if (payload.success === false) {
    throw new AltegioApiError(
      "Altegio returned an unsuccessful response.",
      response.status,
      payload,
    );
  }

  return payload;
}

async function syncClientNameByPhone(
  config: AltegioConfig,
  locationId: number,
  fullName: string,
  phone: string,
): Promise<void> {
  const normalizedName = fullName.trim();
  const phoneDigits = normalizePhoneDigits(phone);
  if (!normalizedName || !phoneDigits) {
    return;
  }

  try {
    const searchPayload = await requestAltegioBusiness<AltegioClientSearchItem[]>(
      config,
      `/company/${locationId}/clients/search`,
      {
        method: "POST",
        body: JSON.stringify({
          page: 1,
          page_size: 20,
          fields: ["id", "name", "phone"],
          order_by: "id",
          order_by_direction: "DESC",
          operation: "AND",
          filters: [
            {
              type: "quick_search",
              state: { value: phoneDigits },
            },
          ],
        }),
      },
    );

    const clients = Array.isArray(searchPayload.data) ? searchPayload.data : [];
    const matchedClient =
      clients.find((client) => isSamePhone(client.phone, phoneDigits)) ??
      clients[0];
    const clientId = Number(matchedClient?.id);

    if (!Number.isInteger(clientId) || clientId <= 0) {
      return;
    }

    await requestAltegioBusiness(config, `/client/${locationId}/${clientId}`, {
      method: "PUT",
      body: JSON.stringify({
        name: normalizedName,
      }),
    });
  } catch (error) {
    console.warn("[booking] failed to sync client name", {
      locationId,
      phone,
      error: error instanceof Error ? error.message : String(error),
    });
  }
}

export async function checkAltegioConnection(city: City): Promise<AltegioCheckResult> {
  const config = loadConfig();
  const locationId = resolveLocationId(config, city);
  const params = new URLSearchParams({
    count: "1",
    page: "1",
  });
  if (locationId) {
    params.set("location_id", String(locationId));
  }

  const payload = await requestAltegio<unknown[]>(
    config,
    `/book_services/${config.companyId}?${params.toString()}`,
    { method: "GET" },
  );
  const sampleSize = Array.isArray(payload.data) ? payload.data.length : 0;

  return {
    locationId: locationId ?? null,
    sampleSize,
  };
}

export async function createAltegioBooking(
  args: CreateBookingArgs,
): Promise<CreateBookingResult> {
  const config = loadConfig();
  const locationId = requireLocationId(config, args.city);
  const staffId = requireStaffId(config, args.city);
  const serviceIds = resolveServiceIds(config, args.localServiceIds);

  const body: CreateOnlineBookingBody = {
    phone: args.phone,
    fullname: args.fullName,
    email: args.email?.trim() || config.defaultClientEmail || undefined,
    comment: args.comment || undefined,
    type: config.bookingType,
    notify_by_sms: config.notifyBySms,
    notify_by_email: config.notifyByEmail,
    api_id: config.apiId,
    appointments: [
      {
        id: 1,
        services: serviceIds,
        staff_id: staffId,
        datetime: args.datetime,
        custom_fields: {},
      },
    ],
  };

  const payload = await requestAltegio<unknown>(config, `/book_record/${locationId}`, {
    method: "POST",
    body: JSON.stringify(body),
  });

  await syncClientNameByPhone(
    config,
    locationId,
    args.fullName,
    args.phone,
  );

  return {
    locationId,
    staffId,
    serviceIds,
    providerData: payload.data ?? payload,
  };
}

function appendServiceFilters(params: URLSearchParams, serviceIds: number[]) {
  for (const serviceId of serviceIds) {
    params.append("service_ids[]", String(serviceId));
  }
}

function toIsoDate(value: Date): string {
  return value.toISOString().slice(0, 10);
}

export async function getAltegioAvailableDates(
  args: GetAvailableDatesArgs,
): Promise<GetAvailableDatesResult> {
  const config = loadConfig();
  const locationId = requireLocationId(config, args.city);
  const staffId = requireStaffId(config, args.city);
  const serviceIds = resolveServiceIds(config, args.localServiceIds);

  const params = new URLSearchParams();
  params.set("staff_id", String(staffId));
  appendServiceFilters(params, serviceIds);

  const now = new Date();
  const defaultFrom = toIsoDate(now);
  const to = new Date(now);
  to.setDate(now.getDate() + 60);
  const defaultTo = toIsoDate(to);

  params.set("date_from", args.dateFrom || defaultFrom);
  params.set("date_to", args.dateTo || defaultTo);

  const payload = await requestAltegio<{
    booking_dates?: string[];
    working_dates?: string[];
  }>(config, `/book_dates/${locationId}?${params.toString()}`, {
    method: "GET",
  });

  const sourceDates = payload.data?.booking_dates ?? payload.data?.working_dates ?? [];
  const dates = Array.from(new Set(sourceDates)).sort();

  return {
    locationId,
    staffId,
    serviceIds,
    dates,
  };
}

export async function getAltegioAvailableTimes(
  args: GetAvailableTimesArgs,
): Promise<GetAvailableTimesResult> {
  const config = loadConfig();
  const locationId = requireLocationId(config, args.city);
  const staffId = requireStaffId(config, args.city);
  const serviceIds = resolveServiceIds(config, args.localServiceIds);

  const params = new URLSearchParams();
  appendServiceFilters(params, serviceIds);

  const payload = await requestAltegio<Array<{ time?: string; datetime?: string }>>(
    config,
    `/book_times/${locationId}/${staffId}/${args.date}?${params.toString()}`,
    { method: "GET" },
  );

  const slots: AltegioTimeSlot[] = (payload.data ?? [])
    .filter(
      (item): item is { time: string; datetime: string } =>
        Boolean(item?.time && item?.datetime),
    )
    .map((item) => ({
      time: item.time,
      datetime: item.datetime,
    }));

  return {
    locationId,
    staffId,
    serviceIds,
    date: args.date,
    slots,
  };
}
