// filepath: components/ui/dialog.tsx

"use client";

import * as React from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}

export function Dialog({ open, onOpenChange, title, description, children, className }: DialogProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/45 p-3 backdrop-blur-sm sm:items-center" role="dialog" aria-modal="true" aria-labelledby={title ? "dialog-title" : undefined}>
      <button className="absolute inset-0 cursor-default" aria-label="Fechar" onClick={() => onOpenChange(false)} />
      <div className={cn("relative max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] border border-fornella-border bg-fornella-paper shadow-premium", className)}>
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-fornella-border bg-fornella-paper/95 p-5 backdrop-blur">
          <div>
            {title ? <h2 id="dialog-title" className="font-serif text-2xl font-semibold text-fornella-ink">{title}</h2> : null}
            {description ? <p className="mt-1 text-sm text-fornella-muted">{description}</p> : null}
          </div>
          <Button type="button" variant="secondary" size="icon" aria-label="Fechar modal" onClick={() => onOpenChange(false)}>
            <X className="size-4" />
          </Button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
