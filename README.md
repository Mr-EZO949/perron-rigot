## Perron Rigot Studio — Modern Waxing Experience

Next.js (App Router, TypeScript, Tailwind v4) single-page experience for a premium waxing studio with EN/RU/KZ support, photo-led layout, WhatsApp-first booking, and magic-link management.

### Run locally

```bash
npm install
npm run dev
# http://localhost:3000
```

### Environment

- `NEXT_PUBLIC_WHATSAPP_NUMBER` – phone used for WhatsApp deep links (defaults to `+77770000000`).
- `NEXT_PUBLIC_SITE_URL` – base URL used to build manage links (e.g. `https://perronrigot.kz`).
- `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` (or `SUPABASE_ANON_KEY`) – optional. If provided, API routes persist bookings and updates to Supabase.

### Supabase schema (optional)

Create a `bookings` table with these columns:

| column         | type      |
| -------------- | --------- |
| id             | uuid (pk) |
| city           | text      |
| service_id     | text      |
| service_name   | text      |
| price          | numeric   |
| date           | text      |
| time           | text      |
| specialist     | text      |
| name           | text      |
| phone          | text      |
| note           | text      |
| locale         | text      |
| manage_token   | text      |
| otp            | text      |
| status         | text      |
| created_at     | timestamptz (default now) |

RLS example: allow inserts/updates with service role key or build policies for anon if needed.

### Structure

- `src/data/content.ts` – EN/RU/KZ copy, FAQ, city meta, booking steps.
- `src/data/services.ts` – service catalog with per-city pricing and categories.
- `src/components/sections` – hero, services, why, booking, brand story, FAQ, contact.
- `src/app/api/bookings` – booking creation + manage link / OTP generation.
- `src/app/api/bookings/manage` – reschedule/cancel endpoint.
- `src/app/manage` – magic-link management UI (reschedule/cancel without login).
