import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_KEY =
  process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY;

export type BookingRecord = {
  id?: string;
  city: string;
  service_id: string;
  service_name: string;
  price: number;
  date: string;
  time: string;
  specialist?: string;
  name: string;
  phone: string;
  note?: string;
  locale?: string;
  manage_token: string;
  otp: string;
  status: "pending" | "confirmed" | "cancelled";
};

export const supabaseClient =
  SUPABASE_URL && SUPABASE_KEY
    ? createClient(SUPABASE_URL, SUPABASE_KEY)
    : null;
