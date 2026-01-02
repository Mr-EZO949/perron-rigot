import { Header } from "@/components/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyClientsSection } from "@/components/sections/WhyClientsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { ProfessionalsSection } from "@/components/sections/ProfessionalsSection";
import { FAQSection } from "@/components/sections/FAQSection";

export default function Home() {
  return (
    <main className="pt-0">
      <Header />
      <HeroSection />
      <WhyClientsSection />
      <ServicesSection />
      <LocationsSection />
      <ProfessionalsSection />
      <FAQSection />
    </main>
  );
}
