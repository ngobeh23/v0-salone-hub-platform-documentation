"use client"

import { Header } from "@/components/layout/header"
import { BottomNav } from "@/components/layout/bottom-nav"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, Search, Phone, Mail, Globe, MapPin } from "lucide-react"
import { MDA_DIRECTORY } from "@/lib/constants"

export default function MDADirectoryPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const filteredMDAs = MDA_DIRECTORY.filter(
    (mda) =>
      mda.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mda.acronym.toLowerCase().includes(searchQuery.toLowerCase()) ||
      mda.category.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 mb-16 md:mb-0">
        <div className="container px-4 py-8 max-w-6xl mx-auto">
          {/* Page Header */}
          <div className="text-center space-y-4 mb-8">
            <div className="flex items-center justify-center">
              <Building2 className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">MDA Directory</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Find contact information for Ministries, Departments, and Agencies across Sierra Leone
            </p>
          </div>

          {/* Search */}
          <Card className="mb-8">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by ministry name, acronym, or category..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Results Count */}
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              Showing {filteredMDAs.length} of {MDA_DIRECTORY.length} ministries
            </p>
          </div>

          {/* MDA List */}
          <div className="grid gap-6">
            {filteredMDAs.map((mda) => (
              <Card key={mda.id} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-xl">{mda.name}</CardTitle>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{mda.acronym}</Badge>
                        <Badge variant="outline" className="capitalize">
                          {mda.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-primary/10 text-primary">
                      <Building2 className="h-6 w-6" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Address */}
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin className="h-4 w-4 mt-0.5 text-muted-foreground flex-shrink-0" />
                    <span>{mda.address}</span>
                  </div>

                  {/* Contact Info */}
                  <div className="grid sm:grid-cols-2 gap-3">
                    <Button variant="outline" className="justify-start bg-transparent" asChild>
                      <a href={`tel:${mda.phone}`}>
                        <Phone className="h-4 w-4 mr-2" />
                        {mda.phone}
                      </a>
                    </Button>

                    <Button variant="outline" className="justify-start bg-transparent" asChild>
                      <a href={`mailto:${mda.email}`}>
                        <Mail className="h-4 w-4 mr-2" />
                        Email
                      </a>
                    </Button>
                  </div>

                  {/* Website */}
                  {mda.website && (
                    <Button variant="secondary" className="w-full" asChild>
                      <a href={mda.website} target="_blank" rel="noopener noreferrer">
                        <Globe className="h-4 w-4 mr-2" />
                        Visit Website
                      </a>
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredMDAs.length === 0 && (
            <Card className="p-12 text-center">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No results found</h3>
              <p className="text-muted-foreground">Try searching with different keywords</p>
            </Card>
          )}
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
