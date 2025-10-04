import type { Property } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Bed, Bath, Maximize, MapPin } from "lucide-react"

interface PropertyInfoProps {
  property: Property
}

export function PropertyInfo({ property }: PropertyInfoProps) {
  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
    }).format(price)
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <Badge className="bg-primary text-primary-foreground">
          {property.status === "for-sale" ? "For Sale" : "For Rent"}
        </Badge>
        <Badge variant="secondary" className="capitalize">
          {property.type}
        </Badge>
      </div>

      <h1
        className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        {property.title}
      </h1>

      <div className="flex items-center text-muted-foreground mb-6">
        <MapPin className="h-5 w-5 mr-2" />
        <span className="text-lg">{property.location}</span>
      </div>

      <div className="text-4xl font-bold text-primary mb-6">{formatPrice(property.price)}</div>

      <div className="flex flex-wrap items-center gap-6 text-lg">
        {property.bedrooms && (
          <div className="flex items-center gap-2">
            <Bed className="h-5 w-5 text-muted-foreground" />
            <span>
              <strong>{property.bedrooms}</strong> Bedrooms
            </span>
          </div>
        )}
        {property.bathrooms && (
          <div className="flex items-center gap-2">
            <Bath className="h-5 w-5 text-muted-foreground" />
            <span>
              <strong>{property.bathrooms}</strong> Bathrooms
            </span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <Maximize className="h-5 w-5 text-muted-foreground" />
          <span>
            <strong>{property.area.toLocaleString()}</strong> sqft
          </span>
        </div>
      </div>
    </div>
  )
}
