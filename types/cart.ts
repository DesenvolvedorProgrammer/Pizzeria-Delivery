// filepath: types/cart.ts

import type { AddonOption, CrustOption, SizeOption } from "@/types/menu";

export type DeliveryMode = "delivery" | "pickup";

export interface CartItemInput {
  productId: string;
  name: string;
  image: string;
  imageAlt: string;
  unitPrice: number;
  quantity?: number;
  size?: SizeOption;
  crust?: CrustOption;
  addons?: AddonOption[];
  observations?: string;
  kind: "pizza" | "simple" | "combo";
}

export interface CartItem extends Required<Omit<CartItemInput, "quantity" | "size" | "crust" | "addons" | "observations">> {
  id: string;
  quantity: number;
  size?: SizeOption;
  crust?: CrustOption;
  addons: AddonOption[];
  observations?: string;
}

export interface CartTotals {
  subtotal: number;
  deliveryFee: number;
  total: number;
  totalItems: number;
}

export interface CartStore {
  items: CartItem[];
  deliveryMode: DeliveryMode;
  addItem: (item: CartItemInput) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  setDeliveryMode: (mode: DeliveryMode) => void;
  getSubtotal: () => number;
  getDeliveryFee: (mode?: DeliveryMode) => number;
  getTotal: (mode?: DeliveryMode) => number;
  getTotalItems: () => number;
}
