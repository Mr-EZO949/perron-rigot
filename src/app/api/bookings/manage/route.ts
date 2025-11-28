import { NextResponse } from "next/server";
import { supabaseClient } from "@/lib/supabase";

export async function PATCH(request: Request) {
  const body = await request.json();
  const { token, otp, action, date, time, note } = body;

  if (!token) {
    return NextResponse.json({ error: "Missing token" }, { status: 400 });
  }

  const updates: Record<string, unknown> = {};

  if (action === "cancel") updates.status = "cancelled";
  if (action === "reschedule") {
    if (!date || !time) {
      return NextResponse.json(
        { error: "Date and time required to reschedule" },
        { status: 400 },
      );
    }
    updates.date = date;
    updates.time = time;
    updates.status = "pending";
  }
  if (note) updates.note = note;

  if (Object.keys(updates).length === 0) {
    return NextResponse.json(
      { error: "Nothing to update" },
      { status: 400 },
    );
  }

  if (supabaseClient) {
    const query = supabaseClient
      .from("bookings")
      .update(updates)
      .eq("manage_token", token);

    if (otp) {
      query.eq("otp", otp);
    }

    const { data, error } = await query.select().maybeSingle();
    if (error || !data) {
      return NextResponse.json(
        { error: "Unable to update booking" },
        { status: 400 },
      );
    }
  } else {
    console.info("[offline-mode] manage booking request", body);
  }

  return NextResponse.json({ ok: true });
}
