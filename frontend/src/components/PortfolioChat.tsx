"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUp, ArrowUpRight, BriefcaseBusiness, ChevronRight, Coins, Maximize2, MessagesSquare, Minimize2, Orbit, RotateCcw, Waypoints, X } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { personalInfo } from "@/data";
import type { Messages } from "@/i18n/server";
import type { Locale } from "@/i18n/settings";
import { historyAnswerLimit, historyLimit, readEventData, streamType, type ChatEvent, type ChatReply, type ChatTurn } from "@/lib/chat/stream";
import { Button } from "./ui/button";
import "./portfolio-chat.css";

type Message = { role: "user" | "assistant"; text: string; links?: ChatReply["links"]; id: number; language?: string };
const promptIcons = [Coins, BriefcaseBusiness, Waypoints];
const ChatMarkdown = dynamic(() => import("./ChatMarkdown"));

async function receiveReply(response: Response, append: (delta: string) => void): Promise<ChatReply> {
  if (!response.ok) throw new Error("Chat request failed");
  if (!response.headers.get("content-type")?.includes(streamType)) return response.json();
  for await (const data of readEventData(response)) {
    const event: ChatEvent = JSON.parse(data);
    if (event.type === "text" && typeof event.text === "string") append(event.text);
    else if (event.type === "done") return event;
    else throw new Error("Invalid chat event");
  }
  throw new Error("Chat stream ended before completion");
}

