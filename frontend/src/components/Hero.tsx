import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { personalInfo } from "@/data";
import { HeroFrame } from "./HeroFrame";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export default function Hero() {
  return (
    <section id="about" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-copy">
        <Badge variant="status" className="hero-status">
          <span className="status-dot" aria-hidden="true" />
          Открыт к проектам
        </Badge>
        <h1 className="hero-title" id="hero-title">
          <span className="hero-name">{personalInfo.name}<span className="text-accent">.</span></span>
          <span className="hero-role">{personalInfo.role}</span>
        </h1>
        <p className="hero-description">{personalInfo.bio}</p>
        <div className="hero-actions">
          <Button asChild size="lg" className="group">
            <a href={personalInfo.telegram} target="_blank" rel="noopener noreferrer">
              Обсудить проект <ArrowUpRight size={17} className="arrow-out" aria-hidden="true" />
            </a>
          </Button>
          <Button asChild variant="outline" size="lg" className="group">
            <a href="#projects">
              Смотреть проекты <ArrowDownRight size={17} className="arrow-down" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

      <HeroFrame>
        <Image
          src="/images/compute-stack.webp"
          alt=""
          fill
          preload
          sizes="(max-width: 719px) 90vw, (max-width: 1230px) 43vw, 490px"
          className="hero-image"
        />
      </HeroFrame>
    </section>
  );
}
