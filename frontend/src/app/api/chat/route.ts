import { setTimeout as delay } from "node:timers/promises";
import { isLocale } from "@/i18n/settings";
import { localTopics, makeReply } from "@/lib/chat/answers";
import { cloudReply, translatedReply, usesProfile } from "@/lib/chat/cloud";
import { replyLanguage } from "@/lib/chat/language";
import { streamType, type ChatEvent, type ChatReply } from "@/lib/chat/stream";

const reply = (data: unknown, status = 200) =>
  Response.json(data, { status, headers: { "Cache-Control": "no-store", Vary: "Accept" } });

async function* replyEvents(language: string, question: string, previous: string[], signal: AbortSignal, streaming: boolean): AsyncGenerator<ChatEvent> {
  let answer: ChatReply | undefined;
  let published = false;
  if (!isLocale(language)) {
    try {
      answer = await translatedReply(language, question, previous, signal);
    } catch {
      signal.throwIfAborted();
      yield { type: "unavailable" };
      return;
    }
  } else {
    const local = localTopics(question, previous);
    const cloud = usesProfile(local) ? undefined : cloudReply(language, question, previous, signal);
    try {
      if (cloud) {
        let next = await cloud.next();
        while (!next.done) {
          published = true;
          if (streaming) yield { type: "text", text: next.value };
          next = await cloud.next();
        }
        answer = next.value;
      }
    } catch {
      // Quota, network, or incomplete model output: finish with the grounded profile reply.
      signal.throwIfAborted();
    } finally {
      await cloud?.return(undefined);
    }
    answer ??= makeReply(language, local);
  }
  if (streaming && !published) {
    // Profile answers are ready immediately. Reveal them in short word groups.
    const groups = answer.answer.match(/(?:\S+\s*){1,3}/gu) ?? [];
    for (const [index, text] of groups.entries()) {
      if (index) await delay(42, undefined, { signal });
      yield { type: "text", text };
    }
  }
  yield { type: "done", ...answer };
}

function streamReply(language: string, question: string, previous: string[], requestSignal: AbortSignal) {
  const connection = new AbortController();
  const signal = AbortSignal.any([requestSignal, connection.signal]);
  const events = replyEvents(language, question, previous, signal, true);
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
  const language = replyLanguage(question, body.previous, body.locale);
  if (request.headers.get("accept")?.includes(streamType)) {
    return streamReply(language, question, body.previous, request.signal);
  }
  for await (const event of replyEvents(language, question, body.previous, request.signal, false)) {
    if (event.type === "unavailable") return reply({}, 503);
    if (event.type === "done") {
      const response = reply({ answer: event.answer, links: event.links });
      response.headers.set("Content-Language", language);
      return response;
    }
  }
  throw new Error("Missing chat reply");
}
