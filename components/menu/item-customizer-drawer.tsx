// filepath: components/menu/item-customizer-drawer.tsx

"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { CheckCircle2, Flame } from "lucide-react";
import type { AddonOption, CrustOption, MenuProduct, SizeOption } from "@/types/menu";
import { addonOptions, crustOptions, sizeOptions } from "@/lib/data";
import { Drawer } from "@/components/ui/drawer";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";
import { QuantityControl } from "@/components/shared/quantity-control";
import { useCartStore } from "@/store/use-cart-store";
import { formatCurrency } from "@/lib/formatters";
import { cn } from "@/lib/utils";

interface ItemCustomizerDrawerProps {
  product?: MenuProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ItemCustomizerDrawer({ product, open, onOpenChange }: ItemCustomizerDrawerProps) {
  const addItem = useCartStore((state) => state.addItem);
  const [selectedSize, setSelectedSize] = useState<SizeOption>(sizeOptions[0]);
  const [selectedCrust, setSelectedCrust] = useState<CrustOption>(crustOptions[0]);
  const [selectedAddons, setSelectedAddons] = useState<AddonOption[]>([]);
  const [observations, setObservations] = useState("");
  const [quantity, setQuantity] = useState(1);

  const basePrice = product ? product.prices[selectedSize.id] ?? product.prices.medium ?? 0 : 0;

  const unitPrice = useMemo(() => {
    const addonsTotal = selectedAddons.reduce((acc, addon) => acc + addon.price, 0);
    return basePrice + selectedCrust.price + addonsTotal;
  }, [basePrice, selectedAddons, selectedCrust.price]);

  function toggleAddon(addon: AddonOption) {
    setSelectedAddons((current) =>
      current.some((item) => item.id === addon.id)
        ? current.filter((item) => item.id !== addon.id)
        : [...current, addon]
    );
  }

  function reset() {
    setSelectedSize(sizeOptions[0]);
    setSelectedCrust(crustOptions[0]);
    setSelectedAddons([]);
    setObservations("");
    setQuantity(1);
  }

  function handleAdd() {
    if (!product) return;

    addItem({
      productId: product.id,
      name: product.name,
      image: product.image,
      imageAlt: product.imageAlt,
      unitPrice,
      quantity,
      size: selectedSize,
      crust: selectedCrust,
      addons: selectedAddons,
      observations,
      kind: product.kind
    });

    reset();
    onOpenChange(false);
  }

  return (
    <Drawer open={open} onOpenChange={onOpenChange} side="bottom" title={product?.name ?? "Personalizar pizza"} description="Escolha tamanho, borda, adicionais e finalize seu item.">
      {product ? (
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="relative overflow-hidden rounded-[1.75rem] bg-fornella-cream">
            <Image src={product.image} alt={product.imageAlt} width={900} height={680} className="aspect-[4/3] w-full object-cover" />
            <div className="absolute bottom-4 left-4 rounded-2xl bg-fornella-wine/90 px-4 py-3 text-white shadow-premium backdrop-blur">
              <div className="flex items-center gap-2 text-sm font-bold"><Flame className="size-4" /> Preparada ao finalizar</div>
              <p className="mt-1 text-xs text-white/75">Massa artesanal, forno quente e montagem cuidadosa.</p>
            </div>
          </div>

          <div className="space-y-6">
            <section>
              <h3 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-fornella-muted">Tamanho</h3>
              <RadioGroup className="grid sm:grid-cols-2">
                {sizeOptions.map((size) => {
                  const price = product.prices[size.id] ?? 0;
                  const active = selectedSize.id === size.id;
                  return (
                    <label key={size.id} className={cn("cursor-pointer rounded-3xl border p-4 transition", active ? "border-fornella-terracotta bg-red-900/5" : "border-fornella-border bg-white hover:bg-fornella-cream")}> 
                      <div className="flex items-start gap-3">
                        <RadioGroupItem name="size" checked={active} onChange={() => setSelectedSize(size)} />
                        <div>
                          <span className="block font-bold text-fornella-ink">{size.label} — {size.slices} fatias</span>
                          <span className="text-sm text-fornella-muted">{formatCurrency(price)}</span>
                        </div>
                      </div>
                    </label>
                  );
                })}
              </RadioGroup>
            </section>

            <section>
              <h3 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-fornella-muted">Borda</h3>
              <RadioGroup>
                {crustOptions.map((crust) => {
                  const active = selectedCrust.id === crust.id;
                  return (
                    <label key={crust.id} className={cn("flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition", active ? "border-fornella-terracotta bg-red-900/5" : "border-fornella-border bg-white hover:bg-fornella-cream")}> 
                      <div className="flex items-center gap-3">
                        <RadioGroupItem name="crust" checked={active} onChange={() => setSelectedCrust(crust)} />
                        <span className="font-semibold text-fornella-ink">{crust.label}</span>
                      </div>
                      <span className="text-sm font-bold text-fornella-muted">{crust.price === 0 ? "R$ 0,00" : `+ ${formatCurrency(crust.price)}`}</span>
                    </label>
                  );
                })}
              </RadioGroup>
            </section>

            <section>
              <h3 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-fornella-muted">Adicionais</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                {addonOptions.map((addon) => {
                  const active = selectedAddons.some((item) => item.id === addon.id);
                  return (
                    <label key={addon.id} className={cn("flex cursor-pointer items-center justify-between rounded-2xl border p-4 transition", active ? "border-fornella-terracotta bg-red-900/5" : "border-fornella-border bg-white hover:bg-fornella-cream")}> 
                      <div className="flex items-center gap-3">
                        <Checkbox checked={active} onChange={() => toggleAddon(addon)} />
                        <span className="font-semibold text-fornella-ink">{addon.label}</span>
                      </div>
                      <span className="text-sm font-bold text-fornella-muted">+ {formatCurrency(addon.price)}</span>
                    </label>
                  );
                })}
              </div>
            </section>

            <section>
              <h3 className="mb-3 text-sm font-black uppercase tracking-[0.2em] text-fornella-muted">Observações</h3>
              <Textarea value={observations} onChange={(event) => setObservations(event.target.value)} placeholder="Ex: sem cebola, pouco orégano, cortar em 8 pedaços..." />
            </section>

            <Separator />

            <div className="flex flex-col gap-4 rounded-[1.75rem] border border-fornella-border bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2 text-sm font-bold text-fornella-basil"><CheckCircle2 className="size-4" /> Total do item</div>
                <p className="mt-1 font-serif text-3xl font-bold text-fornella-wine">{formatCurrency(unitPrice * quantity)}</p>
              </div>
              <div className="flex items-center gap-3">
                <QuantityControl value={quantity} onChange={setQuantity} />
                <Button size="lg" onClick={handleAdd}>Adicionar • {formatCurrency(unitPrice * quantity)}</Button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </Drawer>
  );
}
