"use client"

import { Header } from "@/components/layout/header"
import { BottomNav } from "@/components/layout/bottom-nav"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Phone, AlertCircle, PhoneCall, MessageSquare, Search } from "lucide-react"
import { EMERGENCY_CONTACTS } from "@/lib/constants"
import { useState } from "react"

export default function EmergencyPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeCategory, setActiveCategory] = useState("all")

  const filteredContacts = EMERGENCY_CONTACTS.filter((contact) => {
    const matchesSearch =
      contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.nameKrio.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      contact.number.includes(searchQuery)

    const matchesCategory = activeCategory === "all" || contact.category === activeCategory

    return matchesSearch && matchesCategory
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 mb-16 md:mb-0">
        <div className="container px-4 py-8 max-w-6xl mx-auto">
          {/* Page Header */}
          <Alert className="mb-8 border-destructive/50 bg-destructive/10">
            <AlertCircle className="h-5 w-5 text-destructive" />
            <AlertTitle className="text-destructive">Emergency Contacts</AlertTitle>
            <AlertDescription>
              Quick access to emergency services in Sierra Leone. Tap any number to call immediately.
            </AlertDescription>
          </Alert>

          <div className="text-center space-y-4 mb-8">
            <h1 className="text-3xl md:text-4xl font-bold">Emergency Directory</h1>
            <p className="text-muted-foreground text-lg">
              24/7 access to Police, Fire Force, Medical, and Disaster Response services
            </p>
          </div>

          {/* Search */}
          <Card className="mb-6">
            <CardContent className="pt-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search emergency contacts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardContent>
          </Card>

          {/* Category Tabs */}
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="general">General</TabsTrigger>
              <TabsTrigger value="police">Police</TabsTrigger>
              <TabsTrigger value="fire">Fire</TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Results Count */}
          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              Showing {filteredContacts.length} of {EMERGENCY_CONTACTS.length} contacts
            </p>
          </div>

          {/* Emergency Contacts Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {filteredContacts.map((contact) => (
              <Card
                key={contact.id}
                className="border-2 hover:border-destructive/50 hover:shadow-lg transition-all duration-200"
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-full bg-destructive/10 text-destructive">
                      <AlertCircle className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-base">{contact.name}</CardTitle>
                      <CardDescription className="text-xs">{contact.nameKrio}</CardDescription>
                    </div>
                  </div>
                  <Badge variant="outline" className="w-fit capitalize mt-2">
                    {contact.category}
                  </Badge>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{contact.description}</p>

                  <div className="flex items-center justify-center p-4 bg-muted rounded-lg">
                    <Phone className="h-5 w-5 mr-2 text-primary" />
                    <span className="text-xl font-bold">{contact.number}</span>
                  </div>

                  {contact.alternateNumber && (
                    <div className="flex items-center justify-center p-2 bg-muted/50 rounded text-sm">
                      <Phone className="h-4 w-4 mr-2 text-muted-foreground" />
                      <span className="font-medium">{contact.alternateNumber}</span>
                    </div>
                  )}

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-destructive hover:bg-destructive/90" asChild>
                      <a href={`tel:${contact.number}`}>
                        <PhoneCall className="h-4 w-4 mr-2" />
                        Call
                      </a>
                    </Button>
                    <Button variant="outline" className="flex-1 bg-transparent" asChild>
                      <a href={`sms:${contact.number}`}>
                        <MessageSquare className="h-4 w-4 mr-2" />
                        SMS
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {filteredContacts.length === 0 && (
            <Card className="p-12 text-center">
              <Search className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-lg font-semibold mb-2">No contacts found</h3>
              <p className="text-muted-foreground">Try searching with different keywords or change the category</p>
            </Card>
          )}

          {/* Safety Tips */}
          <Card>
            <CardHeader>
              <CardTitle>Emergency Safety Tips</CardTitle>
              <CardDescription>Important information when calling emergency services</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm">
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Stay calm and speak clearly when describing the emergency</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Provide your exact location with landmarks if possible</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Don't hang up until the operator tells you to</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Follow any instructions given by the emergency responder</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-primary font-bold">•</span>
                  <span>Save these numbers in your phone for quick access</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
