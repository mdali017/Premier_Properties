import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Award, TrendingUp } from "lucide-react"
import type { Agent } from "@/lib/types"

interface AgentCardProps {
  agent: Agent
}

export function AgentCard({ agent }: AgentCardProps) {
  return (
    <Card className="overflow-hidden hover:shadow-lg transition-shadow">
      <div className="relative h-64 overflow-hidden bg-muted">
        <img src={agent.image || "/placeholder.svg"} alt={agent.name} className="w-full h-full object-cover" />
      </div>
      <CardContent className="p-6">
        <h3 className="text-xl font-semibold mb-1">{agent.name}</h3>
        <p className="text-sm text-muted-foreground mb-2">{agent.title}</p>
        <p className="text-sm font-medium text-primary mb-4">{agent.specialization}</p>

        {agent.bio && <p className="text-sm text-muted-foreground mb-4 leading-relaxed line-clamp-3">{agent.bio}</p>}

        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
          {agent.propertiesSold && (
            <div className="flex items-center gap-1">
              <Award className="h-4 w-4" />
              <span>{agent.propertiesSold} sold</span>
            </div>
          )}
          {agent.yearsExperience && (
            <div className="flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              <span>{agent.yearsExperience} years</span>
            </div>
          )}
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0 flex gap-2">
        <Button variant="outline" size="sm" className="flex-1 gap-1 bg-transparent" asChild>
          <a href={`tel:${agent.phone}`}>
            <Phone className="h-4 w-4" />
            Call
          </a>
        </Button>
        <Button variant="outline" size="sm" className="flex-1 gap-1 bg-transparent" asChild>
          <a href={`mailto:${agent.email}`}>
            <Mail className="h-4 w-4" />
            Email
          </a>
        </Button>
      </CardFooter>
    </Card>
  )
}
