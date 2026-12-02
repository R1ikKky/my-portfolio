import { getI18n } from "@/i18n/server";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function NotFound() {
  const { messages } = await getI18n();
  return (
    <main id="main" tabIndex={-1} className="shell interior-page not-found">
      <p className="section-label">404</p>
      <h1 className="display-title">{messages.missing}</h1>
      <Button asChild className="mt-7">
        <Link href="/"><ArrowLeft size={16} aria-hidden="true" /> {messages.nav.back}</Link>
      </Button>
    </main>
  );
}
