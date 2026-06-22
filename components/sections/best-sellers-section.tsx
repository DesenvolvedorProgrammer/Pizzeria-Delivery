// filepath: components/sections/best-sellers-section.tsx

"use client";

import { products } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { MenuGrid } from "@/components/menu/menu-grid";

export function BestSellersSection() {
  const bestSellers = products.filter((product) => product.popular).slice(0, 6);

  return (
    <section className="section-padding bg-gradient-to-b from-white to-fornella-cream">
      <div className="container-page">
        <SectionHeading
          eyebrow="Mais pedidos"
          title="Os sabores que quase nunca ficam parados no forno."
          description="Seleção rápida para quem quer escolher sem pensar muito e ainda assim pedir muito bem."
        />
        <div className="mt-12">
          <MenuGrid products={bestSellers} />
        </div>
      </div>
    </section>
  );
}
