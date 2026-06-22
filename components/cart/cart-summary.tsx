// filepath: components/cart/cart-summary.tsx

"use client";

import type { DeliveryMode } from "@/types/cart";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/store/use-cart-store";
import { formatCurrency } from "@/lib/formatters";

interface CartSummaryProps {
  mode?: DeliveryMode;
}

export function CartSummary({ mode }: CartSummaryProps) {
  const subtotal = useCartStore((state) => state.getSubtotal());
  const deliveryFee = useCartStore((state) => state.getDeliveryFee(mode));
  const total = useCartStore((state) => state.getTotal(mode));

  return (
    <div className="rounded-[1.5rem] border border-fornella-border bg-fornella-cream/80 p-4">
      <div className="space-y-3 text-sm">
        <div className="flex justify-between text-fornella-muted"><span>Subtotal</span><strong className="text-fornella-ink">{formatCurrency(subtotal)}</strong></div>
        <div className="flex justify-between text-fornella-muted"><span>Entrega</span><strong className="text-fornella-ink">{deliveryFee === 0 ? "Retirada — grátis" : formatCurrency(deliveryFee)}</strong></div>
        <Separator />
        <div className="flex items-center justify-between text-lg"><span className="font-bold text-fornella-ink">Total</span><strong className="font-serif text-2xl text-fornella-wine">{formatCurrency(total)}</strong></div>
      </div>
    </div>
  );
}
