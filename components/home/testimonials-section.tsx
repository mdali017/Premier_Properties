"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import type { Testimonial } from "@/lib/types"

const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "David Martinez",
    role: "Homeowner",
    content:
      "Premier Properties made our home buying experience seamless and stress-free. Their team was professional, knowledgeable, and always available to answer our questions.",
    image: "/professional-man-headshot.png",
    rating: 5,
  },
  {
    id: "2",
    name: "Jennifer Lee",
    role: "Property Investor",
    content:
      "I've worked with many real estate agencies, but Premier Properties stands out. They helped me find excellent investment properties and provided valuable market insights.",
    image: "/professional-woman-headshot.png",
    rating: 5,
  },
  {
    id: "3",
    name: "Robert Thompson",
    role: "Business Owner",
    content:
      "Finding the right commercial space was crucial for our business. The team at Premier Properties understood our needs and delivered beyond expectations.",
    image: "/professional-man-headshot.png",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            What Our Clients Say
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">
            Don't just take our word for it - hear from our satisfied clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="border-border">
              <CardContent className="p-6">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 leading-relaxed">{testimonial.content}</p>
                <div className="flex items-center gap-3">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
