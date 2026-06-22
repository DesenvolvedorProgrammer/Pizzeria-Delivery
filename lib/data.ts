// filepath: lib/data.ts

import type { AddonOption, CrustOption, MenuCategory, MenuProduct, SizeOption } from "@/types/menu";

export const categories: MenuCategory[] = [
  { id: "todos", label: "Todos", description: "Cardápio completo da Fornella" },
  { id: "mais-pedidos", label: "Mais pedidos", description: "Os sabores que saem mais do nosso forno" },
  { id: "pizzas-salgadas", label: "Pizzas salgadas", description: "Receitas autorais, clássicas e especiais" },
  { id: "pizzas-doces", label: "Pizzas doces", description: "Finalização perfeita para o pedido" },
  { id: "bebidas", label: "Bebidas", description: "Geladas para acompanhar" },
  { id: "sobremesas", label: "Sobremesas", description: "Doces artesanais da casa" },
  { id: "combos", label: "Combos", description: "Combinações para aumentar o sabor da noite" }
];

export const sizeOptions: SizeOption[] = [
  { id: "medium", label: "Média", slices: 6, price: 0 },
  { id: "large", label: "Grande", slices: 8, price: 12 }
];

export const crustOptions: CrustOption[] = [
  { id: "none", label: "Sem borda", price: 0 },
  { id: "catupiry", label: "Borda de Catupiry", price: 8 },
  { id: "cheddar", label: "Borda de Cheddar", price: 10 }
];

export const addonOptions: AddonOption[] = [
  { id: "bacon", label: "Bacon crocante", price: 5 },
  { id: "extra-cheese", label: "Queijo extra", price: 6 }
];

export const products: MenuProduct[] = [
  {
    id: "margherita-dop",
    name: "Margherita D.O.P",
    description: "Molho de tomate italiano, mozzarella de búfala fresca, manjericão gigante e azeite extravirgem.",
    category: "pizzas-salgadas",
    kind: "pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Pizza margherita artesanal com manjericão fresco",
    prices: { medium: 58, large: 70 },
    badges: [{ label: "Clássica", tone: "basil" }, { label: "Fermentação natural", tone: "gold" }],
    popular: true,
    featured: true
  },
  {
    id: "calabresa-artesanal",
    name: "Calabresa Artesanal",
    description: "Calabresa curada, cebola roxa laminada, mozzarella cremosa, orégano fresco e toque de azeite.",
    category: "pizzas-salgadas",
    kind: "pizza",
    image: "https://images.unsplash.com/photo-1594007654729-407eedc4be65?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Pizza de calabresa artesanal com cebola roxa",
    prices: { medium: 56, large: 68 },
    badges: [{ label: "Mais pedido", tone: "terracotta" }],
    popular: true
  },
  {
    id: "fornella-speciale",
    name: "Fornella Speciale",
    description: "Mozzarella, pepperoni premium, parmesão, tomate confit, manjericão e finalização com azeite da casa.",
    category: "pizzas-salgadas",
    kind: "pizza",
    image: "https://images.unsplash.com/photo-1604917877934-07d8d248d396?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Pizza especial da casa com pepperoni e manjericão",
    prices: { medium: 64, large: 78 },
    badges: [{ label: "Especial da casa", tone: "gold" }, { label: "Autorais", tone: "neutral" }],
    popular: true,
    featured: true
  },
  {
    id: "quattro-formaggi",
    name: "Quattro Formaggi",
    description: "Mozzarella, gorgonzola, parmesão, catupiry cremoso e leve toque de noz-moscada.",
    category: "pizzas-salgadas",
    kind: "pizza",
    image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Pizza quatro queijos com massa artesanal",
    prices: { medium: 62, large: 76 },
    badges: [{ label: "Cremosa", tone: "gold" }]
  },
  {
    id: "portuguesa-premium",
    name: "Portuguesa Premium",
    description: "Presunto selecionado, ovos, cebola, ervilhas, mozzarella e azeitonas especiais.",
    category: "pizzas-salgadas",
    kind: "pizza",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Pizza portuguesa premium com azeitonas e ovos",
    prices: { medium: 59, large: 72 },
    badges: [{ label: "Tradicional", tone: "neutral" }]
  },
  {
    id: "dolce-nutella",
    name: "Dolce Nutella",
    description: "Creme de Nutella, morangos frescos e finalização com açúcar de confeiteiro.",
    category: "pizzas-doces",
    kind: "pizza",
    image: "https://images.unsplash.com/photo-1528137871618-79d2761e3fd5?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Pizza doce com chocolate e morangos",
    prices: { medium: 48, large: 59 },
    badges: [{ label: "Doce da casa", tone: "gold" }],
    popular: true
  },
  {
    id: "banana-caramellata",
    name: "Banana Caramellata",
    description: "Banana, canela, doce de leite artesanal e toque de farofa crocante.",
    category: "pizzas-doces",
    kind: "pizza",
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Pizza doce de banana caramelizada",
    prices: { medium: 44, large: 55 },
    badges: [{ label: "Aconchegante", tone: "neutral" }]
  },
  {
    id: "combo-classico-fornella",
    name: "Combo Clássico Fornella",
    description: "1 pizza grande especial, 1 refrigerante lata e 1 sobremesa artesanal para fechar a noite.",
    category: "combos",
    kind: "combo",
    image: "https://images.unsplash.com/photo-1555072956-7758afb20e8f?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Combo com pizza artesanal e bebida",
    prices: { unit: 96.9 },
    badges: [{ label: "Economize", tone: "terracotta" }, { label: "Para dois", tone: "gold" }],
    featured: true
  },
  {
    id: "noite-italiana",
    name: "Noite Italiana",
    description: "2 pizzas grandes, 2 bebidas geladas e brownie quente para compartilhar sem pressa.",
    category: "combos",
    kind: "combo",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Mesa com pizzas artesanais para compartilhar",
    prices: { unit: 158.9 },
    badges: [{ label: "Família", tone: "basil" }, { label: "Mais completo", tone: "gold" }],
    featured: true,
    popular: true
  },
  {
    id: "combo-familia",
    name: "Combo Família",
    description: "2 pizzas grandes, 1 pizza doce média e 1 refrigerante grande para uma noite completa.",
    category: "combos",
    kind: "combo",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Pizzas em caixa de delivery premium",
    prices: { unit: 188.9 },
    badges: [{ label: "Ticket inteligente", tone: "terracotta" }]
  },
  {
    id: "coca-cola-lata",
    name: "Coca-Cola lata",
    description: "Lata 350 ml bem gelada para acompanhar sua pizza artesanal.",
    category: "bebidas",
    kind: "simple",
    image: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Refrigerante gelado em lata",
    prices: { unit: 7.9 },
    badges: [{ label: "Gelada", tone: "neutral" }]
  },
  {
    id: "guarana-lata",
    name: "Guaraná lata",
    description: "Guaraná 350 ml, gelado na temperatura ideal do delivery.",
    category: "bebidas",
    kind: "simple",
    image: "https://images.unsplash.com/photo-1581636625402-29b2a704ef13?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Lata de bebida gelada",
    prices: { unit: 7.5 }
  },
  {
    id: "agua-com-gas",
    name: "Água com gás",
    description: "Água mineral com gás, leve e refrescante.",
    category: "bebidas",
    kind: "simple",
    image: "https://images.unsplash.com/photo-1523362628745-0c100150b504?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Garrafa de água mineral",
    prices: { unit: 5.5 }
  },
  {
    id: "suco-laranja",
    name: "Suco natural de laranja",
    description: "Suco fresco, cítrico e preparado para equilibrar o sabor das pizzas.",
    category: "bebidas",
    kind: "simple",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Suco de laranja natural em copo",
    prices: { unit: 12.9 },
    badges: [{ label: "Natural", tone: "basil" }]
  },
  {
    id: "tiramisu-casa",
    name: "Tiramisu da casa",
    description: "Creme mascarpone, café intenso, cacau e camadas delicadas de biscoito champagne.",
    category: "sobremesas",
    kind: "simple",
    image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Tiramisu artesanal com cacau",
    prices: { unit: 22.9 },
    badges: [{ label: "Artesanal", tone: "gold" }],
    popular: true
  },
  {
    id: "brownie-quente",
    name: "Brownie quente",
    description: "Brownie intenso de chocolate, casquinha crocante e interior macio.",
    category: "sobremesas",
    kind: "simple",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Brownie quente artesanal de chocolate",
    prices: { unit: 18.9 },
    badges: [{ label: "Perfeito com pizza doce", tone: "terracotta" }]
  },
  {
    id: "cannoli-artesanal",
    name: "Cannoli artesanal",
    description: "Massa crocante, creme delicado e finalização com pistache triturado.",
    category: "sobremesas",
    kind: "simple",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1200&auto=format&fit=crop",
    imageAlt: "Cannoli artesanal com pistache",
    prices: { unit: 20.9 }
  }
];

