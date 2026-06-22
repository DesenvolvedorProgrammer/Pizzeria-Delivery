// filepath: components/cart/cart-upsell.tsx

"use client";

import { Plus } from "lucide-react";
import { products } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { useCartStore } from "@/store/use-cart-store";
import { formatCurrency } from "@/lib/formatters";

const suggestions = products.filter((product) => ["coca-cola-lata", "tiramisu-casa", "brownie-quente"].includes(product.id));

export function CartUpsell() {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <div className="rounded-[1.5rem] border border-fornella-border bg-white p-4">
      <h3 className="font-serif text-2xl font-semibold text-fornella-ink">Complete seu pedido</h3>
      <p className="mt-1 text-sm text-fornella-muted">Bebida gelada ou sobremesa artesanal combinam muito bem com a noite.</p>
      <div className="mt-4 grid gap-3">
        {suggestions.map((product) => (
          <div key={product.id} className="flex items-center justify-between gap-3 rounded-2xl bg-fornella-cream/70 p-3">
            <div>
              <p className="font-semibold text-fornella-ink">{product.name}</p>
              <p className="text-xs text-fornella-muted">{formatCurrency(product.prices.unit ?? 0)}</p>
            </div>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => addItem({ productId: product.id, name: product.name, image: product.image, imageAlt: product.imageAlt, unitPrice: product.prices.unit ?? 0, kind: product.kind })}
            >
              <Plus className="size-4" /> Adicionar
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
