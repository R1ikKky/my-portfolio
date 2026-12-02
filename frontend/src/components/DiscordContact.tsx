"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { DiscordIcon } from "./icons";
import { Button } from "./ui/button";

export function DiscordContact({ username, href }: { username: string; href: string }) {
  const handleRef = useRef<HTMLSpanElement>(null);
  const [feedback, setFeedback] = useState("");

  async function copyUsername() {
    try {
      await navigator.clipboard.writeText(username);
      setFeedback("Ник скопирован");
    } catch {
      const selection = window.getSelection();
      const handle = handleRef.current;
      if (!selection || !handle) {
        setFeedback("Скопируйте ник вручную");
        return;
      }
      const range = new Range();
      range.selectNodeContents(handle);
      selection.removeAllRanges();
      selection.addRange(range);
      setFeedback("Ник выделен");
    }
  }

  const copied = feedback === "Ник скопирован";

  return (
    <div className="flex items-center gap-1">
      <a href={href} target="_blank" rel="noopener noreferrer" className="contact-link group flex-1">
        <span className="channel-icon" aria-hidden="true"><DiscordIcon size={18} /></span>
        <span className="contact-channel">
          <strong>Discord</strong>
          <span ref={handleRef}>{username}</span>
          <span className="copy-feedback" role="status">{feedback}</span>
        </span>
        <ArrowUpRight size={15} className="contact-arrow arrow-out" aria-hidden="true" />
      </a>
      <Button
        variant="ghost"
        size="icon"
        className="copy-button"
        onClick={copyUsername}
        aria-label="Скопировать ник Discord"
        title="Скопировать ник"
      >
        {copied ? <Check size={17} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
      </Button>
    </div>
  );
}
