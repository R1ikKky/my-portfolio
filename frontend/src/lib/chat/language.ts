import { detectAll } from "tinyld";
import type { Locale } from "@/i18n/settings";

// Names and stack keywords often account for most of a short question in either language.
const neutral = /https?:\/\/\S+|[\w.+-]+@[\w.-]+|\b(?:j\.?a\.?r\.?v\.?i\.?s|ruslan|eazy[\s-]?trading|lace[\s-]?beat|node(?:\.js)?|nest(?:\.?js)?|postgres(?:ql)?|redis|kafka|rabbitmq|mongodb|typescript|javascript|python|telegram|discord|github|api|rag|lms|sql|b2|vk)\b|руслан(?:а|у|ом|е)?(?!\p{L})/giu;

function messageLanguage(text: string) {
  const words = text.replace(neutral, " ").match(/\p{L}+/gu)?.join(" ");
  if (!words) return;
  const [best] = detectAll(words);
  if (best && best.accuracy >= 0.4) return best.lang;
  if (/\p{Script=Cyrillic}/u.test(words)) return "ru";
  if (/^[a-z ]+$/i.test(words)) return "en";
  return best?.lang;
}

export function replyLanguage(question: string, previous: string[], pageLocale: Locale) {
  return messageLanguage(question) ?? previous.map(messageLanguage).findLast(Boolean) ?? pageLocale;
}
