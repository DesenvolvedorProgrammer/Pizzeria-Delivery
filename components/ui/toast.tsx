// filepath: components/ui/toast.tsx

import * as React from "react";
import { cn } from "@/lib/utils";

interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
}

export function Toast({ title, description, className, ...props }: ToastProps) {
  return (
    <div className={cn("rounded-2xl border border-fornella-border bg-white p-4 shadow-premium", className)} {...props}>
      <strong className="block text-sm text-fornella-ink">{title}</strong>
      {description ? <p className="mt-1 text-xs text-fornella-muted">{description}</p> : null}
    </div>
  );
}
