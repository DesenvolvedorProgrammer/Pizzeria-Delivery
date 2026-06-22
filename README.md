# Fornella Pizzeria Delivery

Sistema premium de pedidos online para pizzaria artesanal, criado com Next.js 15, TypeScript, Tailwind CSS, Zustand, React Hook Form, Zod, Framer Motion, Lucide React e componentes no estilo Shadcn UI.

## Como rodar

```bash
npm install
npm run dev
```

Abra no navegador:

```txt
http://localhost:3000
```

## Onde editar dados da pizzaria

- Cardápio, combos, FAQ e diferenciais: `lib/data.ts`
- WhatsApp, taxa de entrega e status da loja: `lib/constants.ts`
- Mensagem enviada ao WhatsApp: `lib/whatsapp.ts`

## Funcionalidades incluídas

- Cardápio com filtro por categoria.
- Drawer de customização para pizzas.
- Tamanho, borda, adicionais e observações.
- Carrinho com Zustand e persistência no localStorage.
- Cálculo em tempo real de subtotal, entrega e total.
- Barra mobile fixa do carrinho.
- Checkout com React Hook Form e Zod.
- Endereço condicional para entrega.
- Troco condicional para dinheiro.
- Mensagem pronta para WhatsApp API.
- Design mobile-first premium gastronômico.
- SEO com metadata e JSON-LD de restaurante/local business.

## Trocar número do WhatsApp

Abra `lib/constants.ts` e altere:

```ts
export const WHATSAPP_NUMBER = "5511999990000";
```

Use código do país + DDD + número, sem espaços e sem símbolos.
