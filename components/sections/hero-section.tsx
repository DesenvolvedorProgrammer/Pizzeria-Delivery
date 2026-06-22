// filepath: components/sections/hero-section.tsx

"use client";

import Image from "next/image";
import { Clock, Flame, MessageCircle, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { trustItems } from "@/lib/data";

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-fornella-paper bg-paper-texture bg-[length:18px_18px]">
      <div className="absolute inset-0 bg-warm-glow" />
      <div className="container-page relative grid min-h-[calc(100vh-120px)] items-center gap-10 py-16 lg:grid-cols-[1.03fr_0.97fr] lg:py-20">
        <div>
          <Badge variant="gold">Pizzaria artesanal • Delivery premium</Badge>
          <h1 className="mt-6 max-w-3xl font-serif text-5xl font-bold leading-[0.96] tracking-tight text-fornella-ink sm:text-6xl lg:text-7xl">
            Pizza artesanal, forno quente e ingredientes escolhidos sem pressa.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-fornella-muted">
            Na Fornella, cada pizza é preparada com massa de longa fermentação, molho italiano, queijos selecionados e finalização cuidadosa para chegar à sua mesa com sabor de restaurante.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={() => document.getElementById("cardapio")?.scrollIntoView({ behavior: "smooth" })}>
              <Flame className="size-5" /> Ver cardápio
            </Button>
            <Button size="lg" variant="secondary" onClick={() => document.getElementById("cardapio")?.scrollIntoView({ behavior: "smooth" })}>
              Montar meu pedido
            </Button>
          </div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {trustItems.slice(0, 4).map((item) => (
              <div key={item} className="rounded-2xl border border-fornella-border bg-white/72 px-4 py-3 text-sm font-semibold text-fornella-ink shadow-sm">
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-4 -top-6 z-10 rounded-[1.4rem] border border-white/70 bg-white/88 p-4 shadow-premium backdrop-blur sm:left-4">
            <div className="flex text-fornella-gold">
              {[1, 2, 3, 4, 5].map((star) => <Star key={star} className="size-4 fill-current" />)}
            </div>
            <p className="mt-2 max-w-[220px] text-sm font-bold leading-6 text-fornella-ink">“Massa leve, entrega rápida e sabor de pizzaria italiana.”</p>
          </div>
          <div className="absolute -bottom-5 right-0 z-10 rounded-[1.4rem] border border-white/70 bg-fornella-wine p-4 text-white shadow-premium sm:right-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full bg-white/12"><Clock className="size-5" /></span>
              <div>
                <p className="font-bold">35–50 min</p>
                <p className="text-xs text-white/70">Entrega média</p>
              </div>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/80 bg-fornella-cream p-3 shadow-premium">
            <Image
              src="https://images.unsplash.com/photo-1590947132387-155cc02f3212?q=80&w=1400&auto=format&fit=crop"
              alt="Pizza artesanal saindo do forno com queijo derretido"
              width={1200}
              height={1300}
              priority
              className="aspect-[4/5] w-full rounded-[2rem] object-cover"
            />
          </div>
          <div className="mt-6 flex items-center justify-center gap-3 text-sm font-semibold text-fornella-muted">
            <MessageCircle className="size-4 text-fornella-basil" /> Pedido enviado organizado pelo WhatsApp
          </div>
        </div>
      </div>
    </section>
  );
}
