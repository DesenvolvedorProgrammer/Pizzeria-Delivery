// filepath: app/page.tsx

import { TopBar } from "@/components/layout/top-bar";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero-section";
import { TrustBarSection } from "@/components/sections/trust-bar-section";
import { FeaturedCombosSection } from "@/components/sections/featured-combos-section";
import { MenuSection } from "@/components/sections/menu-section";
import { BestSellersSection } from "@/components/sections/best-sellers-section";
import { WhyFornellaSection } from "@/components/sections/why-fornella-section";
import { FAQSection } from "@/components/sections/faq-section";
import { FinalCTASection } from "@/components/sections/final-cta-section";
import { MobileCartBar } from "@/components/cart/mobile-cart-bar";
import { FloatingWhatsApp } from "@/components/layout/floating-whatsapp";

export default function HomePage() {
  return (
    <>
      <TopBar />
      <Header />
      <main>
        <HeroSection />
        <TrustBarSection />
        <BestSellersSection />
        <FeaturedCombosSection />
        <MenuSection />
        <WhyFornellaSection />
        <FAQSection />
        <FinalCTASection />
      </main>
      <Footer />
      <FloatingWhatsApp />
      <MobileCartBar />
    </>
  );
}
