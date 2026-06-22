// filepath: store/use-cart-store.ts

"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { DELIVERY_FEE } from "@/lib/constants";
import type { CartItem, CartItemInput, CartStore, DeliveryMode } from "@/types/cart";

function money(value: number) {
  return Number(value.toFixed(2));
}

function createUniqueCartId(item: CartItemInput) {
  const addons = item.addons?.map((addon) => addon.id).sort().join("-") || "no-addons";
  const observation = item.observations?.trim().toLowerCase().replace(/\s+/g, "-") || "no-obs";

  return [
    item.productId,
    item.size?.id ?? "unit",
    item.crust?.id ?? "no-crust",
    addons,
    observation
  ].join("|");
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      deliveryMode: "delivery",

      addItem: (input) => {
        const id = createUniqueCartId(input);
        const quantity = input.quantity ?? 1;

        set((state) => {
          const existing = state.items.find((item) => item.id === id);

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + quantity } : item
              )
            };
          }

          const newItem: CartItem = {
            id,
            productId: input.productId,
            name: input.name,
            image: input.image,
            imageAlt: input.imageAlt,
            unitPrice: money(input.unitPrice),
            quantity,
            size: input.size,
            crust: input.crust,
            addons: input.addons ?? [],
            observations: input.observations?.trim() || undefined,
            kind: input.kind
          };

          return { items: [...state.items, newItem] };
        });
      },

      removeItem: (id) => set((state) => ({ items: state.items.filter((item) => item.id !== id) })),

      updateQuantity: (id, quantity) => {
        if (quantity <= 0) {
          get().removeItem(id);
          return;
        }

        set((state) => ({
          items: state.items.map((item) => (item.id === id ? { ...item, quantity } : item))
        }));
      },

      clearCart: () => set({ items: [] }),

      setDeliveryMode: (mode: DeliveryMode) => set({ deliveryMode: mode }),

      getSubtotal: () => money(get().items.reduce((acc, item) => acc + item.unitPrice * item.quantity, 0)),

      getDeliveryFee: (mode) => ((mode ?? get().deliveryMode) === "pickup" ? 0 : DELIVERY_FEE),

      getTotal: (mode) => money(get().getSubtotal() + get().getDeliveryFee(mode)),

      getTotalItems: () => get().items.reduce((acc, item) => acc + item.quantity, 0)
    }),
    {
      name: "fornella-cart-v1",
      partialize: (state) => ({ items: state.items, deliveryMode: state.deliveryMode })
    }
  )
);
