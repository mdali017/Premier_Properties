import { Button } from "@/components/ui/button"
import { Phone, Mail } from "lucide-react"
import Link from "next/link"

export function CTASection() {
  return (
    <section className="py-16 md:py-24 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 text-center">
        <h2
          className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Ready to Find Your Dream Property?
        </h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto text-pretty text-primary-foreground/90 leading-relaxed">
          Schedule a visit with one of our expert agents today and let us help you find the perfect property that
          matches your needs and budget.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" variant="secondary" className="gap-2" asChild>
            <Link href="/contact">
              <Phone className="h-5 w-5" />
              Schedule a Visit
            </Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="gap-2 border-primary-foreground/20 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
            asChild
          >
            <Link href="/contact">
              <Mail className="h-5 w-5" />
              Contact Us
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
