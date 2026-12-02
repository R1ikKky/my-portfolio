import type { Metadata } from "next";
import { getI18n } from "@/i18n/server";
import { LiveProjectGrid } from "@/components/Projects";
import { canonicalPath } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const { messages } = await getI18n();
  return { title: messages.projects.title, description: messages.meta.projects, alternates: canonicalPath("/projects") };
}

export default async function ProjectsPage() {
  const { messages: { projects } } = await getI18n();
  return (
    <main id="main" tabIndex={-1} className="shell interior-page">
      <div className="page-heading">
        <h1 className="display-title">{projects.title}<span className="text-accent">.</span></h1>
        <p>{projects.intro}</p>
      </div>

      <section aria-label={projects.ongoing}>
        <LiveProjectGrid copy={projects} />
      </section>
    </main>
  );
}
