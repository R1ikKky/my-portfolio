import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main id="main" tabIndex={-1} className="shell not-found">
      <p className="section-label">404</p>
      <h1>Страница не найдена</h1>
      <Button asChild className="mt-7">
        <Link href="/"><ArrowLeft size={16} aria-hidden="true" /> На главную</Link>
      </Button>
    </main>
  );
}
