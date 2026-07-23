import { BusinessProblemsSection } from "@/components/home/business-problems-section";
import { ContactSection } from "@/components/home/contact-section";
import { HeroSection } from "@/components/home/hero-section";
import { LaptopShowcase } from "@/components/home/laptop-showcase/laptop-showcase";
import { ServicesOverviewSection } from "@/components/home/services-overview-section";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <BusinessProblemsSection />
      <LaptopShowcase />
      <ServicesOverviewSection />
      <ContactSection />
    </main>
  );
}