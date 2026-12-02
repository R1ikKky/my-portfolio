import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Messages } from "@/i18n/server";
import Image from "next/image";
import Link from "next/link";
import { liveProjects, type LiveProject } from "@/data";
import FadeIn from "./FadeIn";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

type ProjectCopy = Messages["projects"];

function ProjectCard({ project, copy }: { project: LiveProject; copy: ProjectCopy }) {
  const titleId = project.id + "-title";
  const descriptionId = project.id + "-description";

  return (
    <Card className="project-card" aria-labelledby={titleId} data-project={project.id}>
      <div className="project-preview" aria-hidden="true">
        <div className="preview-window">
          <div className="preview-toolbar"><i /><span>{project.domain}</span></div>
          <div className="preview-image">
            <Image
              src={project.image}
              alt=""
              fill
              sizes="(max-width: 640px) 80vw, (max-width: 1280px) 40vw, 462px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
      <div className="project-card-copy">
        <div className="project-card-title">
          <h3 id={titleId}>{project.name}</h3>
          <Badge variant="status">
            <span className="status-dot" aria-hidden="true" />
            {copy.status}
          </Badge>
        </div>
        <p id={descriptionId}>{copy.descriptions[project.id]}</p>
        <div className="project-card-meta">
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-describedby={descriptionId}
            className="project-visit group"
          >
            {copy.visit} <span className="sr-only">{project.name}</span>
            <ArrowUpRight size={16} className="arrow-out" aria-hidden="true" />
          </a>
        </div>
      </div>
    </Card>
  );
}

export function LiveProjectGrid({ copy }: { copy: ProjectCopy }) {
  return (
    <div className="project-grid">
      {liveProjects.map((project, index) => (
        <FadeIn key={project.id} delay={index * 90} className="min-w-0">
          <ProjectCard project={project} copy={copy} />
        </FadeIn>
      ))}
    </div>
  );
}

export default function Projects({ copy }: { copy: ProjectCopy }) {
  return (
    <section id="projects" className="content-section shell" aria-labelledby="projects-title">
      <FadeIn className="section-heading">
        <div>
          <h2 id="projects-title">{copy.ongoing}</h2>
          <p>{copy.daily}</p>
        </div>
        <Button asChild variant="ghost" className="group section-link">
          <Link href="/projects">
            <span className="section-link-label">{copy.all}</span>
            <ArrowRight size={16} className="arrow-right" aria-hidden="true" />
          </Link>
        </Button>
      </FadeIn>
      <LiveProjectGrid copy={copy} />
    </section>
  );
}