export const trustItems = [
  "Massa de longa fermentação",
  "Ingredientes selecionados",
  "Pedido rápido pelo WhatsApp",
  "Entrega ou retirada",
  "Pizzas salgadas, doces e combos",
  "Cardápio premium mobile-first"
];

export const differentials = [
  {
    title: "Massa com tempo",
    description: "Fermentação lenta para textura leve, bordas aeradas e sabor mais profundo."
  },
  {
    title: "Ingredientes escolhidos",
    description: "Molho de tomate italiano, queijos selecionados, azeite extravirgem e ervas frescas."
  },
  {
    title: "Pedido sem fricção",
    description: "Escolha, personalize, veja o total em tempo real e envie tudo organizado pelo WhatsApp."
  },
  {
    title: "Experiência de restaurante",
    description: "Visual premium, combos inteligentes e checkout pensado para converter no mobile."
  }
];

export const faqs = [
  {
    question: "Posso personalizar minha pizza?",
    answer: "Sim. Nas pizzas você pode escolher tamanho, borda, adicionais e ainda escrever observações como ‘sem cebola’ ou ‘pouco orégano’."
  },
  {
    question: "A Fornella trabalha com retirada?",
    answer: "Sim. Você pode escolher retirada no checkout e a taxa de entrega será removida automaticamente."
  },
  {
    question: "Como o pedido chega no WhatsApp?",
    answer: "O sistema gera uma mensagem organizada com cliente, endereço, itens, customizações, taxas, total e forma de pagamento."
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer: "Pix, cartão de crédito, cartão de débito e dinheiro. Se escolher dinheiro, o formulário pergunta se precisa de troco."
  },
  {
    question: "A taxa de entrega é fixa?",
    answer: "Neste projeto fictício, a taxa de entrega é fixa em R$ 7,00. O valor fica centralizado em lib/constants.ts para edição fácil."
  }
];
