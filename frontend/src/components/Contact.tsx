import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { personalInfo } from "@/data";
import { cn } from "@/lib/utils";
import { DiscordContact } from "./DiscordContact";
import FadeIn from "./FadeIn";
import { GithubIcon, TelegramIcon, VkIcon } from "./icons";
import { Button } from "./ui/button";

const contactLinks = [
  { label: "Email", handle: personalInfo.email, href: "mailto:" + personalInfo.email, Icon: Mail },
  { label: "Telegram", handle: "@Nester2553", href: personalInfo.telegram, Icon: TelegramIcon },
  { label: "ВКонтакте", handle: "vk.com/russtik01", href: personalInfo.vk, Icon: VkIcon },
  { label: "GitHub", handle: "R1ikKky", href: personalInfo.github, Icon: GithubIcon },
];

export function ContactChannels({ className }: { className?: string }) {
  return (
    <ul className={cn("contact-list", className)} aria-label="Способы связи">
      {contactLinks.map(({ label, handle, href, Icon }) => {
        const external = href.startsWith("https://");
        return (
          <li key={label}>
            <a
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              className="contact-link group"
            >
              <span className="channel-icon" aria-hidden="true"><Icon size={17} /></span>
              <span className="contact-channel">
                <strong>{label}</strong>
                <span>{handle}</span>
              </span>
              <ArrowUpRight size={15} className="contact-arrow arrow-out" aria-hidden="true" />
            </a>
          </li>
        );
      })}
      <li><DiscordContact username={personalInfo.discord} href={personalInfo.discordUrl} /></li>
    </ul>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="content-section shell contact-invite" aria-labelledby="contact-title">
      <FadeIn className="section-heading">
        <h2 id="contact-title">Обсудим проект<span className="text-accent">?</span></h2>
        <Button asChild variant="outline" className="group">
          <Link href="/contact">
            Написать письмо <ArrowRight size={16} className="arrow-right" aria-hidden="true" />
          </Link>
        </Button>
      </FadeIn>
      <FadeIn>
        <ContactChannels className="home-contact-list" />
      </FadeIn>
    </section>
  );
}
