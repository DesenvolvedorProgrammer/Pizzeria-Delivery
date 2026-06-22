// filepath: types/menu.ts

export type MenuCategoryId =
  | "todos"
  | "pizzas-salgadas"
  | "pizzas-doces"
  | "bebidas"
  | "sobremesas"
  | "combos"
  | "mais-pedidos";

export type ProductKind = "pizza" | "simple" | "combo";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  description: string;
}

export interface ProductBadge {
  label: string;
  tone?: "terracotta" | "gold" | "basil" | "neutral";
}

export interface SizeOption {
  id: "medium" | "large";
  label: string;
  slices: number;
  price: number;
}

export interface CrustOption {
  id: "none" | "catupiry" | "cheddar";
  label: string;
  price: number;
}

export interface AddonOption {
  id: "bacon" | "extra-cheese";
  label: string;
  price: number;
}

export interface MenuProduct {
  id: string;
  name: string;
  description: string;
  category: Exclude<MenuCategoryId, "todos" | "mais-pedidos">;
  kind: ProductKind;
  image: string;
  imageAlt: string;
  prices: {
    medium?: number;
    large?: number;
    unit?: number;
  };
  badges?: ProductBadge[];
  popular?: boolean;
  featured?: boolean;
  preparationNote?: string;
}
