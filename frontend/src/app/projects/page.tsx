import type { Metadata } from "next";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { codeProjects } from "@/data";
import FadeIn from "@/components/FadeIn";
import { GithubIcon } from "@/components/icons";
import { LiveProjectGrid } from "@/components/Projects";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { canonicalPath } from "@/lib/site";

export const metadata: Metadata = {
  title: "Проекты",
  description: "EazyTrading, Lace Beat и открытые проекты Руслана на GitHub.",
  alternates: canonicalPath("/projects"),
};

export default function ProjectsPage() {
  return (
    <main id="main" tabIndex={-1} className="shell projects-page">
      <Link href="/" className="back-link"><ArrowLeft size={16} aria-hidden="true" /> На главную</Link>
      <h1>Проекты</h1>

      <section aria-labelledby="live-projects-title" className="projects-page-section">
        <FadeIn className="section-heading">
          <div>
            <h2 id="live-projects-title">В работе</h2>
            <p>Оба сайта обновляются каждый день.</p>
          </div>
        </FadeIn>
        <LiveProjectGrid />
      </section>

      <section aria-labelledby="code-projects-title" className="projects-page-section">
        <FadeIn className="section-heading"><h2 id="code-projects-title">Код на GitHub</h2></FadeIn>
        <div className="project-grid">
          {codeProjects.map((project, index) => (
            <FadeIn key={project.id} delay={index * 80}>
              <Card className="code-card">
                <div className="project-card-title">
                  <h3>{project.name}</h3>
                  {project.inProgress && <Badge variant="status">В работе</Badge>}
                </div>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label="Технологии">
                  {project.tech.map((technology) => (
                    <li key={technology}><Badge variant="outline">{technology}</Badge></li>
                  ))}
                </ul>
                <Button asChild variant="outline" className="group mr-auto">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={"Репозиторий " + project.name}
                  >
                    <GithubIcon size={16} /> Репозиторий <ArrowUpRight size={14} className="arrow-out" aria-hidden="true" />
                  </a>
                </Button>
              </Card>
            </FadeIn>
          ))}
        </div>
      </section>
    </main>
  );
}
