"use client";

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export default function FadeIn({
  children,
  as: Element = "div",
  className,
  delay = 0,
}: {
  children: ReactNode;
  as?: "div" | "li";
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (
      !element ||
      !("IntersectionObserver" in window) ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = element.getBoundingClientRect();
    if (bounds.bottom <= 0) return;
    if (bounds.top < window.innerHeight) {
      element.dataset.reveal = "visible";
      return;
    }

    element.dataset.reveal = "waiting";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.dataset.reveal = "visible";
      observer.disconnect();
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.reveal;
    };
  }, []);

  return (
    <Element
      ref={(node: HTMLElement | null) => { ref.current = node; }}
      className={cn("reveal", className)}
      style={{ "--reveal-delay": delay + "ms" } as CSSProperties}
    >
      {children}
    </Element>
  );
}
