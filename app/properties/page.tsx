import { PropertiesFilter } from "@/components/properties/properties-filter"
import { PropertiesList } from "@/components/properties/properties-list"
import { Suspense } from "react"

export const metadata = {
  title: "Browse Properties - Premier Properties",
  description: "Explore our extensive collection of residential, commercial, and luxury properties.",
}

export default function PropertiesPage() {
  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Browse Properties
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl text-pretty">
            Discover your perfect property from our curated collection of homes, apartments, and commercial spaces
          </p>
        </div>
      </section>

      {/* Properties Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <Suspense fallback={<div>Loading filters...</div>}>
                <PropertiesFilter />
              </Suspense>
            </aside>

            {/* Properties Grid */}
            <div className="lg:col-span-3">
              <Suspense fallback={<div>Loading properties...</div>}>
                <PropertiesList />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
