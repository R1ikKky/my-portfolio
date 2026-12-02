import { cache } from "react";
import { cookies } from "next/headers";
import ru from "./ru.json";
import en from "./en.json";
import { defaultLocale, isLocale, localeCookie, type Locale } from "./settings";

export type Messages = typeof ru;
const dictionaries = { ru, en } satisfies Record<Locale, Messages>;

export function getMessages(locale: Locale) {
  return dictionaries[locale];
}

export const getI18n = cache(async () => {
  const saved = (await cookies()).get(localeCookie)?.value;
  const locale = isLocale(saved) ? saved : defaultLocale;
  return { locale, messages: dictionaries[locale] };
});
