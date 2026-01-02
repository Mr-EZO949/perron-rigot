import { NextResponse } from "next/server";
import { ALTEG_BOOKING_URL } from "@/lib/config";

export async function PATCH() {
  return NextResponse.json(
    {
      error:
        "Reschedule/cancel is handled in Alteg. Use the booking link or contact the studio.",
      manageLink: ALTEG_BOOKING_URL,
    },
    { status: 501 },
  );
}
