import { Header } from "@/components/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { WhyClientsSection } from "@/components/sections/WhyClientsSection";
import { ServicesSection } from "@/components/sections/ServicesSection";

export default function Home() {
  return (
    <main className="pb-16 pt-0">
      <Header />
      <HeroSection />
      <WhyClientsSection />
      <ServicesSection />
    </main>
  );
}
