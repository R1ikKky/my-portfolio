"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "./ui/button";
import { ToolHint } from "./ui/tooltip";

export default function ThemeToggle({ label }: { label: string }) {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <ToolHint label={label}>
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
        aria-label={label}
      >
        <Sun size={18} className="hidden dark:block" aria-hidden="true" />
        <Moon size={18} className="block dark:hidden" aria-hidden="true" />
      </Button>
    </ToolHint>
  );
}
