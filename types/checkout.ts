// filepath: types/checkout.ts

import type { DeliveryMode } from "@/types/cart";

export type PaymentMethod = "pix" | "credit" | "debit" | "cash";

export interface CheckoutFormValues {
  name: string;
  phone: string;
  deliveryMode: DeliveryMode;
  street: string;
  number: string;
  neighborhood: string;
  complement?: string;
  reference?: string;
  paymentMethod: PaymentMethod;
  needsChange?: boolean;
  changeFor?: string;
  orderNotes?: string;
}
