// filepath: components/sections/trust-bar-section.tsx

import { Award, Bike, ChefHat, Leaf, MessageCircle, ShieldCheck } from "lucide-react";

const items = [
  { icon: ChefHat, label: "Massa artesanal" },
  { icon: Leaf, label: "Manjericão fresco" },
  { icon: Award, label: "Receitas autorais" },
  { icon: Bike, label: "Entrega cuidadosa" },
  { icon: MessageCircle, label: "Pedido por WhatsApp" },
  { icon: ShieldCheck, label: "Preço claro" }
];

export function TrustBarSection() {
  return (
    <section className="border-y border-fornella-border bg-white/70 py-6 backdrop-blur">
      <div className="container-page grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="flex items-center gap-3 rounded-2xl bg-fornella-cream/70 px-4 py-3 text-sm font-bold text-fornella-ink">
              <span className="grid size-9 place-items-center rounded-full bg-white text-fornella-terracotta shadow-sm"><Icon className="size-4" /></span>
              {item.label}
            </div>
          );
        })}
      </div>
    </section>
  );
}
