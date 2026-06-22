// filepath: components/cart/cart-drawer.tsx

"use client";

import { ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { CartItem } from "@/components/cart/cart-item";
import { CartSummary } from "@/components/cart/cart-summary";
import { CartUpsell } from "@/components/cart/cart-upsell";
import { EmptyCart } from "@/components/cart/empty-cart";
import { CheckoutModal } from "@/components/checkout/checkout-modal";
import { useCartStore } from "@/store/use-cart-store";

interface CartDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CartDrawer({ open, onOpenChange }: CartDrawerProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const items = useCartStore((state) => state.items);
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <>
      <Drawer open={open} onOpenChange={onOpenChange} side="right" title="Seu carrinho" description={totalItems > 0 ? `${totalItems} item(ns) selecionado(s)` : "Escolha uma pizza para começar."}>
        {items.length === 0 ? (
          <EmptyCart onClose={() => onOpenChange(false)} />
        ) : (
          <div className="grid gap-4">
            <div className="grid gap-3">
              {items.map((item) => <CartItem key={item.id} item={item} />)}
            </div>
            <CartUpsell />
            <CartSummary />
            <Button size="lg" className="h-14 w-full" onClick={() => setCheckoutOpen(true)}>
              <ShoppingBag className="size-5" /> Finalizar pedido
            </Button>
          </div>
        )}
      </Drawer>
      <CheckoutModal open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  );
}
