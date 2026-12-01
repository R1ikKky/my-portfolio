import type { Metadata } from "next";
import FadeIn from "@/components/FadeIn";
import { LiveProjectGrid } from "@/components/Projects";
import { canonicalPath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Проекты",
  description: "EazyTrading и Lace Beat — проекты Руслана в работе.",
  alternates: canonicalPath("/projects"),
};

export default function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="shell interior-page">
      <div className="page-heading">
        <h1 className="display-title">Проекты<span className="text-accent">.</span></h1>
      </div>

      <section aria-labelledby="live-projects-title">
        <FadeIn className="section-heading">
          <div>
            <h2 id="live-projects-title">В работе</h2>
            <p>Оба сайта обновляются каждый день.</p>
          </div>
        </FadeIn>
        <LiveProjectGrid />
      </section>
    </main>
  );
}
