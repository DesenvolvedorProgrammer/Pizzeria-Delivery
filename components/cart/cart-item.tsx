// filepath: components/cart/cart-item.tsx

"use client";

import Image from "next/image";
import { Trash2 } from "lucide-react";
import type { CartItem as CartItemType } from "@/types/cart";
import { Button } from "@/components/ui/button";
import { QuantityControl } from "@/components/shared/quantity-control";
import { useCartStore } from "@/store/use-cart-store";
import { formatCurrency } from "@/lib/formatters";

interface CartItemProps {
  item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
  const removeItem = useCartStore((state) => state.removeItem);
  const updateQuantity = useCartStore((state) => state.updateQuantity);

  return (
    <article className="rounded-[1.5rem] border border-fornella-border bg-white p-3 shadow-sm">
      <div className="flex gap-3">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-fornella-cream">
          <Image src={item.image} alt={item.imageAlt} fill sizes="80px" className="object-cover" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold leading-tight text-fornella-ink">{item.name}</h3>
              <p className="mt-1 text-sm font-semibold text-fornella-wine">{formatCurrency(item.unitPrice)}</p>
            </div>
            <Button variant="ghost" size="icon" className="size-8 text-fornella-muted hover:text-fornella-terracotta" onClick={() => removeItem(item.id)} aria-label="Remover item">
              <Trash2 className="size-4" />
            </Button>
          </div>

          <div className="mt-3 space-y-1 text-xs leading-5 text-fornella-muted">
            {item.size ? <p>• {item.size.label} — {item.size.slices} fatias</p> : null}
            {item.crust ? <p>• {item.crust.label}</p> : null}
            {item.addons.length ? <p>• Adicionais: {item.addons.map((addon) => addon.label).join(", ")}</p> : null}
            {item.observations ? <p>• Obs: {item.observations}</p> : null}
          </div>

          <div className="mt-4 flex items-center justify-between">
            <QuantityControl value={item.quantity} onChange={(quantity) => updateQuantity(item.id, quantity)} />
            <strong className="text-sm text-fornella-ink">{formatCurrency(item.unitPrice * item.quantity)}</strong>
          </div>
        </div>
      </div>
    </article>
  );
}
