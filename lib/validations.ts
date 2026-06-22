// filepath: lib/validations.ts

import { z } from "zod";

export const checkoutSchema = z
  .object({
    name: z.string().min(3, "Informe seu nome completo."),
    phone: z.string().min(10, "Informe um telefone válido."),
    deliveryMode: z.enum(["delivery", "pickup"], {
      message: "Escolha entrega ou retirada."
    }),
    street: z.string().optional().default(""),
    number: z.string().optional().default(""),
    neighborhood: z.string().optional().default(""),
    complement: z.string().optional().default(""),
    reference: z.string().optional().default(""),
    paymentMethod: z.enum(["pix", "credit", "debit", "cash"], {
      message: "Escolha uma forma de pagamento."
    }),
    needsChange: z.boolean().optional().default(false),
    changeFor: z.string().optional().default(""),
    orderNotes: z.string().optional().default("")
  })
  .superRefine((data, ctx) => {
    if (data.deliveryMode === "delivery") {
      if (!data.street || data.street.trim().length < 5) {
        ctx.addIssue({ path: ["street"], code: "custom", message: "Informe a rua ou avenida para entrega." });
      }

      if (!data.number || data.number.trim().length < 1) {
        ctx.addIssue({ path: ["number"], code: "custom", message: "Informe o número do endereço." });
      }

      if (!data.neighborhood || data.neighborhood.trim().length < 2) {
        ctx.addIssue({ path: ["neighborhood"], code: "custom", message: "Informe o bairro." });
      }
    }

    if (data.paymentMethod === "cash" && data.needsChange && (!data.changeFor || data.changeFor.trim().length < 2)) {
      ctx.addIssue({ path: ["changeFor"], code: "custom", message: "Informe para quanto precisa de troco." });
    }
  });

export type CheckoutSchema = z.infer<typeof checkoutSchema>;
