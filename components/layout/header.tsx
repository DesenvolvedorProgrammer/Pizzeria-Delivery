// filepath: components/layout/header.tsx

"use client";

import { Menu, ShoppingBag } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet } from "@/components/ui/sheet";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { useCartStore } from "@/store/use-cart-store";
import { scrollToSection } from "@/lib/utils";

const nav = [
  { label: "Início", href: "hero" },
  { label: "Cardápio", href: "cardapio" },
  { label: "Combos", href: "combos" },
  { label: "Diferenciais", href: "diferenciais" },
  { label: "Dúvidas", href: "faq" }
];

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const totalItems = useCartStore((state) => state.getTotalItems());

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-fornella-border/70 bg-fornella-paper/86 backdrop-blur-xl">
        <div className="container-page flex h-20 items-center justify-between gap-4">
          <button className="text-left focus-ring" onClick={() => scrollToSection("hero")} aria-label="Ir para o início">
            <span className="block font-serif text-3xl font-bold leading-none text-fornella-wine">Fornella</span>
            <span className="text-xs font-semibold uppercase tracking-[0.24em] text-fornella-gold">Pizzeria Delivery</span>
          </button>

          <nav className="hidden items-center gap-1 rounded-full border border-fornella-border bg-white/70 p-1 lg:flex">
            {nav.map((item) => (
              <button key={item.href} onClick={() => scrollToSection(item.href)} className="rounded-full px-4 py-2 text-sm font-semibold text-fornella-muted transition hover:bg-fornella-cream hover:text-fornella-ink">
                {item.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Button variant="secondary" className="hidden sm:inline-flex" onClick={() => scrollToSection("cardapio")}>Ver cardápio</Button>
            <Button className="relative" onClick={() => setCartOpen(true)} aria-label="Abrir carrinho">
              <ShoppingBag className="size-4" />
              Carrinho
              {totalItems > 0 ? <span className="absolute -right-2 -top-2 grid size-6 place-items-center rounded-full bg-fornella-gold text-xs text-white">{totalItems}</span> : null}
            </Button>
            <Button variant="secondary" size="icon" className="lg:hidden" onClick={() => setMenuOpen(true)} aria-label="Abrir menu">
              <Menu className="size-5" />
            </Button>
          </div>
        </div>
      </header>

      <Sheet open={menuOpen} onOpenChange={setMenuOpen} side="right" title="Menu Fornella" description="Escolha uma seção para navegar.">
        <div className="grid gap-3">
          {nav.map((item) => (
            <Button key={item.href} variant="secondary" className="justify-start" onClick={() => { setMenuOpen(false); scrollToSection(item.href); }}>
              {item.label}
            </Button>
          ))}
          <Button onClick={() => { setMenuOpen(false); scrollToSection("cardapio"); }}>Montar meu pedido</Button>
        </div>
      </Sheet>

      <CartDrawer open={cartOpen} onOpenChange={setCartOpen} />
    </>
  );
}
