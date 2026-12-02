import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { ContactChannels } from "@/components/Contact";
import { ContactForm } from "@/components/ContactForm";
import { personalInfo } from "@/data";
import { canonicalPath } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { messages } = await getI18n();
  return { title: messages.nav.contact, description: messages.meta.contact, alternates: canonicalPath("/contact") };
}

export default async function ContactPage() {
  const { messages: { contact, form } } = await getI18n();
  return (
    <main id="main" tabIndex={-1} className="shell interior-page">
      <div className="page-heading">
        <h1 className="display-title">{contact.pageTitle}<span className="text-accent">.</span></h1>
        <p>{contact.lead} <a href="#contact-directory">{contact.direct}</a>.</p>
      </div>

      <div className="contact-layout">
        <ContactForm recipient={personalInfo.email} copy={form} />
        <section id="contact-directory" tabIndex={-1} className="contact-directory" aria-labelledby="contact-directory-title">
          <h2 id="contact-directory-title">{contact.directory}</h2>
          <ContactChannels copy={contact} />
        </section>
      </div>
    </main>
  );
}
