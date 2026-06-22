// filepath: components/cart/empty-cart.tsx

import { Pizza } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollToSection } from "@/lib/utils";

interface EmptyCartProps {
  onClose?: () => void;
}

export function EmptyCart({ onClose }: EmptyCartProps) {
  return (
    <div className="grid min-h-[360px] place-items-center rounded-[1.75rem] border border-dashed border-fornella-border bg-white/70 p-8 text-center">
      <div>
        <div className="mx-auto grid size-16 place-items-center rounded-full bg-fornella-cream text-fornella-terracotta">
          <Pizza className="size-8" />
        </div>
        <h3 className="mt-5 font-serif text-3xl font-semibold text-fornella-ink">Seu carrinho ainda está vazio.</h3>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-7 text-fornella-muted">Escolha uma pizza artesanal para começar seu pedido com o sabor da Fornella.</p>
        <Button className="mt-6" onClick={() => { onClose?.(); scrollToSection("cardapio"); }}>Ver cardápio</Button>
      </div>
    </div>
  );
}
