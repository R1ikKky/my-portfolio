"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Copy, Mail, PenLine } from "lucide-react";
import type { Messages } from "@/i18n/server";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

type MailDraft = {
  body: string;
  name: string;
  copyStatus?: "copied" | "manual";
};

export function ContactForm({ recipient, copy }: { recipient: string; copy: Messages["form"] }) {
  const [draft, setDraft] = useState<MailDraft | null>(null);
  const [validationError, setValidationError] = useState(false);
  const copyStatus = draft?.copyStatus;

  function resetDraft() {
    setDraft(null);
    setValidationError(false);
  }

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim().replace(/\r?\n/g, "\r\n");

    if (!name || !message) {
      setValidationError(true);
      return;
    }

    const body = [message, "", name + " · " + email].join("\r\n");
    setValidationError(false);
    setDraft({ body, name });
  }

  const mailto = draft ? "mailto:" + recipient + "?" + new URLSearchParams({
    subject: copy.subject + " · " + draft.name, body: draft.body,
  }).toString().replaceAll("+", "%20") : undefined;

  async function copyDraft() {
    if (!draft) return;

    let status: MailDraft["copyStatus"];
    try {
      await navigator.clipboard.writeText(draft.body.replace(/\r\n/g, "\n"));
      status = "copied";
    } catch {
      status = "manual";
    }
    setDraft((current) => current === draft ? { ...current, copyStatus: status } : current);
  }

  return (
    <form
      className="contact-form"
      action={"mailto:" + recipient}
      method="post"
      encType="text/plain"
      aria-labelledby="contact-form-title"
      onSubmit={prepareDraft}
      onChange={resetDraft}
    >
      <h2 id="contact-form-title">{copy.title}</h2>
      <div className="contact-fields">
        <div className="form-field">
          <label htmlFor="contact-name">{copy.name}</label>
          <Input id="contact-name" name="name" autoComplete="name" maxLength={80} required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">{copy.email}</label>
          <Input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className="form-field form-message">
          <label htmlFor="contact-message">{copy.message}</label>
          <Textarea id="contact-message" name="message" placeholder={copy.placeholder} maxLength={1600} required />
        </div>
      </div>

      <Button type="submit">
        <PenLine size={16} aria-hidden="true" /> {copy.prepare}
      </Button>
      {validationError && <p className="form-feedback form-error" role="alert">{copy.invalid}</p>}
      <p className="form-feedback" role="status">
        {copyStatus === "copied" && copy.copied}
        {copyStatus === "manual" && copy.manual}
        {draft && !copyStatus && copy.ready}
      </p>

      {draft && (
        <div className="contact-draft">
          <div className="draft-actions">
            <Button asChild variant="outline" className="group">
              <a href={mailto}>
                <Mail size={16} aria-hidden="true" /> {copy.open}
                <ArrowUpRight size={14} className="arrow-out" aria-hidden="true" />
              </a>
            </Button>
            <Button variant="ghost" onClick={copyDraft}>
              <Copy size={16} aria-hidden="true" /> {copy.copy}
            </Button>
          </div>
          {copyStatus === "manual" && (
            <div className="form-field">
              <label htmlFor="contact-draft">{copy.body}</label>
              <Textarea id="contact-draft" value={draft.body} readOnly onFocus={(event) => event.currentTarget.select()} />
            </div>
          )}
        </div>
      )}
    </form>
  );
}
