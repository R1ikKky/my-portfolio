import type { Metadata } from "next";
import Hero from "@/components/Hero";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import { canonicalPath } from "@/lib/site";

export const metadata: Metadata = {
  alternates: canonicalPath("/"),
};

export default function Home() {
  return (
    <main id="main" tabIndex={-1}>
      <Hero />
      <Experience />
      <Projects />
      <Contact />
    </main>
  );
}
