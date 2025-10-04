import { PropertyGallery } from "@/components/property-details/property-gallery"
import { PropertyInfo } from "@/components/property-details/property-info"
import { PropertyDescription } from "@/components/property-details/property-description"
import { PropertyFeatures } from "@/components/property-details/property-features"
import { PropertyMap } from "@/components/property-details/property-map"
import { AgentContact } from "@/components/property-details/agent-contact"
import { ScheduleVisitForm } from "@/components/property-details/schedule-visit-form"
import type { Property } from "@/lib/types"
import { notFound } from "next/navigation"

// Mock data - in production, this would come from a database
const properties: Property[] = [
  {
    id: "1",
    title: "Modern Downtown Penthouse",
    description:
      "Experience luxury living at its finest in this stunning penthouse apartment. Floor-to-ceiling windows offer breathtaking panoramic views of the city skyline. The open-concept design features high-end finishes throughout, including Italian marble countertops, custom cabinetry, and state-of-the-art appliances. The master suite boasts a spa-like bathroom with a soaking tub and walk-in shower. Additional features include a private terrace, smart home technology, and access to building amenities including a fitness center, pool, and 24-hour concierge service.",
    price: 2500000,
    location: "Downtown, Metropolitan City",
    type: "luxury",
    status: "for-sale",
    bedrooms: 3,
    bathrooms: 3,
    area: 2800,
    images: ["/luxury-penthouse-city-view.png", "/luxury-apartment-interior.jpg", "/modern-family-home.png"],
    featured: true,
    agent: {
      name: "Sarah Johnson",
      email: "sarah@premierproperties.com",
      phone: "+1 (555) 123-4567",
      image: "/professional-realtor-headshot.png",
    },
    coordinates: {
      lat: 40.7589,
      lng: -73.9851,
    },
  },
  {
    id: "2",
    title: "Waterfront Villa Estate",
    description:
      "This exclusive waterfront estate offers unparalleled luxury and privacy. Situated on 2 acres of pristine land with direct beach access, the property features a main house with 5 bedrooms, a guest house, and a pool house. The infinity pool overlooks the ocean, creating a seamless connection between indoor and outdoor living. High ceilings, custom millwork, and premium materials throughout. The gourmet kitchen is equipped with professional-grade appliances. Additional amenities include a home theater, wine cellar, and private dock.",
    price: 4200000,
    location: "Coastal District",
    type: "luxury",
    status: "for-sale",
    bedrooms: 5,
    bathrooms: 4,
    area: 5200,
    images: ["/luxury-waterfront-villa.png", "/modern-family-home.png"],
    featured: true,
    agent: {
      name: "Michael Chen",
      email: "michael@premierproperties.com",
      phone: "+1 (555) 234-5678",
      image: "/professional-realtor-headshot.png",
    },
    coordinates: {
      lat: 40.7489,
      lng: -73.9651,
    },
  },
]

export async function generateMetadata({ params }: { params: { id: string } }) {
  const property = properties.find((p) => p.id === params.id)

  if (!property) {
    return {
      title: "Property Not Found",
    }
  }

  return {
    title: `${property.title} - Premier Properties`,
    description: property.description.substring(0, 160),
  }
}

export default function PropertyDetailsPage({ params }: { params: { id: string } }) {
  const property = properties.find((p) => p.id === params.id)

  if (!property) {
    notFound()
  }

  return (
    <main className="min-h-screen">
      {/* Property Gallery */}
      <PropertyGallery images={property.images} title={property.title} />

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <PropertyInfo property={property} />
            <PropertyDescription description={property.description} />
            <PropertyFeatures property={property} />
            {property.coordinates && <PropertyMap coordinates={property.coordinates} title={property.title} />}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            <AgentContact agent={property.agent} />
            <ScheduleVisitForm propertyId={property.id} propertyTitle={property.title} />
          </div>
        </div>
      </div>
    </main>
  )
}
