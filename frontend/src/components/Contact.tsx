import Link from "next/link";
import { ArrowRight, ArrowUpRight, Mail } from "lucide-react";
import { personalInfo } from "@/data";
import { cn } from "@/lib/utils";
import type { Messages } from "@/i18n/server";
import FadeIn from "./FadeIn";
import { DiscordIcon, GithubIcon, TelegramIcon, VkIcon } from "./icons";
import { Button } from "./ui/button";

type ContactCopy = Messages["contact"];

const contactLinks = [
  { key: "email", handle: personalInfo.email, href: "mailto:" + personalInfo.email, Icon: Mail },
  { key: "telegram", handle: "@nester2553", href: personalInfo.telegram, Icon: TelegramIcon },
  { key: "vk", handle: "vk.com/russtik01", href: personalInfo.vk, Icon: VkIcon },
  { key: "github", handle: "r1ikkky", href: personalInfo.github, Icon: GithubIcon },
  { key: "discord", handle: undefined, href: personalInfo.discord, Icon: DiscordIcon },
] as const;

export function ContactChannels({ copy, className }: { copy: ContactCopy; className?: string }) {
  return (
    <ul className={cn("contact-list", className)} aria-label={copy.channels}>
      {contactLinks.map(({ key, handle, href, Icon }, index) => {
        const external = href.startsWith("https://");
        return (
          <li key={key}>
            <FadeIn delay={Math.min(index, 3) * 35}>
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
                className="contact-link group"
              >
                <span className="channel-icon" aria-hidden="true"><Icon size={17} /></span>
                <span className="contact-channel">
                  <strong>{copy.labels[key]}</strong>
                  {handle && <span>{handle}</span>}
                </span>
                <ArrowUpRight size={15} className="contact-arrow arrow-out" aria-hidden="true" />
              </a>
            </FadeIn>
          </li>
        );
      })}
    </ul>
  );
}

export default function Contact({ copy }: { copy: ContactCopy }) {
  return (
    <section id="contact" className="content-section shell contact-invite" aria-labelledby="contact-title">
      <FadeIn className="section-heading">
        <h2 id="contact-title">{copy.invite}<span className="text-accent">?</span></h2>
        <Button asChild variant="outline" className="group">
          <Link href="/contact">
            {copy.write} <ArrowRight size={16} className="arrow-right" aria-hidden="true" />
          </Link>
        </Button>
      </FadeIn>
      <ContactChannels copy={copy} className="home-contact-list" />
    </section>
  );
}
