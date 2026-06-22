// filepath: components/sections/featured-combos-section.tsx

"use client";

import Image from "next/image";
import { Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/shared/section-heading";
import { products } from "@/lib/data";
import { formatCurrency } from "@/lib/formatters";
import { useCartStore } from "@/store/use-cart-store";

const combos = products.filter((product) => product.category === "combos" && product.featured);

export function FeaturedCombosSection() {
  const addItem = useCartStore((state) => state.addItem);

  return (
    <section id="combos" className="section-padding bg-fornella-wine text-white">
      <div className="container-page">
        <SectionHeading
          eyebrow="Combos para vender mais"
          title="Pedidos completos, pensados para deixar a noite mais fácil."
          description="Combinações com pizza, bebida e sobremesa para aumentar o sabor e o ticket médio sem complicar a escolha."
          className="text-white [&_h2]:text-white [&_p]:text-white/70"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {combos.map((combo) => (
            <article key={combo.id} className="grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/8 shadow-premium backdrop-blur md:grid-cols-[0.9fr_1.1fr]">
              <div className="relative min-h-[260px]">
                <Image src={combo.image} alt={combo.imageAlt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" />
              </div>
              <div className="p-6">
                <Badge variant="dark" className="mb-4"><Sparkles className="mr-1 size-3" /> Especial da casa</Badge>
                <h3 className="font-serif text-3xl font-semibold">{combo.name}</h3>
                <p className="mt-3 text-sm leading-7 text-white/72">{combo.description}</p>
                <div className="mt-6 flex items-center justify-between gap-4">
                  <strong className="font-serif text-3xl text-white">{formatCurrency(combo.prices.unit ?? 0)}</strong>
                  <Button variant="gold" onClick={() => addItem({ productId: combo.id, name: combo.name, image: combo.image, imageAlt: combo.imageAlt, unitPrice: combo.prices.unit ?? 0, kind: combo.kind })}>
                    <Plus className="size-4" /> Adicionar
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
