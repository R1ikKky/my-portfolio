import { EventSourceParserStream } from "eventsource-parser/stream";

export const streamType = "text/event-stream";
export type ChatTurn = { question: string; answer: string };
export const historyLimit = 4;
export const historyAnswerLimit = 3200;
export type ChatReply = { answer: string; links: { href: string; label: string }[] };
export type ChatEvent = { type: "text"; text: string } | { type: "unavailable" } | ({ type: "done" } & ChatReply);

export async function* readEventData(response: Response) {
  if (!response.body) throw new Error("Missing event stream");
  const reader = response.body
    .pipeThrough(new TextDecoderStream())
    .pipeThrough(new EventSourceParserStream({ maxBufferSize: 64 * 1024 }))
    .getReader();
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) return;
      yield value.data;
    }
  } finally {
    await reader.cancel().catch(() => {});
    reader.releaseLock();
  }
}
