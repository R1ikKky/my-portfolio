import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { liveProjects, type LiveProject } from "@/data";
import FadeIn from "./FadeIn";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export function ProjectCard({ project }: { project: LiveProject }) {
  const titleId = project.id + "-title";
  const descriptionId = project.id + "-description";

  return (
    <Card className="project-card" aria-labelledby={titleId}>
      <div className="project-preview">
        <div className="preview-bar" aria-hidden="true">
          <span className="preview-dots"><i /><i /><i /></span>
          <span>{project.domain}</span>
        </div>
        <div className="preview-image">
          <Image
            src={project.image}
            alt=""
            fill
            sizes="(max-width: 719px) 92vw, (max-width: 1280px) 47vw, 570px"
            className="object-cover object-top"
          />
        </div>
      </div>
      <div className="project-card-copy">
        <div className="project-card-title">
          <h3 id={titleId}>{project.name}</h3>
          <Badge variant="status">
            <span className="status-dot status-dot-static" aria-hidden="true" />
            В работе
          </Badge>
        </div>
        <p id={descriptionId}>{project.description}</p>
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-describedby={descriptionId}
          className="project-visit group"
        >
          Открыть сайт <span className="sr-only">{project.name}</span>
          <ArrowUpRight size={16} className="arrow-out" aria-hidden="true" />
        </a>
      </div>
    </Card>
  );
}

export function LiveProjectGrid() {
  return (
    <div className="project-grid">
      {liveProjects.map((project, index) => (
        <FadeIn key={project.id} delay={index * 90} className="min-w-0">
          <ProjectCard project={project} />
        </FadeIn>
      ))}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="content-section shell" aria-labelledby="projects-title">
      <FadeIn className="section-heading">
        <div>
          <h2 id="projects-title">Избранные проекты</h2>
          <p>Оба сайта обновляются каждый день.</p>
        </div>
        <Button asChild variant="outline" className="group self-start sm:self-end">
          <Link href="/projects">
            Все проекты <ArrowRight size={16} className="arrow-right" aria-hidden="true" />
          </Link>
        </Button>
      </FadeIn>
      <LiveProjectGrid />
    </section>
  );
}
