"use client"

import { PropertyCard } from "@/components/property-card"
import type { Property } from "@/lib/types"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useState } from "react"

// Mock data - in production, this would come from a database
const allProperties: Property[] = [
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
  {
    id: "4",
    title: "Downtown Commercial Space",
    description: "Prime commercial property in the heart of the business district.",
    price: 3200000,
    location: "Downtown, Metropolitan City",
    type: "commercial",
    status: "for-sale",
    area: 4500,
    images: ["/modern-commercial-building.jpg"],
    featured: false,
    agent: {
      name: "Sarah Johnson",
      email: "sarah@premierproperties.com",
      phone: "+1 (555) 123-4567",
      image: "/professional-realtor-headshot.png",
    },
  },
  {
    id: "5",
    title: "Luxury Apartment with City Views",
    description: "High-end apartment featuring floor-to-ceiling windows and premium finishes.",
    price: 1200000,
    location: "Midtown District",
    type: "luxury",
    status: "for-rent",
    bedrooms: 2,
    bathrooms: 2,
    area: 1800,
    images: ["/luxury-apartment-interior.jpg"],
    featured: false,
    agent: {
      name: "Michael Chen",
      email: "michael@premierproperties.com",
      phone: "+1 (555) 234-5678",
      image: "/professional-realtor-headshot.png",
    },
  },
  {
    id: "6",
    title: "Investment Property Portfolio",
    description: "Multi-unit residential building with excellent rental income potential.",
    price: 5800000,
    location: "University District",
    type: "investment",
    status: "for-sale",
    bedrooms: 12,
    bathrooms: 12,
    area: 8500,
    images: ["/multi-unit-residential-building.jpg"],
    featured: false,
    agent: {
      name: "Emily Rodriguez",
      email: "emily@premierproperties.com",
      phone: "+1 (555) 345-6789",
      image: "/professional-realtor-headshot.png",
    },
  },
]

export function PropertiesList() {
  const [sortBy, setSortBy] = useState("newest")

  // In production, this would filter based on URL params
  const properties = allProperties

  const sortedProperties = [...properties].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return a.price - b.price
      case "price-high":
        return b.price - a.price
      case "newest":
      default:
        return 0
    }
  })

  return (
    <div>
      {/* Sort and Results Count */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
        <p className="text-muted-foreground">
          Showing <span className="font-semibold text-foreground">{properties.length}</span> properties
        </p>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Sort by:</span>
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-[180px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Properties Grid */}
      {sortedProperties.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {sortedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground text-lg">No properties found matching your criteria.</p>
          <p className="text-muted-foreground mt-2">Try adjusting your filters to see more results.</p>
        </div>
      )}
    </div>
  )
}
