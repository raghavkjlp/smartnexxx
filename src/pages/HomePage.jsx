import HeroSection          from "../components/sections/HeroSection";
import StatsBar             from "../components/sections/StatsBar";
import AboutSection         from "../components/sections/AboutSection";
import ServicesSection      from "../components/sections/ServicesSection";
import WhatWeDoSection      from "../components/sections/WhatWeDoSection";
import ProcessSection       from "../components/sections/ProcessSection";
import EdTechSection        from "../components/sections/EdTechSection";
import TestimonialsSection  from "../components/sections/TestimonialsSection";
import CTASection           from "../components/sections/CTASection";
import ContactSection       from "../components/sections/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StatsBar />
      <AboutSection />
      <ServicesSection />
      <WhatWeDoSection />
      <ProcessSection />
      <EdTechSection />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
