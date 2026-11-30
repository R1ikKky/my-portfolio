import type { Metadata } from "next";
import { ContactChannels } from "@/components/Contact";
import { ContactForm } from "@/components/ContactForm";
import { personalInfo } from "@/data";
import { canonicalPath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты",
  description: "Связаться с Русланом по email, в Telegram, ВКонтакте или Discord.",
  alternates: canonicalPath("/contact"),
};

export default function ContactPage() {
  return (
    <main id="main" tabIndex={-1} className="shell interior-page">
      <div className="page-heading">
        <h1 className="display-title">Связаться со мной<span className="text-accent">.</span></h1>
        <p>Расскажите о проекте в форме или <a href="#contact-directory">напишите напрямую</a>.</p>
      </div>

      <div className="contact-layout">
        <ContactForm recipient={personalInfo.email} />
        <section id="contact-directory" tabIndex={-1} className="contact-directory" aria-labelledby="contact-directory-title">
          <h2 id="contact-directory-title">Где я на связи</h2>
          <ContactChannels />
        </section>
      </div>
    </main>
  );
}
