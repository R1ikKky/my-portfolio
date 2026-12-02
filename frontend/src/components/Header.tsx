"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, Terminal } from "lucide-react";
import { personalInfo } from "@/data";
import { GithubIcon } from "./icons";
import { Button } from "./ui/button";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/", label: "Главная" },
  { href: "/projects", label: "Проекты" },
  { href: "/contact", label: "Контакты" },
];

export default function Header() {
  const pathname = usePathname();

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="site-brand" aria-label="Руслан — на главную">
          <span className="nav-mark" aria-hidden="true"><Terminal size={19} /></span>
          <span className="brand-name">Руслан<span>.</span></span>
        </Link>
        <nav className="header-nav" aria-label="Основное меню">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-tools">
          <Button asChild size="icon" variant="ghost" className="header-social">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Руслана"><GithubIcon size={17} /></a>
          </Button>
          <Button asChild size="icon" variant="ghost" className="header-social">
            <a href={"mailto:" + personalInfo.email} aria-label="Написать на email"><Mail size={17} aria-hidden="true" /></a>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
