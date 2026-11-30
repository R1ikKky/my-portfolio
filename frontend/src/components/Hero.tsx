import Image from "next/image";
import { ArrowDownRight, ArrowUpRight, Mail } from "lucide-react";
import { personalInfo } from "@/data";
import { GithubIcon } from "./icons";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export default function Hero() {
  const { name, role, bio, portrait, telegram, email, github } = personalInfo;

  return (
    <section id="about" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-content">
        <h1 className="display-title hero-title" id="hero-title">
          Привет, я {name}<span className="text-accent">.</span>
        </h1>
        <div className="hero-meta">
          <p className="hero-role">{role}</p>
          <Badge variant="status">
            <span className="status-dot" aria-hidden="true" />
            Открыт к проектам
          </Badge>
        </div>
        <p className="hero-description">{bio}</p>
        <div className="hero-actions">
          <Button asChild className="group">
            <a href={telegram} target="_blank" rel="noopener noreferrer">
              Обсудить проект <ArrowUpRight size={16} className="arrow-out" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" className="group">
            <a href="#projects">
              Смотреть проекты <ArrowDownRight size={16} className="arrow-down" aria-hidden="true" />
            </a>
          </Button>
          <div className="hero-socials" role="group" aria-label="Быстрые контакты">
            <Button asChild variant="ghost" size="icon">
              <a href={"mailto:" + email} aria-label="Написать на email">
                <Mail size={17} aria-hidden="true" />
              </a>
            </Button>
            <Button asChild variant="ghost" size="icon">
              <a href={github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Руслана">
                <GithubIcon size={18} />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <div className="profile-portrait" aria-hidden={portrait ? undefined : true}>
        {portrait ? (
          <Image src={portrait} alt="Портрет Руслана" fill sizes="(max-width: 640px) 100px, 172px" className="object-cover" />
        ) : (
          <span className="profile-monogram">{name.slice(0, 1)}</span>
        )}
      </div>
    </section>
  );
}
