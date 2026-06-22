// filepath: components/shared/quantity-control.tsx

import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface QuantityControlProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
}

export function QuantityControl({ value, onChange, min = 1 }: QuantityControlProps) {
  return (
    <div className="inline-flex items-center rounded-full border border-fornella-border bg-white p-1 shadow-sm">
      <Button type="button" variant="ghost" size="icon" className="size-8" aria-label="Diminuir quantidade" onClick={() => onChange(Math.max(min, value - 1))}>
        <Minus className="size-4" />
      </Button>
      <span className="min-w-8 text-center text-sm font-bold text-fornella-ink">{value}</span>
      <Button type="button" variant="ghost" size="icon" className="size-8" aria-label="Aumentar quantidade" onClick={() => onChange(value + 1)}>
        <Plus className="size-4" />
      </Button>
    </div>
  );
}
