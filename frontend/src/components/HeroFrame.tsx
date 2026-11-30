"use client";

import type { PointerEvent, ReactNode } from "react";

export function HeroFrame({ children }: { children: ReactNode }) {
  function moveFrame(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "mouse") return;

    const frame = event.currentTarget;
    const { left, top, width, height } = frame.getBoundingClientRect();
    frame.style.setProperty("--pointer-x", ((event.clientX - left) / width - 0.5) * 14 + "px");
    frame.style.setProperty("--pointer-y", ((event.clientY - top) / height - 0.5) * 14 + "px");
  }

  function resetFrame(event: PointerEvent<HTMLDivElement>) {
    event.currentTarget.style.removeProperty("--pointer-x");
    event.currentTarget.style.removeProperty("--pointer-y");
  }

  return (
    <div
      className="hero-frame"
      onPointerMove={moveFrame}
      onPointerLeave={resetFrame}
      aria-hidden="true"
    >
      <div className="hero-frame-screen">
        <div className="hero-image-layer">{children}</div>
      </div>
      <span className="hero-corners" />
    </div>
  );
}
