// filepath: components/shared/price-tag.tsx

import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface PriceTagProps {
  value: number;
  prefix?: string;
  className?: string;
}

export function PriceTag({ value, prefix = "A partir de", className }: PriceTagProps) {
  return (
    <div className={cn("inline-flex items-baseline gap-1 rounded-full bg-fornella-wine px-4 py-2 text-white", className)}>
      <span className="text-[11px] font-medium uppercase tracking-wide text-white/70">{prefix}</span>
      <strong className="text-sm font-bold">{formatCurrency(value)}</strong>
    </div>
  );
}
