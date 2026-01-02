import { FloatingNav } from "@/components/floating-nav";
import { HeroSection } from "@/components/hero-section";
import { OilSectionWrapper } from "@/components/oil-section-wrapper";
import { AsesoriaSection } from "@/components/asesoria-section";
import { MandoPromoWrapper } from "@/components/mando-promo-wrapper";
import { BrandsSectionWrapper } from "@/components/brands-section-wrapper";
import { DuraeSection } from "@/components/durale-section";
import { SteeringBoxSection } from "@/components/steering-box-section";
import { QuotationBottomBar } from "@/components/quotation-bottom-bar";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <FloatingNav />
      <HeroSection />
      <OilSectionWrapper />
      <MandoPromoWrapper />
      <DuraeSection />
      <BrandsSectionWrapper />
      <AsesoriaSection />
      <SteeringBoxSection />
      <QuotationBottomBar />
    </div>
  );
}
