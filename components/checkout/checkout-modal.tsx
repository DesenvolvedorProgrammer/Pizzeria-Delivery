// filepath: components/checkout/checkout-modal.tsx

"use client";

import { Dialog } from "@/components/ui/dialog";
import { CheckoutForm } from "@/components/checkout/checkout-form";

interface CheckoutModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CheckoutModal({ open, onOpenChange }: CheckoutModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange} title="Finalizar pedido" description="Revise seus dados para gerar a mensagem pronta no WhatsApp.">
      <CheckoutForm onSuccess={() => onOpenChange(false)} />
    </Dialog>
  );
}
