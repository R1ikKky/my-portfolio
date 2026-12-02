import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { canonicalPath } from "@/lib/site";

export const metadata: Metadata = {
  alternates: canonicalPath("/"),
};

export default async function Home() {
  const { locale, messages } = await getI18n();
  return (
    <main id="main" tabIndex={-1}>
      <Hero copy={messages.hero} />
      <Experience copy={messages.experience} locale={locale} />
      <Projects copy={messages.projects} />
      <Contact copy={messages.contact} />
    </main>
  );
}
