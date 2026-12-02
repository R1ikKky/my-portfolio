"use client";

import { useTransition, type CSSProperties } from "react";
import { changeLanguage } from "@/i18n/actions";
import { languages, type Locale } from "@/i18n/settings";
import type { Messages } from "@/i18n/server";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Terminal } from "lucide-react";
import { personalInfo } from "@/data";
import { GithubIcon } from "./icons";
import { Button } from "./ui/button";
import { ToolHint, TooltipProvider } from "./ui/tooltip";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", key: "home" },
  { href: "/projects", key: "projects" },
  { href: "/contact", key: "contact" },
] as const;

export default function Header({ locale, nav, name }: { locale: Locale; nav: Messages["nav"]; name: string }) {
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const codes = Object.keys(languages) as Locale[];
  const nextLocale = codes[(codes.indexOf(locale) + 1) % codes.length];
  const target = languages[nextLocale];

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="site-brand" aria-label={nav.brand}>
          <span className="nav-mark" aria-hidden="true"><Terminal size={19} /></span>
          <span className="brand-name">{name}<span>.</span></span>
        </Link>
        <nav className="header-nav" aria-label={nav.menu}
          style={{ "--nav-index": links.findIndex(({ href }) => href === pathname), "--nav-count": links.length } as CSSProperties}>
          {links.map(({ href, key }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {nav[key]}
            </Link>
          ))}
        </nav>
        <TooltipProvider delayDuration={350}>
          <div className="header-tools">
            <ToolHint label={nav.github}>
              <Button asChild size="icon" variant="ghost" className="header-social">
                <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label={nav.github}>
                  <GithubIcon size={18} />
                </a>
              </Button>
            </ToolHint>
            <ToolHint label={nav.mail}>
              <Button asChild size="icon" variant="ghost" className="header-social">
                <a href={"mailto:" + personalInfo.email} aria-label={nav.mail}>
                  <Mail size={18} aria-hidden="true" />
                </a>
              </Button>
            </ToolHint>
            <ToolHint label={nav.language + " · " + target.name}>
              <Button
                variant="ghost"
                size="icon"
                className="language-toggle"
                aria-label={target.code + " · " + target.name + " · " + nav.language}
                aria-disabled={pending}
                onClick={() => {
                  if (!pending) startTransition(() => changeLanguage(nextLocale));
                }}
              >
                <span lang={nextLocale}>{target.code}</span>
              </Button>
            </ToolHint>
            <ThemeToggle label={nav.theme} />
          </div>
        </TooltipProvider>
      </div>
    </header>
  );
}
