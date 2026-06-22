// filepath: lib/constants.ts

export const SITE_URL = "https://fornella-pizzeria.example.com";
export const WHATSAPP_NUMBER = "5511999990000";
export const DELIVERY_FEE = 7;

export const restaurantInfo = {
  name: "Fornella Pizzeria Delivery",
  shortName: "Fornella",
  address: "Rua das Oliveiras, 248 — Vila Madalena, São Paulo — SP",
  phone: "(11) 3333-2020",
  whatsapp: "(11) 99999-0000",
  email: "pedidos@fornella.com.br",
  openingHours: "Terça a domingo: 18h às 23h30",
  averageDelivery: "35–50 min",
  pickupAvailable: true
};

export const storeStatus = {
  isOpen: true,
  label: "Aberto agora",
  description: "Forno aceso • Entrega em média: 35–50 min • Retirada disponível"
};

export const paymentMethods = [
  { value: "pix", label: "Pix" },
  { value: "credit", label: "Cartão de crédito" },
  { value: "debit", label: "Cartão de débito" },
  { value: "cash", label: "Dinheiro" }
] as const;
