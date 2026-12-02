import Image from "next/image";
import portrait from "../../public/images/portrait.webp";
import { ArrowDownRight } from "lucide-react";
import { personalInfo } from "@/data";
import { TelegramIcon } from "./icons";
import { Button } from "./ui/button";

export default function Hero() {
  const { name, role, bio, telegram } = personalInfo;

  return (
    <section id="about" className="hero shell" aria-labelledby="hero-title">
      <div className="hero-content">
        <p className="hero-role">{role}</p>
        <h1 className="display-title hero-title" id="hero-title">
          <span className="whitespace-nowrap">Привет, я</span>{" "}<em>{name}.</em>
        </h1>
        <p className="hero-description">{bio}</p>
        <div className="hero-actions">
          <Button asChild className="group">
            <a href={telegram} target="_blank" rel="noopener noreferrer">
              <TelegramIcon size={16} /> Обсудить проект
            </a>
          </Button>
          <Button asChild variant="outline" className="group">
            <a href="#projects">
              К проектам <ArrowDownRight size={16} className="arrow-down" aria-hidden="true" />
            </a>
          </Button>
        </div>
      </div>

      <figure className="portrait-stage">
        <div className="profile-portrait">
          <Image src={portrait} alt="Портрет Руслана" fill preload placeholder="blur" sizes="(max-width: 620px) 32vw, 200px" />
        </div>
        <figcaption><span className="status-dot" aria-hidden="true" />Открыт к проектам</figcaption>
      </figure>
    </section>
  );
}
