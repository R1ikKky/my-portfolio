"use server";

import { cookies } from "next/headers";
import { isLocale, localeCookie, type Locale } from "./settings";

export async function changeLanguage(locale: Locale) {
  if (!isLocale(locale)) throw new Error("Unsupported locale");
  (await cookies()).set(localeCookie, locale, {
    path: "/", sameSite: "lax", httpOnly: true, maxAge: 60 * 60 * 24 * 365,
  });
}
