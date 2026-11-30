import { ArrowUpRight } from "lucide-react";
import { personalInfo } from "@/data";
import { DiscordContact } from "./DiscordContact";
import FadeIn from "./FadeIn";
import { GithubIcon, TelegramIcon, VkIcon } from "./icons";

const contactLinks = [
  { label: "Telegram", handle: "@Nester2553", href: personalInfo.telegram, Icon: TelegramIcon },
  { label: "ВКонтакте", handle: "vk.com/russtik01", href: personalInfo.vk, Icon: VkIcon },
  { label: "GitHub", handle: "R1ikKky", href: personalInfo.github, Icon: GithubIcon },
];

export default function Contact() {
  return (
    <section id="contact" className="content-section contact-section shell" aria-labelledby="contact-title">
      <FadeIn>
        <div className="contact-panel">
          <div className="contact-intro">
            <p className="section-label">Контакты</p>
            <h2 id="contact-title">Есть задача?<br />Давайте обсудим.</h2>
            <p>Расскажите, что нужно сделать и в какие сроки. Удобнее всего написать мне в Telegram.</p>
          </div>

          <ul className="contact-list" aria-label="Способы связи">
            {contactLinks.map(({ label, handle, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer" className="contact-link group">
                  <span className="channel-icon"><Icon size={18} /></span>
                  <span className="contact-channel">
                    <strong>{label}</strong>
                    <span>{handle}</span>
                  </span>
                  <ArrowUpRight size={16} className="contact-arrow arrow-out" aria-hidden="true" />
                </a>
              </li>
            ))}
            <li><DiscordContact username={personalInfo.discord} /></li>
          </ul>
        </div>
      </FadeIn>
    </section>
  );
}
