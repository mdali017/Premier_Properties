import { HeroSection } from "@/components/home/hero-section"
import { PropertySearch } from "@/components/home/property-search"
import { FeaturedProperties } from "@/components/home/featured-properties"
import { AboutSection } from "@/components/home/about-section"
import { TestimonialsSection } from "@/components/home/testimonials-section"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <PropertySearch />
      <FeaturedProperties />
      <AboutSection />
      <TestimonialsSection />
      <CTASection />
    </main>
  )
}
