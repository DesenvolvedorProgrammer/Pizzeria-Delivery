// filepath: components/shared/product-badge.tsx

import type { ProductBadge as ProductBadgeType } from "@/types/menu";
import { Badge } from "@/components/ui/badge";

interface ProductBadgeProps {
  badge: ProductBadgeType;
}

export function ProductBadge({ badge }: ProductBadgeProps) {
  const variant = badge.tone === "terracotta" ? "terracotta" : badge.tone === "gold" ? "gold" : badge.tone === "basil" ? "basil" : "default";
  return <Badge variant={variant}>{badge.label}</Badge>;
}
