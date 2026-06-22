// filepath: components/sections/menu-section.tsx

"use client";

import { useMemo, useState } from "react";
import type { MenuCategoryId } from "@/types/menu";
import { categories, products } from "@/lib/data";
import { SectionHeading } from "@/components/shared/section-heading";
import { CategoryFilter } from "@/components/menu/category-filter";
import { MenuGrid } from "@/components/menu/menu-grid";

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategoryId>("todos");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "todos") return products;
    if (activeCategory === "mais-pedidos") return products.filter((product) => product.popular);
    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="cardapio" className="section-padding bg-fornella-paper bg-paper-texture bg-[length:20px_20px]">
      <div className="container-page">
        <SectionHeading
          eyebrow="Cardápio interativo"
          title="Escolha, personalize e veja o total em tempo real."
          description="Pizzas salgadas, doces, bebidas, sobremesas e combos com uma experiência simples para comprar pelo celular."
        />
        <div className="sticky top-20 z-30 mt-10 bg-fornella-paper/80 py-3 backdrop-blur-xl">
          <CategoryFilter categories={categories} activeCategory={activeCategory} onChange={setActiveCategory} />
        </div>
        <div className="mt-8">
          <MenuGrid products={filteredProducts} />
        </div>
      </div>
    </section>
  );
}
