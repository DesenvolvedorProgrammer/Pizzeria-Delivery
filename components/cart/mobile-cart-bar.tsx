// filepath: components/cart/mobile-cart-bar.tsx

"use client";

import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { useCartStore } from "@/store/use-cart-store";
import { formatCurrency } from "@/lib/formatters";

export function MobileCartBar() {
  const [open, setOpen] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());
  const total = useCartStore((state) => state.getTotal());

  if (totalItems === 0) return null;

  return (
    <>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-fornella-wine/96 p-3 text-white shadow-premium backdrop-blur lg:hidden">
        <Button className="h-12 w-full justify-between bg-white text-fornella-wine hover:bg-fornella-cream" onClick={() => setOpen(true)}>
          <span className="inline-flex items-center gap-2"><ShoppingBag className="size-5" /> {totalItems} item(ns)</span>
          <span>{formatCurrency(total)} — Ver carrinho</span>
        </Button>
      </div>
      <CartDrawer open={open} onOpenChange={setOpen} />
    </>
  );
}
