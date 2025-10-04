import { Button } from "@/components/ui/button"
import { Award, Users, Building, TrendingUp } from "lucide-react"
import Link from "next/link"

export function AboutSection() {
  const stats = [
    { icon: Building, label: "Properties Sold", value: "2,500+" },
    { icon: Users, label: "Happy Clients", value: "5,000+" },
    { icon: Award, label: "Awards Won", value: "25+" },
    { icon: TrendingUp, label: "Years Experience", value: "15+" },
  ]

  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 text-balance"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Your Trusted Real Estate Partner
            </h2>
            <p className="text-lg text-muted-foreground mb-6 text-pretty leading-relaxed">
              At Premier Properties, we're committed to helping you find the perfect property that matches your dreams
              and lifestyle. With over 15 years of experience in the real estate market, our team of expert agents
              provides personalized service and in-depth market knowledge.
            </p>
            <p className="text-lg text-muted-foreground mb-8 text-pretty leading-relaxed">
              Whether you're buying your first home, investing in commercial property, or looking for a luxury estate,
              we're here to guide you every step of the way.
            </p>
            <Button size="lg" asChild>
              <Link href="/about">Learn More About Us</Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="bg-card p-6 rounded-lg border border-border text-center">
                  <Icon className="h-8 w-8 mx-auto mb-3 text-primary" />
                  <div className="text-3xl font-bold mb-2">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
