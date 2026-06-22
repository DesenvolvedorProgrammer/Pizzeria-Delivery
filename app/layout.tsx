// filepath: app/layout.tsx

import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { SITE_URL, restaurantInfo } from "@/lib/constants";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });

export const metadata: Metadata = {
  title: "Fornella Pizzeria Delivery | Pizza artesanal premium",
  description: "Pizzaria artesanal premium com cardápio interativo, customização de pizzas, carrinho inteligente e finalização rápida pelo WhatsApp.",
  metadataBase: new URL(SITE_URL),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Fornella Pizzeria Delivery",
    description: "Pizza artesanal, forno quente e pedido pelo WhatsApp.",
    url: SITE_URL,
    siteName: "Fornella Pizzeria Delivery",
    locale: "pt_BR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Fornella Pizzeria Delivery",
    description: "Sistema premium de pedidos online para pizzaria artesanal."
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: restaurantInfo.name,
  servesCuisine: ["Pizza", "Italian"],
  url: SITE_URL,
  telephone: restaurantInfo.phone,
  email: restaurantInfo.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua das Oliveiras, 248",
    addressLocality: "São Paulo",
    addressRegion: "SP",
    addressCountry: "BR"
  },
  openingHours: "Tu-Su 18:00-23:30",
  priceRange: "$$",
  acceptsReservations: false,
  hasMenu: `${SITE_URL}/#cardapio`
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${playfair.variable}`}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        {children}
      </body>
    </html>
  );
}
