// filepath: components/ui/badge.tsx

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
  {
    variants: {
      variant: {
        default: "border-fornella-border bg-white/80 text-fornella-muted",
        terracotta: "border-red-900/15 bg-red-900/10 text-fornella-terracotta",
        gold: "border-amber-700/20 bg-amber-100/70 text-amber-800",
        basil: "border-green-900/15 bg-green-900/10 text-fornella-basil",
        dark: "border-white/10 bg-white/10 text-white"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant, className }))} {...props} />;
}

export { Badge, badgeVariants };
