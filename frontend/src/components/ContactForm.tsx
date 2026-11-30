"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Copy, Mail, PenLine } from "lucide-react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";

type MailDraft = {
  body: string;
  href: string;
  copyStatus?: "copied" | "manual";
};

export function ContactForm({ recipient }: { recipient: string }) {
  const [draft, setDraft] = useState<MailDraft | null>(null);
  const [validationError, setValidationError] = useState("");
  const copyStatus = draft?.copyStatus;

  function resetDraft() {
    setDraft(null);
    setValidationError("");
  }

  function prepareDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get("name") ?? "").trim();
    const email = String(fields.get("email") ?? "").trim();
    const message = String(fields.get("message") ?? "").trim().replace(/\r?\n/g, "\r\n");

    if (!name || !message) {
      setValidationError("Введите имя и сообщение.");
      return;
    }

    const body = [message, "", name + " · " + email].join("\r\n");
    const subject = encodeURIComponent("Проект · " + name);
    setValidationError("");
    setDraft({
      body,
      href: "mailto:" + recipient + "?subject=" + subject + "&body=" + encodeURIComponent(body),
    });
  }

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
      <h2 id="contact-form-title">Сообщение</h2>
      <div className="contact-fields">
        <div className="form-field">
          <label htmlFor="contact-name">Имя</label>
          <Input id="contact-name" name="name" autoComplete="name" maxLength={80} required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email">Ваш email</label>
          <Input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required />
        </div>
        <div className="form-field form-message">
          <label htmlFor="contact-message">О проекте</label>
          <Textarea id="contact-message" name="message" placeholder="Задача, сроки и ссылки, если есть" maxLength={1600} required />
        </div>
      </div>

      <Button type="submit">
        <PenLine size={16} aria-hidden="true" /> Подготовить письмо
      </Button>
      {validationError && <p className="form-feedback form-error" role="alert">{validationError}</p>}
      <p className="form-feedback" role="status">
        {copyStatus === "copied" && "Сообщение скопировано."}
        {copyStatus === "manual" && "Выделите и скопируйте текст письма."}
        {draft && !copyStatus && "Черновик готов."}
      </p>

      {draft && (
        <div className="contact-draft">
          <div className="draft-actions">
            <Button asChild variant="outline" className="group">
              <a href={draft.href}>
                <Mail size={16} aria-hidden="true" /> Открыть в почте
                <ArrowUpRight size={14} className="arrow-out" aria-hidden="true" />
              </a>
            </Button>
            <Button variant="ghost" onClick={copyDraft}>
              <Copy size={16} aria-hidden="true" /> Скопировать текст
            </Button>
          </div>
          {copyStatus === "manual" && (
            <div className="form-field">
              <label htmlFor="contact-draft">Текст письма</label>
              <Textarea id="contact-draft" value={draft.body} readOnly onFocus={(event) => event.currentTarget.select()} />
            </div>
          )}
        </div>
      )}
    </form>
  );
}
