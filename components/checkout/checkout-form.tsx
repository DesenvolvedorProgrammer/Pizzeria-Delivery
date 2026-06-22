// filepath: components/checkout/checkout-form.tsx

"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { MessageCircle } from "lucide-react";
import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { CartSummary } from "@/components/cart/cart-summary";
import { paymentMethods } from "@/lib/constants";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { checkoutSchema, type CheckoutSchema } from "@/lib/validations";
import { useCartStore } from "@/store/use-cart-store";

interface CheckoutFormProps {
  onSuccess?: () => void;
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-xs font-semibold text-fornella-terracotta">{message}</p>;
}

export function CheckoutForm({ onSuccess }: CheckoutFormProps) {
  const items = useCartStore((state) => state.items);
  const getSubtotal = useCartStore((state) => state.getSubtotal);
  const getDeliveryFee = useCartStore((state) => state.getDeliveryFee);
  const getTotal = useCartStore((state) => state.getTotal);
  const setDeliveryMode = useCartStore((state) => state.setDeliveryMode);

  const form = useForm<CheckoutSchema>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      name: "",
      phone: "",
      deliveryMode: "delivery",
      street: "",
      number: "",
      neighborhood: "",
      complement: "",
      reference: "",
      paymentMethod: "pix",
      needsChange: false,
      changeFor: "",
      orderNotes: ""
    }
  });

  const deliveryMode = form.watch("deliveryMode");
  const paymentMethod = form.watch("paymentMethod");
  const needsChange = form.watch("needsChange");

  const totals = useMemo(() => ({
    subtotal: getSubtotal(),
    deliveryFee: getDeliveryFee(deliveryMode),
    total: getTotal(deliveryMode)
  }), [deliveryMode, getDeliveryFee, getSubtotal, getTotal, items]);

  function onSubmit(values: CheckoutSchema) {
    setDeliveryMode(values.deliveryMode);
    const url = buildWhatsAppUrl({ checkout: values, items, ...totals });
    window.open(url, "_blank", "noopener,noreferrer");
    onSuccess?.();
  }

  return (
    <form className="space-y-5" onSubmit={form.handleSubmit(onSubmit)}>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-fornella-ink">Nome</span>
          <Input placeholder="Seu nome completo" {...form.register("name")} />
          <FieldError message={form.formState.errors.name?.message} />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-fornella-ink">Telefone</span>
          <Input placeholder="(11) 99999-0000" {...form.register("phone")} />
          <FieldError message={form.formState.errors.phone?.message} />
        </label>
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-bold text-fornella-ink">Tipo de entrega</span>
        <Select {...form.register("deliveryMode")}>
          <option value="delivery">Entrega</option>
          <option value="pickup">Retirada</option>
        </Select>
        <FieldError message={form.formState.errors.deliveryMode?.message} />
      </label>

      {deliveryMode === "delivery" ? (
        <div className="rounded-[1.5rem] border border-fornella-border bg-white/70 p-4">
          <h3 className="mb-4 font-serif text-2xl font-semibold text-fornella-ink">Endereço de entrega</h3>
          <div className="grid gap-4 sm:grid-cols-[1fr_140px]">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-fornella-ink">Rua ou avenida</span>
              <Input placeholder="Rua das Acácias" {...form.register("street")} />
              <FieldError message={form.formState.errors.street?.message} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-fornella-ink">Número</span>
              <Input placeholder="120" {...form.register("number")} />
              <FieldError message={form.formState.errors.number?.message} />
            </label>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-fornella-ink">Bairro</span>
              <Input placeholder="Centro" {...form.register("neighborhood")} />
              <FieldError message={form.formState.errors.neighborhood?.message} />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-bold text-fornella-ink">Complemento</span>
              <Input placeholder="Apto, bloco, casa..." {...form.register("complement")} />
            </label>
          </div>
          <label className="mt-4 block">
            <span className="mb-2 block text-sm font-bold text-fornella-ink">Referência</span>
            <Input placeholder="Próximo à farmácia, portão azul..." {...form.register("reference")} />
          </label>
        </div>
      ) : (
        <div className="rounded-[1.5rem] border border-green-900/15 bg-green-900/5 p-4 text-sm leading-7 text-fornella-basil">
          Você escolheu retirada. A taxa de entrega será removida automaticamente do total.
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-bold text-fornella-ink">Forma de pagamento</span>
          <Select {...form.register("paymentMethod")}>
            {paymentMethods.map((method) => <option key={method.value} value={method.value}>{method.label}</option>)}
          </Select>
          <FieldError message={form.formState.errors.paymentMethod?.message} />
        </label>
        {paymentMethod === "cash" ? (
          <div className="rounded-2xl border border-fornella-border bg-white p-4">
            <label className="flex items-center gap-3 text-sm font-bold text-fornella-ink">
              <Checkbox {...form.register("needsChange")} />
              Precisa de troco?
            </label>
            {needsChange ? (
              <div className="mt-3">
                <Input placeholder="Troco para quanto? Ex: R$ 100" {...form.register("changeFor")} />
                <FieldError message={form.formState.errors.changeFor?.message} />
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      <label className="block">
        <span className="mb-2 block text-sm font-bold text-fornella-ink">Observações gerais</span>
        <Textarea placeholder="Ex: enviar máquina de cartão, entregar na portaria, tocar campainha..." {...form.register("orderNotes")} />
      </label>

      <CartSummary mode={deliveryMode} />

      <Button type="submit" size="lg" className="h-14 w-full" disabled={items.length === 0}>
        <MessageCircle className="size-5" /> Finalizar no WhatsApp
      </Button>
    </form>
  );
}
