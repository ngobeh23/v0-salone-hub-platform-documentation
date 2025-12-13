import { Header } from "@/components/layout/header"
import { BottomNav } from "@/components/layout/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, AlertTriangle, Info, Calendar, MapPin, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

const DEMO_ALERTS = [
  {
    id: "1",
    type: "announcement" as const,
    title: "Free Business Registration Week",
    description:
      "The Office of the Administrator and Registrar General announces free business registration for SMEs from March 15-22. Register your business at any OARG office nationwide.",
    date: "2025-03-12",
    location: "Nationwide",
    source: "Office of Administrator & Registrar General",
    url: "#",
  },
  {
    id: "2",
    type: "emergency" as const,
    title: "Heavy Rainfall Alert",
    description:
      "Sierra Leone Meteorological Agency warns of heavy rainfall in Western Area and Northern Province. Residents in flood-prone areas should take precautions. Emergency contacts: NEMS 117, ONS +232 76 604 606.",
    date: "2025-03-11",
    location: "Western Area, Northern Province",
    source: "Sierra Leone Met Agency",
    url: "#",
  },
  {
    id: "3",
    type: "opportunity" as const,
    title: "Youth Skills Training Program Applications Open",
    description:
      "National Youth Commission opens applications for free digital skills training (coding, graphic design, digital marketing). 500 slots available for youth aged 18-35. Apply online before March 30.",
    date: "2025-03-10",
    location: "Freetown, Bo, Makeni",
    source: "National Youth Commission",
    url: "#",
  },
  {
    id: "4",
    type: "info" as const,
    title: "New Healthcare Initiative Launched",
    description:
      "Ministry of Health launches mobile clinic services in rural communities. Free basic healthcare, vaccinations, and health education. Check schedule for your area.",
    date: "2025-03-08",
    location: "Rural Communities",
    source: "Ministry of Health & Sanitation",
    url: "#",
  },
  {
    id: "5",
    type: "announcement" as const,
    title: "National Cleaning Day - March 30",
    description:
      "Join fellow Sierra Leoneans for National Cleaning Day. Clean your community, streets, and beaches. Cleaning supplies provided. Together we build a Clean Salone!",
    date: "2025-03-05",
    location: "Nationwide",
    source: "Ministry of Environment",
    url: "#",
  },
]

function getAlertIcon(type: "announcement" | "emergency" | "opportunity" | "info") {
  switch (type) {
    case "emergency":
      return <AlertTriangle className="h-5 w-5" />
    case "opportunity":
      return <Calendar className="h-5 w-5" />
    default:
      return <Info className="h-5 w-5" />
  }
}

function getAlertColor(type: "announcement" | "emergency" | "opportunity" | "info") {
  switch (type) {
    case "emergency":
      return "destructive"
    case "opportunity":
      return "default"
    case "announcement":
      return "secondary"
    default:
      return "outline"
  }
}

export default function AlertsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 mb-16 md:mb-0">
        <div className="container px-4 py-8 max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center space-y-4 mb-8">
            <div className="flex items-center justify-center">
              <Bell className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">Alerts & Announcements</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Stay informed with verified government updates, opportunities, and emergency alerts
            </p>
          </div>

          {/* Subscribe Card */}
          <Card className="mb-8 border-primary/20 bg-gradient-to-br from-primary/5 to-background">
            <CardContent className="flex items-center gap-4 p-6">
              <div className="p-3 rounded-full bg-primary/10 text-primary">
                <Bell className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold mb-1">Get Instant Alerts</h3>
                <p className="text-sm text-muted-foreground">
                  Subscribe to receive important updates via SMS or WhatsApp
                </p>
              </div>
              <Button>Subscribe</Button>
            </CardContent>
          </Card>

          {/* Alerts List */}
          <div className="space-y-6">
            {DEMO_ALERTS.map((alert) => (
              <Card key={alert.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2">
                      <div
                        className={`p-2 rounded-full ${
                          alert.type === "emergency"
                            ? "bg-destructive/10 text-destructive"
                            : alert.type === "opportunity"
                              ? "bg-primary/10 text-primary"
                              : "bg-secondary/10 text-secondary"
                        }`}
                      >
                        {getAlertIcon(alert.type)}
                      </div>
                      <Badge variant={getAlertColor(alert.type)} className="capitalize">
                        {alert.type}
                      </Badge>
                    </div>
                    <span className="text-sm text-muted-foreground">{new Date(alert.date).toLocaleDateString()}</span>
                  </div>

                  <CardTitle className="text-xl">{alert.title}</CardTitle>
                  <CardDescription className="text-base">{alert.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{alert.location}</span>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t">
                    <span className="text-sm font-medium">{alert.source}</span>
                    <Button variant="ghost" size="sm" asChild>
                      <a href={alert.url}>
                        Read More
                        <ExternalLink className="h-3 w-3 ml-2" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
