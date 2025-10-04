"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useRouter, useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"

export function PropertiesFilter() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [location, setLocation] = useState(searchParams.get("location") || "")
  const [propertyTypes, setPropertyTypes] = useState<string[]>(
    searchParams.get("type")?.split(",").filter(Boolean) || [],
  )
  const [status, setStatus] = useState<string[]>(searchParams.get("status")?.split(",").filter(Boolean) || [])
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 10000000])
  const [bedrooms, setBedrooms] = useState<string[]>([])

  const handlePropertyTypeChange = (type: string, checked: boolean) => {
    setPropertyTypes((prev) => (checked ? [...prev, type] : prev.filter((t) => t !== type)))
  }

  const handleStatusChange = (statusValue: string, checked: boolean) => {
    setStatus((prev) => (checked ? [...prev, statusValue] : prev.filter((s) => s !== statusValue)))
  }

  const handleBedroomsChange = (bedroom: string, checked: boolean) => {
    setBedrooms((prev) => (checked ? [...prev, bedroom] : prev.filter((b) => b !== bedroom)))
  }

  const applyFilters = () => {
    const params = new URLSearchParams()
    if (location) params.set("location", location)
    if (propertyTypes.length > 0) params.set("type", propertyTypes.join(","))
    if (status.length > 0) params.set("status", status.join(","))
    if (priceRange[0] > 0 || priceRange[1] < 10000000) {
      params.set("minPrice", priceRange[0].toString())
      params.set("maxPrice", priceRange[1].toString())
    }
    if (bedrooms.length > 0) params.set("bedrooms", bedrooms.join(","))

    router.push(`/properties?${params.toString()}`)
  }

  const clearFilters = () => {
    setLocation("")
    setPropertyTypes([])
    setStatus([])
    setPriceRange([0, 10000000])
    setBedrooms([])
    router.push("/properties")
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Filters</span>
          <Button variant="ghost" size="sm" onClick={clearFilters} className="h-8 px-2">
            <X className="h-4 w-4" />
          </Button>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Location Search */}
        <div className="space-y-2">
          <Label>Location</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Enter location..."
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Property Type */}
        <div className="space-y-3">
          <Label>Property Type</Label>
          <div className="space-y-2">
            {["residential", "commercial", "luxury", "investment"].map((type) => (
              <div key={type} className="flex items-center space-x-2">
                <Checkbox
                  id={type}
                  checked={propertyTypes.includes(type)}
                  onCheckedChange={(checked) => handlePropertyTypeChange(type, checked as boolean)}
                />
                <label htmlFor={type} className="text-sm font-medium leading-none capitalize cursor-pointer">
                  {type}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Status */}
        <div className="space-y-3">
          <Label>Status</Label>
          <div className="space-y-2">
            {[
              { value: "for-sale", label: "For Sale" },
              { value: "for-rent", label: "For Rent" },
            ].map((item) => (
              <div key={item.value} className="flex items-center space-x-2">
                <Checkbox
                  id={item.value}
                  checked={status.includes(item.value)}
                  onCheckedChange={(checked) => handleStatusChange(item.value, checked as boolean)}
                />
                <label htmlFor={item.value} className="text-sm font-medium leading-none cursor-pointer">
                  {item.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Price Range */}
        <div className="space-y-3">
          <Label>Price Range</Label>
          <div className="pt-2">
            <Slider
              min={0}
              max={10000000}
              step={100000}
              value={priceRange}
              onValueChange={(value) => setPriceRange(value as [number, number])}
              className="mb-4"
            />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>${(priceRange[0] / 1000000).toFixed(1)}M</span>
              <span>${(priceRange[1] / 1000000).toFixed(1)}M</span>
            </div>
          </div>
        </div>

        {/* Bedrooms */}
        <div className="space-y-3">
          <Label>Bedrooms</Label>
          <div className="space-y-2">
            {["1", "2", "3", "4", "5+"].map((bedroom) => (
              <div key={bedroom} className="flex items-center space-x-2">
                <Checkbox
                  id={`bed-${bedroom}`}
                  checked={bedrooms.includes(bedroom)}
                  onCheckedChange={(checked) => handleBedroomsChange(bedroom, checked as boolean)}
                />
                <label htmlFor={`bed-${bedroom}`} className="text-sm font-medium leading-none cursor-pointer">
                  {bedroom} {bedroom === "5+" ? "Bedrooms" : bedroom === "1" ? "Bedroom" : "Bedrooms"}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Apply Button */}
        <Button onClick={applyFilters} className="w-full">
          Apply Filters
        </Button>
      </CardContent>
    </Card>
  )
}
