// filepath: components/sections/why-fornella-section.tsx

import { Flame, Leaf, MessageCircle, Pizza } from "lucide-react";
import { SectionHeading } from "@/components/shared/section-heading";
import { differentials } from "@/lib/data";

const icons = [Pizza, Leaf, MessageCircle, Flame];

export function WhyFornellaSection() {
  return (
    <section id="diferenciais" className="section-padding bg-white">
      <div className="container-page grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
        <SectionHeading
          align="left"
          eyebrow="Por que Fornella"
          title="Um delivery feito para parecer experiência de restaurante."
          description="Do cardápio ao WhatsApp, cada detalhe foi pensado para reduzir dúvida, aumentar confiança e transformar fome em pedido confirmado."
        />
        <div className="grid gap-4 sm:grid-cols-2">
          {differentials.map((item, index) => {
            const Icon = icons[index] ?? Pizza;
            return (
              <article key={item.title} className="rounded-[2rem] border border-fornella-border bg-fornella-paper p-6 shadow-soft">
                <div className="grid size-12 place-items-center rounded-2xl bg-fornella-wine text-white"><Icon className="size-6" /></div>
                <h3 className="mt-5 font-serif text-2xl font-semibold text-fornella-ink">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-fornella-muted">{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
