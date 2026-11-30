import Link from "next/link";
import { Terminal } from "lucide-react";
import { personalInfo } from "@/data";
import { GithubIcon } from "./icons";
import ThemeToggle from "./ThemeToggle";
import { Button } from "./ui/button";

export default function Header() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link href="/" className="wordmark" aria-label="ruslan. На главную">
          <span className="wordmark-icon" aria-hidden="true"><Terminal size={18} /></span>
          <span>ruslan<span className="text-accent">.</span></span>
        </Link>

        <nav className="header-nav" aria-label="Основное меню">
          <Link href="/projects">Проекты</Link>
          <Link href="/#stack" className="hidden sm:inline-flex">Стек</Link>
          <Link href="/#contact">Контакты</Link>
        </nav>

        <div className="header-actions">
          <Button variant="ghost" size="icon" className="hidden sm:inline-flex" asChild>
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub Руслана">
              <GithubIcon size={17} />
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
