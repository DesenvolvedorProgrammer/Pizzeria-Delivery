// filepath: components/layout/footer.tsx

import { ArrowUp, Instagram, MapPin, Phone } from "lucide-react";
import { restaurantInfo } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-fornella-wine text-white">
      <div className="container-page grid gap-10 py-14 lg:grid-cols-[1.4fr_0.8fr_0.8fr_0.8fr]">
        <div>
          <h2 className="font-serif text-4xl font-bold">Fornella</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-white/72">
            Pizzaria artesanal premium com massa de longa fermentação, ingredientes selecionados e uma experiência de pedido rápida, clara e elegante.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Contato</h3>
          <div className="mt-4 space-y-3 text-sm text-white/72">
            <p className="flex gap-2"><Phone className="mt-0.5 size-4" /> {restaurantInfo.phone}</p>
            <p>{restaurantInfo.whatsapp}</p>
            <p>{restaurantInfo.email}</p>
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-white">Endereço</h3>
          <p className="mt-4 flex gap-2 text-sm leading-7 text-white/72"><MapPin className="mt-1 size-4 shrink-0" /> {restaurantInfo.address}</p>
          <p className="mt-3 text-sm text-white/72">{restaurantInfo.openingHours}</p>
        </div>
        <div>
          <h3 className="font-semibold text-white">Links</h3>
          <div className="mt-4 grid gap-3 text-sm text-white/72">
            <a href="#cardapio" className="hover:text-white">Cardápio</a>
            <a href="#combos" className="hover:text-white">Combos</a>
            <a href="#faq" className="hover:text-white">Dúvidas</a>
            <a href="#hero" className="inline-flex items-center gap-2 hover:text-white"><ArrowUp className="size-4" /> Voltar ao topo</a>
            <a href="#" className="inline-flex items-center gap-2 hover:text-white"><Instagram className="size-4" /> Instagram</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container-page flex flex-col justify-between gap-3 text-xs text-white/55 sm:flex-row">
          <p>© 2026 Fornella Pizzeria Delivery. Projeto demonstrativo com dados fictícios.</p>
          <p>Política de privacidade • Termos de uso</p>
        </div>
      </div>
    </footer>
  );
}
