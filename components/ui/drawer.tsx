// filepath: components/ui/drawer.tsx

"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  side?: "left" | "right" | "bottom";
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function Drawer({ open, onOpenChange, side = "right", title, description, children, className }: DrawerProps) {
  if (!open) return null;

  const sideClasses = {
    right: "right-0 top-0 h-full max-w-xl rounded-l-[2rem]",
    left: "left-0 top-0 h-full max-w-xl rounded-r-[2rem]",
    bottom: "bottom-0 left-0 max-h-[92vh] w-full rounded-t-[2rem]"
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby={title ? "drawer-title" : undefined}>
      <button className="absolute inset-0 cursor-default" aria-label="Fechar" onClick={() => onOpenChange(false)} />
      <aside className={cn("absolute w-full overflow-hidden border border-fornella-border bg-fornella-paper shadow-premium", sideClasses[side], className)}>
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-fornella-border bg-fornella-paper/95 p-5 backdrop-blur">
          <div>
            {title ? <h2 id="drawer-title" className="font-serif text-2xl font-semibold text-fornella-ink">{title}</h2> : null}
            {description ? <p className="mt-1 text-sm text-fornella-muted">{description}</p> : null}
          </div>
          <Button type="button" variant="secondary" size="icon" aria-label="Fechar drawer" onClick={() => onOpenChange(false)}>
            <X className="size-4" />
          </Button>
        </div>
        <div className="max-h-[calc(100vh-88px)] overflow-y-auto p-5">{children}</div>
      </aside>
    </div>
  );
}
