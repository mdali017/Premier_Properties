import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative h-[600px] md:h-[700px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img src="/luxury-modern-real-estate-property-exterior-with-b.jpg" alt="Luxury property" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-black/50" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 z-10 text-center text-white">
        <h1
          className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Find Your Dream Property
        </h1>
        <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto text-pretty text-white/90">
          Discover luxury homes, apartments, and commercial spaces in prime locations. Your perfect property awaits.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="gap-2 text-base" asChild>
            <Link href="/properties">
              Browse Properties
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2 text-base bg-white/10 backdrop-blur border-white/20 text-white hover:bg-white/20"
            asChild
          >
            <Link href="/contact">Contact an Agent</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
