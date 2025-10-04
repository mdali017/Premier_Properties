import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import type { Property } from "@/lib/types"
import { Check } from "lucide-react"

interface PropertyFeaturesProps {
  property: Property
}

export function PropertyFeatures({ property }: PropertyFeaturesProps) {
  // Mock features - in production, these would come from the property data
  const features = [
    "Central Air Conditioning",
    "Hardwood Floors",
    "Stainless Steel Appliances",
    "Granite Countertops",
    "Walk-in Closets",
    "Private Balcony",
    "In-Unit Laundry",
    "Smart Home Technology",
    "Secure Parking",
    "24/7 Security",
    "Fitness Center Access",
    "Swimming Pool",
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle>Property Features</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center gap-2">
              <Check className="h-5 w-5 text-primary flex-shrink-0" />
              <span className="text-muted-foreground">{feature}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
