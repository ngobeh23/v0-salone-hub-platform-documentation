import { Header } from "@/components/layout/header"
import { BottomNav } from "@/components/layout/bottom-nav"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen, Leaf, Recycle, HeartPulse, Smartphone, Heart, Building, ArrowRight } from "lucide-react"
import { CIVIC_INFO_CATEGORIES } from "@/lib/constants"
import Link from "next/link"

const iconMap = {
  leaf: Leaf,
  recycle: Recycle,
  "heart-pulse": HeartPulse,
  smartphone: Smartphone,
  heart: Heart,
  building: Building,
}

export default function CivicInfoPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 mb-16 md:mb-0">
        <div className="container px-4 py-8 max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="text-center space-y-4 mb-8">
            <div className="flex items-center justify-center">
              <BookOpen className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">Civic Info Library</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Learn about national programs and civic initiatives transforming Sierra Leone
            </p>
          </div>

          {/* Programs Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {CIVIC_INFO_CATEGORIES.map((category) => {
              const Icon = iconMap[category.icon as keyof typeof iconMap] || BookOpen

              return (
                <Card
                  key={category.id}
                  className="hover:shadow-lg transition-all hover:scale-[1.02] cursor-pointer group"
                >
                  <CardHeader>
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 text-primary group-hover:scale-110 transition-transform">
                        <Icon className="h-8 w-8" />
                      </div>
                      <Badge variant="secondary">{category.titleKrio}</Badge>
                    </div>
                    <CardTitle className="text-xl">{category.title}</CardTitle>
                    <CardDescription className="text-base">{category.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="ghost" className="w-full justify-between group/btn" asChild>
                      <Link href={`/civic-info/${category.id}`}>
                        Learn More
                        <ArrowRight className="h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {/* Featured Section */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-background">
              <CardHeader>
                <CardTitle>National Priorities</CardTitle>
                <CardDescription>Key initiatives driving Sierra Leone forward</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded bg-primary/10 text-primary">
                    <Leaf className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">Food Security</h4>
                    <p className="text-sm text-muted-foreground">
                      Ensuring every Sierra Leonean has access to nutritious food
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded bg-secondary/10 text-secondary">
                    <HeartPulse className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">Healthcare Access</h4>
                    <p className="text-sm text-muted-foreground">Universal healthcare for all citizens</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded bg-success/10 text-success">
                    <Smartphone className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-semibold mb-1">Digital Innovation</h4>
                    <p className="text-sm text-muted-foreground">Technology access for youth and businesses</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-secondary/20 bg-gradient-to-br from-secondary/5 to-background">
              <CardHeader>
                <CardTitle>Your Civic Rights</CardTitle>
                <CardDescription>Know your rights as a Sierra Leonean citizen</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm">
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Right to freedom of expression and peaceful assembly
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Right to access public information and government services
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Right to participate in democratic processes
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Right to quality education and healthcare
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Right to report corruption and injustice
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