export default function PortfolioChat({ copy, locale }: { copy: Messages["chat"]; locale: Locale }) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [partial, setPartial] = useState<Message | null>(null);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [viewport, setViewport] = useState({ height: 0, bottom: 0 });
  const sequence = useRef(0);
  const request = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const followLatest = useRef(true);
  const input = useRef<HTMLTextAreaElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => () => {
    request.current?.abort();
    request.current = null;
  }, []);
  useEffect(() => {
    const view = window.visualViewport;
    if (!open || !view) return;
    function fit() {
      if (view) setViewport({ height: view.height, bottom: Math.max(0, window.innerHeight - view.height - view.offsetTop) });
    }
    fit();
    view.addEventListener("resize", fit);
    view.addEventListener("scroll", fit);
    return () => { view.removeEventListener("resize", fit); view.removeEventListener("scroll", fit); };
  }, [open]);
  useEffect(() => {
    if (log.current && followLatest.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, partial, open, expanded, busy, failed, draft, viewport.height]);

  async function send(text: string, retry = false) {
    const question = text.trim();
    if (!question || question.length > 600 || request.current) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 40000);
    request.current = controller;
    followLatest.current = true;
    setFailed(false);
    setBusy(true);
    const history = retry ? messages.slice(0, -1) : messages;
    if (!retry) {
      const turn: Message = { role: "user", text: question, id: ++sequence.current };
      setMessages([...history.slice(-39), turn]);
      setDraft("");
    }
    const replyId = ++sequence.current;
    try {
      const recent: ChatTurn[] = [];
      for (const [index, message] of history.entries()) {
        const answer = history[index + 1];
        if (message.role === "user" && answer?.role === "assistant") {
          recent.push({ question: message.text, answer: answer.text.slice(0, historyAnswerLimit) });
        }
      }
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json", Accept: streamType },
        body: JSON.stringify({ locale, question, history: recent.slice(-historyLimit) }), signal: controller.signal,
      });
      let received = "";
      const language = response.headers.get("content-language") ?? undefined;
      const data = await receiveReply(response, delta => {
        if (request.current !== controller) return;
        received += delta;
        setPartial({ role: "assistant", id: replyId, text: received, language });
      });
      if (typeof data.answer !== "string" || !Array.isArray(data.links)) throw new Error();
      if (request.current !== controller) return;
      const turn: Message = { role: "assistant", text: data.answer, links: data.links, id: replyId, language };
      setMessages(current => [...current, turn]);
    } catch {
      if (request.current === controller) setFailed(true);
    } finally {
      window.clearTimeout(timer);
      if (request.current === controller) { request.current = null; setPartial(null); setBusy(false); }
    }
  }

  function reset() {
    request.current?.abort();
    request.current = null;
    setBusy(false); setMessages([]); setPartial(null); setFailed(false); setDraft("");
    input.current?.focus();
  }
  function submit(e: FormEvent) { e.preventDefault(); void send(draft); }
  const metrics = viewport.height ? { "--chat-viewport": viewport.height + "px", "--chat-keyboard": viewport.bottom + "px" } as CSSProperties : undefined;
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button className="chat-launcher" aria-label={copy.open}>
          <Orbit size={21} aria-hidden="true" /><span>{copy.open}</span>
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="chat-backdrop" />
        <Dialog.Content className="chat-panel" data-expanded={expanded || undefined} aria-describedby={undefined} style={metrics} onEscapeKeyDown={e => {
          if (expanded) { e.preventDefault(); setExpanded(false); }
        }} onOpenAutoFocus={e => {
          e.preventDefault();
          (window.matchMedia("(pointer: coarse)").matches ? close.current : input.current)?.focus();
        }}>
          <div className="chat-head">
            <div className="chat-avatar"><Orbit size={23} aria-hidden="true" /></div>
            <div className="chat-identity">
              <Dialog.Title>{copy.title}</Dialog.Title>
            </div>
            {messages.length > 0 && <Button variant="ghost" size="icon" className="chat-icon" onClick={reset} aria-label={copy.reset}>
              <RotateCcw size={16} aria-hidden="true" />
            </Button>}
            <Button variant="ghost" size="icon" className="chat-icon" onClick={() => setExpanded(value => !value)}
              aria-label={expanded ? copy.collapse : copy.expand} title={expanded ? copy.collapse : copy.expand}>
              {expanded ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}
            </Button>
            <Dialog.Close asChild><Button ref={close} variant="ghost" size="icon" className="chat-icon" aria-label={copy.close}><X size={19} aria-hidden="true" /></Button></Dialog.Close>
          </div>
          <div className="chat-scroll" ref={log} onScroll={event => {
            const el = event.currentTarget;
            followLatest.current = el.scrollHeight - el.scrollTop - el.clientHeight < 48;
          }}>
            {messages.length === 0 && <div className="chat-intro">
              <MessagesSquare size={25} className="chat-intro-icon" aria-hidden="true" />
              <h3>{copy.intro}</h3><p>{copy.lead}</p>
              <div className="chat-prompts">{copy.suggestions.map((label, i) => {
                const Icon = promptIcons[i];
                return <button type="button" className="chat-prompt" key={label} onClick={() => void send(label)} style={{ "--order": i } as CSSProperties}>
                  <Icon size={16} aria-hidden="true" /><span>{label}</span><ChevronRight size={14} aria-hidden="true" />
                </button>;
              })}</div>
            </div>}
            <div className="chat-messages" role="log" aria-live="polite" aria-busy={busy} aria-label={copy.title}>
              {(partial ? [...messages, partial] : messages).map(m => <div key={m.id} className="chat-turn" lang={m.language} dir="auto" data-role={m.role} data-streaming={m.id === partial?.id || undefined}>
                <span className="sr-only">{m.role === "user" ? copy.you : copy.title} — </span>
                {m.role === "assistant" ? <ChatMarkdown text={m.text} links={m.links} /> : <p>{m.text}</p>}
                {m.links?.map(link => link.href.startsWith("/") ?
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={13} aria-hidden="true" /></Link> :
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={13} aria-hidden="true" /></a>)}
              </div>)}
            </div>
            {busy && !partial && <div className="chat-typing" role="status"><span className="sr-only">{copy.thinking}</span><i /><i /><i /></div>}
            {failed && <div className="chat-failure" role="status">{copy.error} <button type="button" onClick={() => void send(messages.at(-1)?.text ?? "", true)}>{copy.retry}</button></div>}
          </div>
          <div className="chat-foot">
            <form onSubmit={submit} className="chat-composer">
              <div className="chat-input">
                <span aria-hidden="true" className="chat-input-measure">{draft}{" "}</span>
                <textarea rows={2} ref={input} aria-label={copy.placeholder} placeholder={copy.placeholder} maxLength={600} value={draft}
                  onChange={e => setDraft(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(draft); }
                  }} />
              </div>
              <Button type="submit" size="icon" className="chat-send" disabled={!draft.trim() || busy} aria-label={copy.send}><ArrowUp size={18} aria-hidden="true" /></Button>
            </form>
            <a className="chat-human" href={personalInfo.telegram} target="_blank" rel="noopener noreferrer">{copy.human}<ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
