import { PropertyCard } from "@/components/property-card"
import type { Property } from "@/lib/types"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

// Mock data - in production, this would come from a database
const featuredProperties: Property[] = [
  {
    id: "1",
    title: "Modern Downtown Penthouse",
    description: "Stunning penthouse with panoramic city views and luxury finishes throughout.",
    price: 2500000,
    location: "Downtown, Metropolitan City",
    type: "luxury",
    status: "for-sale",
    bedrooms: 3,
    bathrooms: 3,
    area: 2800,
    images: ["/luxury-penthouse-city-view.png"],
    featured: true,
    agent: {
      name: "Sarah Johnson",
      email: "sarah@premierproperties.com",
      phone: "+1 (555) 123-4567",
      image: "/professional-realtor-headshot.png",
    },
  },
  {
    id: "2",
    title: "Waterfront Villa Estate",
    description: "Exclusive waterfront property with private beach access and infinity pool.",
    price: 4200000,
    location: "Coastal District",
    type: "luxury",
    status: "for-sale",
    bedrooms: 5,
    bathrooms: 4,
    area: 5200,
    images: ["/luxury-waterfront-villa.png"],
    featured: true,
    agent: {
      name: "Michael Chen",
      email: "michael@premierproperties.com",
      phone: "+1 (555) 234-5678",
      image: "/professional-realtor-headshot.png",
    },
  },
  {
    id: "3",
    title: "Contemporary Family Home",
    description: "Spacious family home in prestigious neighborhood with modern amenities.",
    price: 1850000,
    location: "Suburban Heights",
    type: "residential",
    status: "for-sale",
    bedrooms: 4,
    bathrooms: 3,
    area: 3500,
    images: ["/modern-family-home.png"],
    featured: true,
    agent: {
      name: "Emily Rodriguez",
      email: "emily@premierproperties.com",
      phone: "+1 (555) 345-6789",
      image: "/professional-realtor-headshot.png",
    },
  },
]

export function FeaturedProperties() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Featured Properties
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Explore our handpicked selection of premium properties available for sale and rent
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="text-center">
          <Button size="lg" variant="outline" className="gap-2 bg-transparent" asChild>
            <Link href="/properties">
              View All Properties
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
