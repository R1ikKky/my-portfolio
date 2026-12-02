import type { Metadata, Viewport } from "next";
import { ThemeProvider } from "next-themes";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { getI18n } from "@/i18n/server";
import Header from "@/components/Header";
import PortfolioChat from "@/components/PortfolioChat";
import { cloudEnabled } from "@/lib/chat/cloud";
import "@fontsource-variable/nunito";
import "@fontsource-variable/nunito/wght-italic.css";
import "@fontsource-variable/jetbrains-mono";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export async function generateMetadata(): Promise<Metadata> {
  const { locale, messages: { meta, hero } } = await getI18n();
  return {
    title: { default: meta.title, template: "%s · " + hero.name },
    description: meta.description,
    openGraph: { title: meta.title, description: meta.description, type: "website", locale, siteName: meta.title },
    twitter: { card: "summary", title: meta.title, description: meta.description },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { locale, messages: { hero, nav, chat } } = await getI18n();
  return (
    <html lang={locale} data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <a className="skip-link" href="#main">{nav.skip}</a>
          <Header locale={locale} nav={nav} name={hero.name} />
          {children}
          <footer className="site-footer">
            <div className="shell footer-inner">
              <span>© {new Date().getUTCFullYear()} {hero.name}</span>
              <Link href="/#about">{nav.back} <ArrowUp size={14} aria-hidden="true" /></Link>
            </div>
          </footer>
          <PortfolioChat copy={chat} locale={locale} cloud={cloudEnabled()} />
        </ThemeProvider>
      </body>
    </html>
  );
}
