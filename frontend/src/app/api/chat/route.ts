import { isLocale } from "@/i18n/settings";
import { replyEvents } from "@/lib/chat/cloud";
import { replyLanguage } from "@/lib/chat/language";
import { historyAnswerLimit, historyLimit, streamType, type ChatTurn } from "@/lib/chat/stream";

const reply = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store", Vary: "Accept" } });

function streamReply(language: string, question: string, history: ChatTurn[], previous: string[], requestSignal: AbortSignal) {
  const connection = new AbortController();
  const signal = AbortSignal.any([requestSignal, connection.signal]);
  const events = replyEvents(language, question, history, previous, signal);
  const encoder = new TextEncoder();
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(": connected\n\n"));
    },
    async pull(controller) {
      const next = await events.next();
      if (next.done) controller.close();
      else controller.enqueue(encoder.encode("data: " + JSON.stringify(next.value) + "\n\n"));
    },
    async cancel() {
      connection.abort();
      await events.return(undefined);
    },
  });
  return new Response(body, {
    headers: {
      "Content-Type": streamType + "; charset=utf-8",
      "Content-Language": language,
      "Cache-Control": "no-store, no-transform",
      "X-Accel-Buffering": "no",
      Vary: "Accept",
    },
  });
}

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
      if (length > 65_536) {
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

function validTurn(value: unknown): value is ChatTurn {
  return typeof value === "object" && value !== null &&
    "question" in value && typeof value.question === "string" && value.question.length > 0 && value.question.length <= 600 &&
    "answer" in value && typeof value.answer === "string" && value.answer.length > 0 && value.answer.length <= historyAnswerLimit;
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) return reply({}, 415);
  if (request.headers.get("sec-fetch-site") === "cross-site") return reply({}, 403);
  const body = await readQuestion(request);
  if (!body || !isLocale(body.locale) || typeof body.question !== "string" ||
      !body.question.trim() || body.question.length > 600) return reply({}, 400);
  const { history = [], previous = [] } = body;
  if (!Array.isArray(history) || history.length > historyLimit || !history.every(validTurn) ||
      !Array.isArray(previous) || previous.length > 2 || !previous.every(q => typeof q === "string" && q.length <= 600)) return reply({}, 400);
  const question = body.question.trim();
  const language = replyLanguage(question, history.length ? history.map(turn => turn.question) : previous, body.locale);
  if (request.headers.get("accept")?.includes(streamType)) {
    return streamReply(language, question, history, previous, request.signal);
  }
  for await (const event of replyEvents(language, question, history, previous, request.signal)) {
    if (event.type === "unavailable") return reply({}, 503);
    if (event.type === "done") {
      const response = reply({ answer: event.answer, links: event.links });
      response.headers.set("Content-Language", language);
      return response;
    }
  }
  throw new Error("Missing chat reply");
}
