import type { Metadata } from "next";
import { ThemeProvider } from "next-themes";
import { ArrowUp } from "lucide-react";
import Link from "next/link";
import Header from "@/components/Header";
import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import "@fontsource-variable/lora";
import "@fontsource-variable/lora/wght-italic.css";
import "./globals.css";

const title = "Руслан · Backend-разработчик";
const description =
  "Портфолио backend-разработчика. Node.js, NestJS, API и веб-сервисы на фрилансе.";

export const metadata: Metadata = {
  title: { default: title, template: "%s · Руслан" },
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "ru_RU",
    siteName: title,
  },
  twitter: {
    card: "summary",
    title,
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-scroll-behavior="smooth" suppressHydrationWarning>
      <body className="antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          <a className="skip-link" href="#main">К содержанию</a>
          <Header />
          {children}
          <footer className="site-footer">
            <div className="shell footer-inner">
              <span>© {new Date().getUTCFullYear()} Руслан</span>
              <Link href="/#about">На главную <ArrowUp size={14} aria-hidden="true" /></Link>
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
