"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface PropertyMapProps {
  coordinates: {
    lat: number
    lng: number
  }
  title: string
}

export function PropertyMap({ coordinates, title }: PropertyMapProps) {
  // In production, you would integrate with Google Maps API
  const mapUrl = `https://www.google.com/maps/embed/v1/place?key=YOUR_API_KEY&q=${coordinates.lat},${coordinates.lng}`

  return (
    <Card>
      <CardHeader>
        <CardTitle>Location</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="aspect-video bg-muted rounded-lg overflow-hidden">
          {/* Placeholder for map - in production, integrate Google Maps */}
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <div className="text-center">
              <p className="font-semibold mb-2">Map Location</p>
              <p className="text-sm">
                Coordinates: {coordinates.lat}, {coordinates.lng}
              </p>
              <p className="text-xs mt-2">Google Maps integration available in production</p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
