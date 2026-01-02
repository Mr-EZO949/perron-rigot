## Perron Rigot Studio — Modern Waxing Experience

Next.js (App Router, TypeScript, Tailwind v4) single-page experience for a premium waxing studio with EN/RU/KZ support, photo-led layout, WhatsApp-first booking, and Alteg portal handoff.

### Run locally

```bash
npm install
npm run dev
# http://localhost:3000
```

### Environment

- `NEXT_PUBLIC_WHATSAPP_NUMBER` – phone used for WhatsApp deep links (defaults to `+77770000000`).
- `NEXT_PUBLIC_ALTEG_BOOKING_URL` (or `ALTEG_BOOKING_URL`) – link to your Alteg booking portal used for the booking CTA and manage page.

### Structure

- `src/data/content.ts` – EN/RU/KZ copy, FAQ, city meta, booking steps.
- `src/data/services.ts` – service catalog with per-city pricing and categories.
- `src/components/sections` – hero, services, why, booking, brand story, FAQ, contact.
- `src/app/api/bookings` – booking request handler that returns the Alteg portal link and WhatsApp preview data (no database).
- `src/app/api/bookings/manage` – returns a pointer to the Alteg portal for reschedule/cancel.
- `src/app/manage` – manage page that links directly to the Alteg portal.
