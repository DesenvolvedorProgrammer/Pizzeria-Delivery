// filepath: components/menu/menu-grid.tsx

"use client";

import { useState } from "react";
import type { MenuProduct } from "@/types/menu";
import { MenuItem } from "@/components/menu/menu-item";
import { ItemCustomizerDrawer } from "@/components/menu/item-customizer-drawer";

interface MenuGridProps {
  products: MenuProduct[];
}

export function MenuGrid({ products }: MenuGridProps) {
  const [selectedProduct, setSelectedProduct] = useState<MenuProduct | null>(null);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <MenuItem key={product.id} product={product} onCustomize={setSelectedProduct} />
        ))}
      </div>
      <ItemCustomizerDrawer product={selectedProduct} open={Boolean(selectedProduct)} onOpenChange={(open) => !open && setSelectedProduct(null)} />
    </>
  );
}
