// filepath: lib/formatters.ts

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL"
  }).format(value);
}

export function formatPaymentMethod(value: string) {
  const map: Record<string, string> = {
    pix: "Pix",
    credit: "Cartão de crédito",
    debit: "Cartão de débito",
    cash: "Dinheiro"
  };

  return map[value] ?? value;
}

export function normalizePhone(value: string) {
  return value.replace(/\D/g, "");
}
