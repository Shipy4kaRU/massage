import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { PhilosophySection } from "@/components/sections/philosophy-section"
import { ServicesPreview } from "@/components/sections/services-preview"
import { ContactCta } from "@/components/sections/contact-cta"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <PhilosophySection />
      <ServicesPreview />
      <ContactCta />
    </>
  )
}
