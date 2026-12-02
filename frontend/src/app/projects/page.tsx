import type { Metadata } from "next";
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
        <p>Оба проекта в работе. По ссылкам в карточках — версии, которые обновляются каждый день.</p>
      </div>

      <section aria-label="Проекты в работе">
        <LiveProjectGrid />
      </section>
    </main>
  );
}
