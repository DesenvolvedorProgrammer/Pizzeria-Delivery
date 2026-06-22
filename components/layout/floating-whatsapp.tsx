// filepath: components/layout/floating-whatsapp.tsx

import { MessageCircle } from "lucide-react";
import { WHATSAPP_NUMBER } from "@/lib/constants";

export function FloatingWhatsApp() {
  const message = encodeURIComponent("Olá, Fornella! Quero montar um pedido pelo delivery. 🍕");

  return (
    <a
      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a Fornella no WhatsApp"
      className="fixed bottom-24 right-4 z-30 hidden size-14 place-items-center rounded-full bg-fornella-basil text-white shadow-premium transition hover:-translate-y-1 hover:bg-green-800 lg:grid"
    >
      <MessageCircle className="size-6" />
    </a>
  );
}
