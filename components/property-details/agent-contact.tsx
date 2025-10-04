import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone } from "lucide-react"
import type { Property } from "@/lib/types"

interface AgentContactProps {
  agent: Property["agent"]
}

export function AgentContact({ agent }: AgentContactProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Contact Agent</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center gap-4">
          <img
            src={agent.image || "/placeholder.svg"}
            alt={agent.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-lg">{agent.name}</h3>
            <p className="text-sm text-muted-foreground">Real Estate Agent</p>
          </div>
        </div>

        <div className="space-y-2">
          <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" asChild>
            <a href={`tel:${agent.phone}`}>
              <Phone className="h-4 w-4" />
              {agent.phone}
            </a>
          </Button>
          <Button variant="outline" className="w-full justify-start gap-2 bg-transparent" asChild>
            <a href={`mailto:${agent.email}`}>
              <Mail className="h-4 w-4" />
              {agent.email}
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
