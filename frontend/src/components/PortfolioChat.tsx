"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUp, ArrowUpRight, Bot, BriefcaseBusiness, ChevronRight, Coins, MessagesSquare, RotateCcw, Waypoints, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { personalInfo } from "@/data";
import type { Messages } from "@/i18n/server";
import type { Locale } from "@/i18n/settings";
import { Button } from "./ui/button";
import "./portfolio-chat.css";

type ReplyLink = { href: string; label: string };
type Message = { role: "user" | "assistant"; text: string; links?: ReplyLink[]; id: number };
const promptIcons = [Coins, BriefcaseBusiness, Waypoints];

export default function PortfolioChat({ copy, locale, cloud }: { copy: Messages["chat"]; locale: Locale; cloud: boolean }) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [viewport, setViewport] = useState({ height: 0, bottom: 0 });
  const sequence = useRef(0);
  const request = useRef<AbortController | null>(null);
  const log = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLTextAreaElement>(null);
  const close = useRef<HTMLButtonElement>(null);

  useEffect(() => () => request.current?.abort(), []);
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
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, open, busy, failed, viewport.height]);

  async function send(text: string, retry = false) {
    const question = text.trim();
    if (!question || question.length > 600 || request.current) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 15000);
    request.current = controller;
    setFailed(false);
    setBusy(true);
    const history = retry ? messages.slice(0, -1) : messages;
    if (!retry) {
      const turn: Message = { role: "user", text: question, id: ++sequence.current };
      setMessages([...history.slice(-39), turn]);
      setDraft("");
    }
    try {
      const previous = history.filter(m => m.role === "user").slice(-2).map(m => m.text);
      const response = await fetch("/api/chat", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, question, previous }), signal: controller.signal,
      });
      if (!response.ok) throw new Error();
      const data = await response.json();
      if (typeof data.answer !== "string" || !Array.isArray(data.links)) throw new Error();
      if (request.current !== controller) return;
      const turn: Message = { role: "assistant", text: data.answer, links: data.links, id: ++sequence.current };
      setMessages(current => [...current, turn]);
    } catch {
      if (request.current === controller) setFailed(true);
    } finally {
      window.clearTimeout(timer);
      if (request.current === controller) { request.current = null; setBusy(false); }
    }
  }

  function reset() {
    request.current?.abort();
    request.current = null;
    setBusy(false); setMessages([]); setFailed(false); setDraft("");
    input.current?.focus();
  }
  function submit(e: FormEvent) { e.preventDefault(); void send(draft); }
  const metrics = viewport.height ? { "--chat-viewport": viewport.height + "px", "--chat-keyboard": viewport.bottom + "px" } as CSSProperties : undefined;
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <Button className="chat-launcher" aria-label={copy.open}>
          <Bot size={21} aria-hidden="true" /><span>{copy.open}</span>
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="chat-backdrop" />
        <Dialog.Content className="chat-panel" style={metrics} onOpenAutoFocus={e => {
          e.preventDefault();
          (window.matchMedia("(pointer: coarse)").matches ? close.current : input.current)?.focus();
        }}>
          <div className="chat-head">
            <div className="chat-avatar"><Bot size={23} aria-hidden="true" /></div>
            <div className="chat-identity">
              <Dialog.Title>{copy.title}</Dialog.Title>
              <Dialog.Description>{cloud ? copy.cloud : copy.local}</Dialog.Description>
            </div>
            {messages.length > 0 && <Button variant="ghost" size="icon" className="chat-icon" onClick={reset} aria-label={copy.reset}>
              <RotateCcw size={16} aria-hidden="true" />
            </Button>}
            <Dialog.Close asChild><Button ref={close} variant="ghost" size="icon" className="chat-icon" aria-label={copy.close}><X size={19} aria-hidden="true" /></Button></Dialog.Close>
          </div>
          <div className="chat-scroll" ref={log}>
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
            <div className="chat-messages" role="log" aria-live="polite" aria-label={copy.title}>
              {messages.map(m => <div key={m.id} className="chat-turn" data-role={m.role}>
                <span className="sr-only">{m.role === "user" ? copy.you : copy.title}. </span>
                <p>{m.text}</p>
                {m.links?.map(link => link.href.startsWith("/") ?
                  <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}<ArrowUpRight size={13} aria-hidden="true" /></Link> :
                  <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">{link.label}<ArrowUpRight size={13} aria-hidden="true" /></a>)}
              </div>)}
            </div>
            {busy && <div className="chat-typing" role="status"><span className="sr-only">{copy.thinking}</span><i /><i /><i /></div>}
            {failed && <div className="chat-failure" role="status">{copy.error} <button type="button" onClick={() => void send(messages.at(-1)?.text ?? "", true)}>{copy.retry}</button></div>}
          </div>
          <div className="chat-foot">
            <form onSubmit={submit} className="chat-composer">
              <textarea rows={2} ref={input} aria-label={copy.placeholder} placeholder={copy.placeholder} maxLength={600} value={draft}
                onChange={e => setDraft(e.target.value)}
                onKeyDown={e => {
                  if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); void send(draft); }
                }} />
              <Button type="submit" size="icon" className="chat-send" disabled={!draft.trim() || busy} aria-label={copy.send}><ArrowUp size={18} aria-hidden="true" /></Button>
            </form>
            <a className="chat-human" href={personalInfo.telegram} target="_blank" rel="noopener noreferrer">{copy.human}<ArrowUpRight size={13} aria-hidden="true" /></a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
