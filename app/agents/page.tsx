import { AgentCard } from "@/components/agents/agent-card"
import type { Agent } from "@/lib/types"

export const metadata = {
  title: "Our Agents - Premier Properties",
  description: "Meet our team of experienced real estate professionals ready to help you find your perfect property.",
}

// Mock data - in production, this would come from a database
const agents: Agent[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah@premierproperties.com",
    phone: "+1 (555) 123-4567",
    image: "/professional-realtor-headshot.png",
    title: "Senior Real Estate Agent",
    specialization: "Luxury Properties",
    bio: "With over 10 years of experience in luxury real estate, Sarah has helped hundreds of clients find their dream homes. Her attention to detail and market expertise make her a trusted advisor in high-end property transactions.",
    propertiesSold: 250,
    yearsExperience: 10,
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael@premierproperties.com",
    phone: "+1 (555) 234-5678",
    image: "/professional-man-headshot.png",
    title: "Real Estate Agent",
    specialization: "Waterfront Properties",
    bio: "Michael specializes in waterfront and coastal properties, bringing extensive knowledge of the luxury market. His dedication to client satisfaction and negotiation skills have earned him numerous industry awards.",
    propertiesSold: 180,
    yearsExperience: 8,
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily@premierproperties.com",
    phone: "+1 (555) 345-6789",
    image: "/professional-woman-headshot.png",
    title: "Real Estate Agent",
    specialization: "Residential Properties",
    bio: "Emily is passionate about helping families find their perfect home. Her warm approach and comprehensive market knowledge make the home buying process smooth and enjoyable for her clients.",
    propertiesSold: 320,
    yearsExperience: 12,
  },
  {
    id: "4",
    name: "David Martinez",
    email: "david@premierproperties.com",
    phone: "+1 (555) 456-7890",
    image: "/professional-man-headshot.png",
    title: "Commercial Real Estate Agent",
    specialization: "Commercial Properties",
    bio: "David brings 15 years of commercial real estate experience, helping businesses find the perfect spaces to grow. His strategic approach and industry connections deliver exceptional results.",
    propertiesSold: 150,
    yearsExperience: 15,
  },
  {
    id: "5",
    name: "Jennifer Lee",
    email: "jennifer@premierproperties.com",
    phone: "+1 (555) 567-8901",
    image: "/professional-woman-headshot.png",
    title: "Investment Property Specialist",
    specialization: "Investment Properties",
    bio: "Jennifer specializes in investment properties and portfolio management. Her analytical approach and market insights help investors maximize their returns in real estate.",
    propertiesSold: 200,
    yearsExperience: 9,
  },
  {
    id: "6",
    name: "Robert Thompson",
    email: "robert@premierproperties.com",
    phone: "+1 (555) 678-9012",
    image: "/professional-man-headshot.png",
    title: "Real Estate Agent",
    specialization: "First-Time Buyers",
    bio: "Robert is dedicated to helping first-time buyers navigate the real estate market. His patient guidance and educational approach make the home buying journey stress-free and exciting.",
    propertiesSold: 280,
    yearsExperience: 7,
  },
]

export default function AgentsPage() {
  return (
    <main className="min-h-screen">
      {/* Page Header */}
      <section className="bg-primary text-primary-foreground py-16">
        <div className="container mx-auto px-4">
          <h1
            className="text-4xl md:text-5xl font-bold mb-4 text-balance"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Meet Our Agents
          </h1>
          <p className="text-lg text-primary-foreground/90 max-w-2xl text-pretty">
            Our experienced team of real estate professionals is dedicated to helping you find your perfect property
          </p>
        </div>
      </section>

      {/* Agents Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {agents.map((agent) => (
              <AgentCard key={agent.id} agent={agent} />
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
