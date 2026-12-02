import { isLocale } from "@/i18n/settings";
import { localTopics, makeReply } from "@/lib/chat/answers";
import { cloudReply } from "@/lib/chat/cloud";

const reply = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store" } });

async function readQuestion(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return;
  const decoder = new TextDecoder();
  let length = 0;
  let text = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      length += value.byteLength;
      if (length > 12_288) {
        await reader.cancel();
        return;
      }
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch {
    return;
  } finally {
    reader.releaseLock();
  }
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({}, 415);
  if (request.headers.get("sec-fetch-site") === "cross-site") return reply({}, 403);
  const body = await readQuestion(request);
  if (!body || !isLocale(body.locale) || typeof body.question !== "string" ||
      !body.question.trim() || body.question.length > 600 || !Array.isArray(body.previous) ||
      body.previous.length > 2 || !body.previous.every((q: unknown) => typeof q === "string" && q.length <= 600)) return reply({}, 400);
  const question = body.question.trim();
  const local = localTopics(question, body.previous);
  const profileTopics = ["salary", "rates", "botRate", "freelance", "work", "availability", "english", "identity", "thanks"];
  const useProfile = local.some(topic => profileTopics.includes(topic));
  const cloud = useProfile ? undefined : await cloudReply(body.locale, question, body.previous, request.signal);
  const selected = cloud?.topics ?? local;
  const result = makeReply(body.locale, selected);
  if (cloud?.answer && !selected.includes("unknown") && !selected.some(topic => profileTopics.includes(topic))) {
    result.answer = cloud.answer;
  }
  return reply(result);
}
