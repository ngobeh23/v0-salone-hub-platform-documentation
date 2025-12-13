import { Header } from "@/components/layout/header"
import { BottomNav } from "@/components/layout/bottom-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, CheckCircle, AlertCircle, Building2, FileText, BookOpen, Bell, Shield, Zap } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-secondary/5 to-background border-b">
        <div className="container px-4 py-12 md:py-16">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <Badge variant="secondary" className="mb-4">
              <Zap className="h-3 w-3 mr-1" />
              Wi Civic Gateway
            </Badge>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-balance">
              Welcome to <span className="text-primary">SaloneHub</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground text-pretty max-w-2xl mx-auto">
              Your trusted platform for civic information, government services, emergency help, and verified news. Built
              for Sierra Leone.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button size="lg" className="text-lg h-12" asChild>
                <Link href="/chat">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Talk to SaloneVoice
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="text-lg h-12 bg-transparent" asChild>
                <Link href="/emergency">
                  <AlertCircle className="h-5 w-5 mr-2" />
                  Emergency Contacts
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Features Grid */}
      <section className="flex-1 py-12">
        <div className="container px-4">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-2 mb-8">
              <h2 className="text-3xl font-bold">Wetin Wi De Offer</h2>
              <p className="text-muted-foreground text-lg">Everything you need for civic engagement in one place</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Chatbot Card */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <MessageCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>SaloneVoice</CardTitle>
                      <CardDescription>Chatbot Assistant</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Ask questions in English or Krio. Get instant answers about government services, civic info, and
                    more.
                  </p>
                  <Button className="w-full" asChild>
                    <Link href="/chat">Start Chat</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Fact Check Card */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-secondary/10 text-secondary">
                      <CheckCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>Fact-Check</CardTitle>
                      <CardDescription>Verify News</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Verify news and claims with trusted sources. Integrated with iVerify Sierra Leone and FactSpace.
                  </p>
                  <Button className="w-full" variant="secondary" asChild>
                    <Link href="/fact-check">Check News</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Emergency Card */}
              <Card className="hover:shadow-lg transition-shadow border-destructive/20">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-destructive/10 text-destructive">
                      <AlertCircle className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>Emergency</CardTitle>
                      <CardDescription>Quick Help</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Direct access to Police (999), Fire (019), NEMS (117), and ONS disaster response. Click to call.
                  </p>
                  <Button className="w-full" variant="destructive" asChild>
                    <Link href="/emergency">View Contacts</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* MDA Directory Card */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-success/10 text-success">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>MDA Directory</CardTitle>
                      <CardDescription>Government Contacts</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Find contact info for Ministries, Departments, and Agencies. Search by name or category.
                  </p>
                  <Button className="w-full bg-transparent" variant="outline" asChild>
                    <Link href="/mda-directory">Browse Directory</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Report Issue Card */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-warning/10 text-warning">
                      <FileText className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>Report Issue</CardTitle>
                      <CardDescription>Citizen Reporting</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Report community issues like waste, road damage, or health concerns with photos and location.
                  </p>
                  <Button className="w-full bg-transparent" variant="outline" asChild>
                    <Link href="/report">Submit Report</Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Civic Info Card */}
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-lg bg-info/10 text-info">
                      <BookOpen className="h-6 w-6" />
                    </div>
                    <div>
                      <CardTitle>Civic Library</CardTitle>
                      <CardDescription>Learn & Engage</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4">
                    Learn about Feed Salone, Clean Salone, Heal Salone, and other national programs.
                  </p>
                  <Button className="w-full bg-transparent" variant="outline" asChild>
                    <Link href="/civic-info">Explore Library</Link>
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/30 border-y">
        <div className="container px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-primary">24/7</div>
                <div className="text-sm text-muted-foreground">Available</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-primary">50+</div>
                <div className="text-sm text-muted-foreground">MDAs Listed</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-primary">99%</div>
                <div className="text-sm text-muted-foreground">Uptime</div>
              </div>
              <div className="text-center space-y-2">
                <div className="text-3xl md:text-4xl font-bold text-primary">
                  <Shield className="h-8 w-8 md:h-10 md:w-10 mx-auto" />
                </div>
                <div className="text-sm text-muted-foreground">Verified Info</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12">
        <div className="container px-4">
          <div className="max-w-3xl mx-auto">
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-secondary/5">
              <CardContent className="p-8 text-center space-y-4">
                <Bell className="h-12 w-12 mx-auto text-primary" />
                <h3 className="text-2xl font-bold">Stay Updated</h3>
                <p className="text-muted-foreground">
                  Get instant alerts on government announcements, emergency updates, and civic opportunities.
                </p>
                <Button size="lg" asChild>
                  <Link href="/alerts">
                    <Bell className="h-4 w-4 mr-2" />
                    View Alerts Feed
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/30 py-8 mb-16 md:mb-0">
        <div className="container px-4">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center md:text-left">
            <div>
              <h4 className="font-bold mb-3">About SaloneHub</h4>
              <p className="text-sm text-muted-foreground">
                Empowering Sierra Leonean youth with trusted civic information and government services.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-3">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="/about" className="hover:text-foreground transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-foreground transition-colors">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="hover:text-foreground transition-colors">
                    Terms of Service
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-3">Support</h4>
              <p className="text-sm text-muted-foreground">Need help? Contact us at support@salonehub.sl</p>
            </div>
          </div>
          <div className="text-center mt-8 pt-8 border-t text-sm text-muted-foreground">
            <p>© 2025 SaloneHub. Built with love for Sierra Leone.</p>
          </div>
        </div>
      </footer>

      <BottomNav />
    </div>
  )
}
