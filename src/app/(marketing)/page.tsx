import { HeroSection } from "@/components/sections/HeroSection";
import { IndustryShowcaseSection } from "@/components/sections/IndustryShowcaseSection";
import { KeyServicesSection } from "@/components/sections/KeyServicesSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { KeyHighlightsSection } from "@/components/sections/KeyHighlightsSection";
import { FeaturedProjectsSection } from "@/components/sections/FeaturedProjectsSection";
import { ClientsSection } from "@/components/sections/ClientsSection";
import { FeaturedInSection } from "@/components/sections/FeaturedInSection";
import { ContactSection } from "@/components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <IndustryShowcaseSection />
      <KeyServicesSection />
      <AboutSection />
      <KeyHighlightsSection />
      <FeaturedProjectsSection />
      <ClientsSection />
      <FeaturedInSection />
      <ContactSection />
    </>
  );
}
