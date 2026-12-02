export const languages = {
  ru: { code: "RU", name: "русский" },
  en: { code: "EN", name: "english" },
} as const;

export type Locale = keyof typeof languages;
export const defaultLocale: Locale = "ru";
export const localeCookie = "portfolio-locale";

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && Object.hasOwn(languages, value);
}
