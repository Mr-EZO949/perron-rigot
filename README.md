## Perron Rigot Studio — Modern Waxing Experience

Next.js (App Router, TypeScript, Tailwind v4) single-page experience for a premium waxing studio with EN/RU/KZ support, photo-led layout, WhatsApp-first booking, and Altegio API integration.

### Run locally

```bash
npm install
npm run dev
# http://localhost:3000
```

### Environment

- `NEXT_PUBLIC_WHATSAPP_NUMBER` – phone used for WhatsApp deep links (defaults to `+77770000000`).
- `NEXT_PUBLIC_ALTEG_BOOKING_URL` (or `ALTEG_BOOKING_URL`) – link to your Altegio booking portal used for success/manage links.
- `ALTEGIO_USER_TOKEN` – required, bearer token for Altegio Public API.
- `ALTEGIO_PARTNER_TOKEN` – recommended, partner token header used by Altegio docs/examples.
- `ALTEGIO_COMPANY_ID` – required, company id used for safe connectivity check.
- `ALTEGIO_LOCATION_ID` – optional default location id (required for real booking if no city map is provided).
- `ALTEGIO_LOCATION_MAP_JSON` – optional per-city location map, e.g. `{"astana":12345,"pavlodar":67890}`.
- `ALTEGIO_DEFAULT_STAFF_ID` – optional default staff id used for appointment creation (`0` = any specialist).
- `ALTEGIO_DEFAULT_CLIENT_EMAIL` – optional fallback email sent to Altegio when the user leaves email empty.
- `ALTEGIO_STAFF_MAP_JSON` – optional per-city staff map, e.g. `{"astana":222,"pavlodar":333}`.
- `ALTEGIO_SERVICE_MAP_JSON` – map local service ids to Altegio service ids, e.g. `{"signature-combo":1001,"legs-to-knee":1002}`.
- `ALTEGIO_FALLBACK_SERVICE_ID` – optional single Altegio service id (e.g. "Any zone") used when no mapping exists.
- `ALTEGIO_NOTIFY_BY_SMS` – optional `0` or `1` (defaults to `0`).
- `ALTEGIO_API_BASE_URL` – optional override (defaults to `https://api.alteg.io/api/v1`).

Example `.env.local`:

```bash
NEXT_PUBLIC_WHATSAPP_NUMBER=+77770000000
NEXT_PUBLIC_ALTEG_BOOKING_URL=https://n357024.alteg.io/

ALTEGIO_USER_TOKEN=...
ALTEGIO_PARTNER_TOKEN=...
ALTEGIO_COMPANY_ID=123456
ALTEGIO_LOCATION_MAP_JSON={"astana":111111,"pavlodar":222222}
ALTEGIO_DEFAULT_STAFF_ID=999971
ALTEGIO_SERVICE_MAP_JSON={"signature-combo":555001,"legs-to-knee":555002}
ALTEGIO_FALLBACK_SERVICE_ID=5498796
ALTEGIO_DEFAULT_CLIENT_EMAIL=alex.albina@inbox.ru
ALTEGIO_NOTIFY_BY_SMS=0
```

### Testing flow (safe first)

1. Fill booking form and submit once.
2. Backend sends `action=check` and calls `GET /book_services/{company_id}` (no booking is created).
3. UI shows connection OK.
4. Submit the same data again.
5. Backend sends `action=create` and calls `POST /book_record/{location_id}` to create booking.
6. In Altegio booking details, confirm:
   - `staff_id` is `999971`
   - `services` contains fallback service `5498796` when service mapping is empty
   - `email` equals client email or fallback `alex.albina@inbox.ru` when client left it empty
   - comment includes website-selected services and requested slot

### Live availability

- Booking UI now fetches real dates from Altegio `book_dates` and slots from `book_times` via `POST /api/bookings/availability`.
- If a date/time is no longer available, the selected slot is cleared automatically before submission.

Optional API-only test:

```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "action":"check",
    "city":"pavlodar",
    "serviceId":"signature-combo",
    "date":"2026-03-05",
    "time":"10:00",
    "name":"Test Client",
    "phone":"+7 (777) 123-45-67",
    "locale":"en"
  }'
```

Availability API test (dates only, no booking creation):

```bash
curl -X POST http://localhost:3000/api/bookings/availability \
  -H "Content-Type: application/json" \
  -d '{
    "city":"pavlodar",
    "serviceId":"signature-combo"
  }'
```

Availability API test (times for a specific date):

```bash
curl -X POST http://localhost:3000/api/bookings/availability \
  -H "Content-Type: application/json" \
  -d '{
    "city":"pavlodar",
    "serviceId":"signature-combo",
    "date":"2026-03-10"
  }'
```

Real booking API test (creates a booking):

```bash
curl -X POST http://localhost:3000/api/bookings \
  -H "Content-Type: application/json" \
  -d '{
    "action":"create",
    "city":"pavlodar",
    "serviceId":"signature-combo",
    "date":"2026-03-10",
    "time":"12:00",
    "name":"Test Client",
    "phone":"+7 (777) 123-45-67",
    "locale":"en"
  }'
```

### Structure

- `src/data/content.ts` – EN/RU/KZ copy, FAQ, city meta, booking steps.
- `src/data/services.ts` – service catalog with per-city pricing and categories.
- `src/components/sections` – hero, services, why, booking, brand story, FAQ, contact.
- `src/app/api/bookings` – booking handler with two-step flow (`check` then `create`) for Altegio.
- `src/app/api/bookings/manage` – returns a pointer to Altegio portal for reschedule/cancel.
- `src/lib/altegio.ts` – server-side Altegio API client and env/config validation.
- `src/app/manage` – manage page that links directly to Altegio portal.
