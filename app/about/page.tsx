import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Building, TrendingUp, Target, Heart, Shield } from "lucide-react"
import Link from "next/link"

export const metadata = {
  title: "About Us - Premier Properties",
  description: "Learn about Premier Properties, our mission, values, and commitment to excellence in real estate.",
}

export default function AboutPage() {
  const stats = [
    { icon: Building, label: "Properties Sold", value: "2,500+" },
    { icon: Users, label: "Happy Clients", value: "5,000+" },
    { icon: Award, label: "Awards Won", value: "25+" },
    { icon: TrendingUp, label: "Years Experience", value: "15+" },
  ]

  const values = [
    {
      icon: Target,
      title: "Excellence",
      description: "We strive for excellence in every transaction, ensuring the highest standards of service.",
    },
    {
      icon: Heart,
      title: "Client-Focused",
      description: "Your needs and dreams are at the center of everything we do.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "We operate with transparency, honesty, and ethical practices in all our dealings.",
    },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/modern-office-building.png"
            alt="Premier Properties Office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/40" />
        </div>

        <div className="container mx-auto px-4 z-10 text-center text-white">
          <h1
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            About Premier Properties
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-pretty text-white/90">
            Your trusted partner in finding the perfect property for over 15 years
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2
              className="text-3xl md:text-4xl font-bold mb-6 text-center text-balance"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Our Story
            </h2>
            <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
              <p>
                Founded in 2010, Premier Properties has grown from a small local agency to one of the most trusted names
                in real estate. Our journey began with a simple mission: to help people find not just houses, but homes
                where memories are made and dreams come true.
              </p>
              <p>
                Over the years, we've built a reputation for excellence, integrity, and personalized service. Our team
                of experienced agents brings deep market knowledge, negotiation expertise, and a genuine commitment to
                our clients' success. We understand that buying or selling a property is one of life's most significant
                decisions, and we're honored to guide you through every step of the process.
              </p>
              <p>
                Today, we serve clients across residential, commercial, and luxury property markets, maintaining the
                same personal touch and dedication that defined our early days. Our success is measured not just in
                transactions, but in the lasting relationships we build with our clients.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon
              return (
                <Card key={index} className="text-center border-border">
                  <CardContent className="p-6">
                    <Icon className="h-10 w-10 mx-auto mb-4 text-primary" />
                    <div className="text-4xl font-bold mb-2">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <h2
            className="text-3xl md:text-4xl font-bold mb-12 text-center text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <Card key={index} className="text-center border-border">
                  <CardContent className="p-8">
                    <Icon className="h-12 w-12 mx-auto mb-4 text-primary" />
                    <h3 className="text-xl font-semibold mb-3">{value.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2
            className="text-3xl md:text-4xl font-bold mb-6 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Meet Our Expert Team
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-pretty text-primary-foreground/90">
            Our dedicated agents are ready to help you find your dream property
          </p>
          <Button size="lg" variant="secondary" asChild>
            <Link href="/agents">View Our Agents</Link>
          </Button>
        </div>
      </section>
    </main>
  )
}
