import type { Messages } from "@/i18n/server";
import Image from "next/image";
import portrait from "../../public/images/portrait.webp";
import { ArrowDownRight } from "lucide-react";
import { personalInfo } from "@/data";
import { TelegramIcon } from "./icons";
import { Button } from "./ui/button";

export default function Hero({ copy }: { copy: Messages["hero"] }) {
  const { name, role, bio } = copy;

  return (
    <section id="about" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="hero-role">{role}</p>
        <h1 className="display-title hero-title" id="hero-title">
          <span>{copy.greeting}</span>{" "}<span className="hero-name">{name}.</span>
        </h1>
        <p className="hero-description">{bio}</p>
        <div className="hero-actions">
          <Button asChild className="group">
            <a href={personalInfo.telegram} target="_blank" rel="noopener noreferrer">
              <TelegramIcon size={16} /> {copy.discuss}
            </a>
          </Button>
          <Button asChild variant="outline" className="group">
            <a href="#projects">
              {copy.projects} <ArrowDownRight size={16} className="arrow-down" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

      <figure className="portrait-stage">
        <div className="profile-portrait">
          <Image src={portrait} alt={copy.portrait} fill preload placeholder="blur" sizes="(max-width: 620px) min(32vw, 155px), (max-width: 830px) 23vw, 200px" />
        </div>
        <figcaption><span className="status-dot" aria-hidden="true" />{copy.available}</figcaption>
      </figure>
    </section>
  );
}
