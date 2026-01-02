const defaultAltegBookingUrl = "https://n357024.alteg.io/";

// Public so both client and server can read the same booking link.
export const ALTEG_BOOKING_URL =
  process.env.NEXT_PUBLIC_ALTEG_BOOKING_URL ||
  process.env.ALTEG_BOOKING_URL ||
  defaultAltegBookingUrl;

export const HAS_ALTEG_LINK =
  !!process.env.NEXT_PUBLIC_ALTEG_BOOKING_URL ||
  !!process.env.ALTEG_BOOKING_URL;
