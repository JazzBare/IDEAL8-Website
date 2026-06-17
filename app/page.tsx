import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { AboutSection } from "@/components/sections/AboutSection";
import { BusinessUnitsSection } from "@/components/sections/BusinessUnitsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { CtaSection } from "@/components/sections/CtaSection";
import { EngineeringSection } from "@/components/sections/EngineeringSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { PartnersSection } from "@/components/sections/PartnersSection";
import { ProductionSection } from "@/components/sections/ProductionSection";
import { StudioSection } from "@/components/sections/StudioSection";

export default function HomePage() {
  return (
    <>
      <Header />
      <HeroSection />
      <BusinessUnitsSection />
      <AboutSection />
      <EngineeringSection />
      <StudioSection />
      <ProductionSection />
      <PartnersSection />
      <CtaSection />
      <ContactSection />
      <Footer />
    </>
  );
}
