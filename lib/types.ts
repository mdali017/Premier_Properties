export interface Property {
  id: string
  title: string
  description: string
  price: number
  location: string
  type: "residential" | "commercial" | "luxury" | "investment"
  status: "for-sale" | "for-rent" | "sold"
  bedrooms?: number
  bathrooms?: number
  area: number
  images: string[]
  featured: boolean
  agent: {
    name: string
    email: string
    phone: string
    image: string
  }
  coordinates?: {
    lat: number
    lng: number
  }
}

export interface Agent {
  id: string
  name: string
  email: string
  phone: string
  image?: string
  title?: string
  specialization?: string
  bio?: string
  propertiesSold?: number
  yearsExperience?: number
}

export interface Testimonial {
  id: string
  name: string
  role: string
  content: string
  image: string
  rating: number
}
