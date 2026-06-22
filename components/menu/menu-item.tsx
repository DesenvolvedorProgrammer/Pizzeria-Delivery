// filepath: components/menu/menu-item.tsx

"use client";

import Image from "next/image";
import { Plus, Sparkles } from "lucide-react";
import { useState } from "react";
import type { MenuProduct } from "@/types/menu";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { PriceTag } from "@/components/shared/price-tag";
import { ProductBadge } from "@/components/shared/product-badge";
import { useCartStore } from "@/store/use-cart-store";
import { formatCurrency } from "@/lib/formatters";

interface MenuItemProps {
  product: MenuProduct;
  onCustomize: (product: MenuProduct) => void;
}

function getStartingPrice(product: MenuProduct) {
  return product.prices.medium ?? product.prices.unit ?? 0;
}

export function MenuItem({ product, onCustomize }: MenuItemProps) {
  const [loaded, setLoaded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  function handleClick() {
    if (product.kind === "pizza") {
      onCustomize(product);
      return;
    }

    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      imageAlt: product.imageAlt,
      unitPrice: product.prices.unit ?? 0,
      kind: product.kind
    });
  }

  return (
    <Card className="group overflow-hidden bg-white/86 p-3 transition duration-300 hover:-translate-y-1 hover:shadow-premium">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-fornella-cream">
        {!loaded ? <Skeleton className="absolute inset-0 rounded-none" /> : null}
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
          onLoad={() => setLoaded(true)}
        />
        {product.popular ? (
          <div className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-fornella-wine/90 px-3 py-1 text-xs font-bold text-white shadow-lg">
            <Sparkles className="size-3" /> Mais pedido
          </div>
        ) : null}
      </div>

      <div className="p-3">
        <div className="mb-3 flex flex-wrap gap-2">
          {product.badges?.slice(0, 2).map((badge) => <ProductBadge key={badge.label} badge={badge} />)}
        </div>
        <h3 className="font-serif text-2xl font-semibold leading-tight text-fornella-ink">{product.name}</h3>
        <p className="mt-2 min-h-[72px] text-sm leading-6 text-fornella-muted">{product.description}</p>
        <div className="mt-5 flex items-center justify-between gap-3">
          <PriceTag value={getStartingPrice(product)} prefix={product.kind === "pizza" ? "A partir de" : "Por"} />
          <Button size="sm" onClick={handleClick}>
            <Plus className="size-4" />
            {product.kind === "pizza" ? "Personalizar" : formatCurrency(product.prices.unit ?? 0)}
          </Button>
        </div>
      </div>
    </Card>
  );
}
