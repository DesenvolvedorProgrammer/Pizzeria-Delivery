// filepath: lib/whatsapp.ts

import type { CartItem, DeliveryMode } from "@/types/cart";
import type { CheckoutFormValues } from "@/types/checkout";
import { restaurantInfo, WHATSAPP_NUMBER } from "@/lib/constants";
import { formatCurrency, formatPaymentMethod } from "@/lib/formatters";

interface BuildWhatsAppUrlInput {
  checkout: CheckoutFormValues;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

function formatDeliveryBlock(checkout: CheckoutFormValues) {
  if (checkout.deliveryMode === "pickup") {
    return [`🏬 *Tipo:* Retirada no balcão`, `📍 *Endereço da Fornella:* ${restaurantInfo.address}`].join("\n");
  }

  return [
    `🚚 *Tipo:* Entrega`,
    `📍 *Endereço:* ${checkout.street}, ${checkout.number}`,
    `🏘️ *Bairro:* ${checkout.neighborhood}`,
    checkout.complement ? `🏠 *Complemento:* ${checkout.complement}` : null,
    checkout.reference ? `📌 *Referência:* ${checkout.reference}` : null
  ]
    .filter(Boolean)
    .join("\n");
}

function formatItem(item: CartItem, index: number) {
  const modifiers = [
    item.size ? `• Tamanho: ${item.size.label} — ${item.size.slices} fatias` : null,
    item.crust ? `• Borda: ${item.crust.label}${item.crust.price > 0 ? ` (+${formatCurrency(item.crust.price)})` : ""}` : null,
    item.addons.length ? `• Adicionais: ${item.addons.map((addon) => addon.label).join(", ")}` : null,
    item.observations ? `• Obs: ${item.observations}` : null
  ]
    .filter(Boolean)
    .join("\n");

  return [
    `${index + 1}. ${item.quantity}x *${item.name}* — ${formatCurrency(item.unitPrice * item.quantity)}`,
    modifiers
  ]
    .filter(Boolean)
    .join("\n");
}

export function buildWhatsAppUrl({ checkout, items, subtotal, deliveryFee, total }: BuildWhatsAppUrlInput) {
  const message = [
    `🍕 *Novo pedido — Fornella Pizzeria*`,
    "",
    `👤 *Cliente:* ${checkout.name}`,
    `📞 *Telefone:* ${checkout.phone}`,
    "",
    formatDeliveryBlock(checkout),
    "",
    `🧾 *Itens do pedido:*`,
    "",
    items.map(formatItem).join("\n\n"),
    "",
    `💰 *Resumo:*`,
    `Subtotal: ${formatCurrency(subtotal)}`,
    `Entrega: ${checkout.deliveryMode === "pickup" ? "Retirada — sem taxa" : formatCurrency(deliveryFee)}`,
    `Total: ${formatCurrency(total)}`,
    "",
    `💳 *Pagamento:* ${formatPaymentMethod(checkout.paymentMethod)}`,
    checkout.paymentMethod === "cash" && checkout.needsChange ? `💵 *Troco para:* ${checkout.changeFor}` : null,
    checkout.orderNotes ? `📝 *Observações gerais:* ${checkout.orderNotes}` : null,
    "",
    `Obrigado! Aguardo a confirmação do pedido. 🍕🔥`
  ]
    .filter(Boolean)
    .join("\n");

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
