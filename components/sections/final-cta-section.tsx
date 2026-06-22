// filepath: components/sections/final-cta-section.tsx

"use client";

import Image from "next/image";
import { Flame, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FinalCTASection() {
  return (
    <section className="bg-fornella-paper py-16">
      <div className="container-page">
        <div className="grid overflow-hidden rounded-[2.5rem] bg-fornella-wine text-white shadow-premium lg:grid-cols-[1.1fr_0.9fr]">
          <div className="p-8 sm:p-10 lg:p-14">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-bold">
              <Flame className="size-4" /> Forno quente, pedido fácil
            </div>
            <h2 className="mt-6 max-w-2xl font-serif text-4xl font-semibold leading-tight sm:text-5xl">
              Monte seu pedido agora e envie tudo pronto para a Fornella.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
              Escolha os sabores, personalize cada pizza, revise o carrinho e finalize pelo WhatsApp com uma mensagem organizada para confirmação rápida.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button variant="gold" size="lg" onClick={() => document.getElementById("cardapio")?.scrollIntoView({ behavior: "smooth" })}>
                Ver cardápio
              </Button>
              <Button variant="secondary" size="lg" onClick={() => document.getElementById("cardapio")?.scrollIntoView({ behavior: "smooth" })}>
                <MessageCircle className="size-5" /> Montar pedido
              </Button>
            </div>
          </div>
          <div className="relative min-h-[320px]">
            <Image src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=1200&auto=format&fit=crop" alt="Pizza artesanal sendo servida" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
