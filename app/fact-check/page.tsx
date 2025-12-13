"use client"

import type React from "react"

import { Header } from "@/components/layout/header"
import { BottomNav } from "@/components/layout/bottom-nav"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle, XCircle, AlertTriangle, HelpCircle, Search, ExternalLink, Shield } from "lucide-react"
import { Label } from "@/components/ui/label"

type VerificationStatus = "true" | "false" | "misleading" | "unverified"

type FactCheckResult = {
  status: VerificationStatus
  claim: string
  verdict: string
  explanation: string
  sources: { name: string; url: string }[]
  date: string
}

const DEMO_RESULTS: Record<string, FactCheckResult> = {
  default: {
    status: "misleading",
    claim: "Government announces free education for all levels",
    verdict: "Misleading",
    explanation:
      "While the government has implemented free quality education for primary and secondary levels, tertiary education is not yet included in the free education policy. The claim is partially true but misleading as stated.",
    sources: [
      { name: "iVerify Sierra Leone", url: "#" },
      { name: "Ministry of Education Official", url: "#" },
    ],
    date: new Date().toLocaleDateString(),
  },
}

export default function FactCheckPage() {
  const [claimInput, setClaimInput] = useState("")
  const [searchQuery, setSearchQuery] = useState("")
  const [isChecking, setIsChecking] = useState(false)
  const [result, setResult] = useState<FactCheckResult | null>(null)

  const handleFactCheck = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!claimInput.trim()) return

    setIsChecking(true)

    // Simulate fact-checking API call
    setTimeout(() => {
      setResult(DEMO_RESULTS.default)
      setIsChecking(false)
    }, 2000)
  }

  const getStatusIcon = (status: VerificationStatus) => {
    switch (status) {
      case "true":
        return <CheckCircle className="h-6 w-6 text-success" />
      case "false":
        return <XCircle className="h-6 w-6 text-destructive" />
      case "misleading":
        return <AlertTriangle className="h-6 w-6 text-warning" />
      default:
        return <HelpCircle className="h-6 w-6 text-muted-foreground" />
    }
  }

  const getStatusBadge = (status: VerificationStatus) => {
    switch (status) {
      case "true":
        return (
          <Badge className="bg-success text-success-foreground">
            <CheckCircle className="h-3 w-3 mr-1" />
            Verified True
          </Badge>
        )
      case "false":
        return (
          <Badge variant="destructive">
            <XCircle className="h-3 w-3 mr-1" />
            False
          </Badge>
        )
      case "misleading":
        return (
          <Badge className="bg-warning text-warning-foreground">
            <AlertTriangle className="h-3 w-3 mr-1" />
            Misleading
          </Badge>
        )
      default:
        return (
          <Badge variant="secondary">
            <HelpCircle className="h-3 w-3 mr-1" />
            Unverified
          </Badge>
        )
    }
  }

  const recentFactChecks = [
    {
      id: "1",
      claim: "Government announces new hospital in Bo District",
      status: "true" as const,
      date: "2024-01-15",
    },
    {
      id: "2",
      claim: "Free WiFi now available in all schools",
      status: "misleading" as const,
      date: "2024-01-14",
    },
    {
      id: "3",
      claim: "Fuel prices to increase by 50%",
      status: "false" as const,
      date: "2024-01-13",
    },
  ]

  const filteredRecentChecks = recentFactChecks.filter((check) =>
    check.claim.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <div className="flex-1 mb-16 md:mb-0">
        <div className="container px-4 py-8 max-w-4xl mx-auto">
          {/* Page Header */}
          <div className="text-center space-y-4 mb-8">
            <div className="flex items-center justify-center">
              <Shield className="h-12 w-12 text-primary" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold">Fact-Check & News Verification</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Verify news claims and information with trusted sources including iVerify Sierra Leone and FactSpace West
              Africa
            </p>
          </div>

          {/* Fact Check Form */}
          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Check a Claim</CardTitle>
              <CardDescription>Enter a news headline, claim, or paste a link to verify</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleFactCheck} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="claim">Claim or News Link</Label>
                  <Textarea
                    id="claim"
                    placeholder="Enter the claim you want to verify or paste a news article link..."
                    value={claimInput}
                    onChange={(e) => setClaimInput(e.target.value)}
                    rows={4}
                    disabled={isChecking}
                  />
                </div>

                <Button type="submit" className="w-full" disabled={!claimInput.trim() || isChecking}>
                  {isChecking ? (
                    <>
                      <span className="animate-spin mr-2">⏳</span>
                      Verifying with trusted sources...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      Verify Claim
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Result */}
          {result && (
            <Card className="border-2 mb-8">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 space-y-2">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(result.status)}
                      <CardTitle className="text-xl">{result.verdict}</CardTitle>
                    </div>
                    {getStatusBadge(result.status)}
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Claim */}
                <div>
                  <h3 className="font-semibold mb-2">Claim:</h3>
                  <p className="text-muted-foreground italic">"{result.claim}"</p>
                </div>

                {/* Explanation */}
                <div>
                  <h3 className="font-semibold mb-2">Explanation:</h3>
                  <p className="leading-relaxed">{result.explanation}</p>
                </div>

                {/* Sources */}
                <div>
                  <h3 className="font-semibold mb-3">Verified By:</h3>
                  <div className="space-y-2">
                    {result.sources.map((source, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                        <span>{source.name}</span>
                        <a href={source.url} className="text-primary hover:underline ml-auto flex items-center gap-1">
                          View Source
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Date */}
                <div className="text-sm text-muted-foreground pt-4 border-t">Verified on: {result.date}</div>
              </CardContent>
            </Card>
          )}

          {/* Recent Fact-Checks with Search */}
          <Card>
            <CardHeader>
              <CardTitle>Recent Fact-Checks</CardTitle>
              <CardDescription>Browse recently verified claims</CardDescription>
              <div className="relative mt-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search recent fact-checks..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {filteredRecentChecks.map((check) => (
                  <div
                    key={check.id}
                    className="flex items-start gap-3 p-3 rounded-lg border hover:bg-muted/50 transition-colors"
                  >
                    {getStatusIcon(check.status)}
                    <div className="flex-1">
                      <p className="text-sm font-medium">{check.claim}</p>
                      <p className="text-xs text-muted-foreground mt-1">{check.date}</p>
                    </div>
                    {getStatusBadge(check.status)}
                  </div>
                ))}
                {filteredRecentChecks.length === 0 && (
                  <p className="text-center text-muted-foreground py-8">No matching fact-checks found</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Info Section */}
          <Alert className="mt-8">
            <Shield className="h-4 w-4" />
            <AlertTitle>About Our Fact-Checking</AlertTitle>
            <AlertDescription>
              We partner with iVerify Sierra Leone and FactSpace West Africa to provide accurate, verified information.
              All fact-checks are reviewed by professional journalists and researchers.
            </AlertDescription>
          </Alert>
        </div>
      </div>

      <BottomNav />
    </div>
  )
}
