"use client";

import * as Tooltip from "@radix-ui/react-tooltip";
import type { ReactElement } from "react";

export const TooltipProvider = Tooltip.Provider;

export function ToolHint({ label, children }: { label: string; children: ReactElement }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content side="bottom" sideOffset={8} collisionPadding={10} className="tool-hint">
          {label}
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}
