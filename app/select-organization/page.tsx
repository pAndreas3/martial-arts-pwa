"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, Users, ArrowRight, Check } from "lucide-react"
import { useRouter } from "next/navigation"

interface Organization {
  id: string
  name: string
  location: string
  studentCount: number
  logo: string
  description: string
  verified: boolean
}

const mockOrganizations: Organization[] = [
  {
    id: "1",
    name: "Dragon Martial Arts Academy",
    location: "Downtown District",
    studentCount: 250,
    logo: "/dragon-martial-arts-logo.jpg",
    description: "Traditional Karate and Modern Self-Defense",
    verified: true,
  },
  {
    id: "2",
    name: "Phoenix Fighting Systems",
    location: "Westside Plaza",
    studentCount: 180,
    logo: "/phoenix-martial-arts-logo.jpg",
    description: "Mixed Martial Arts and Brazilian Jiu-Jitsu",
    verified: true,
  },
]

export default function SelectOrganizationPage() {
  const [selectedOrg, setSelectedOrg] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const router = useRouter()

  const handleSelectOrganization = async (orgId: string) => {
    setSelectedOrg(orgId)
    setIsLoading(true)

    // Simulate API call to join organization
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Store selected organization (in real app, this would be in context/state)
    localStorage.setItem("selectedOrganization", orgId)

    setIsLoading(false)
    router.push("/dashboard")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <div className="text-center space-y-4 mb-8">
          <div className="mx-auto w-16 h-16 bg-primary rounded-full flex items-center justify-center">
            <Building2 className="w-8 h-8 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">Select Your School</h1>
            <p className="text-muted-foreground">Choose your martial arts organization to continue</p>
          </div>
        </div>

        {/* Organizations List */}
        <div className="space-y-4">
          {mockOrganizations.map((org) => (
            <Card
              key={org.id}
              className={`cursor-pointer transition-all duration-200 hover:shadow-lg border-border/50 ${
                selectedOrg === org.id ? "ring-2 ring-primary border-primary/50 shadow-lg" : "hover:border-primary/30"
              }`}
              onClick={() => !isLoading && handleSelectOrganization(org.id)}
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  {/* Logo */}
                  <div className="flex-shrink-0">
                    <img
                      src={org.logo || "/placeholder.svg"}
                      alt={`${org.name} logo`}
                      className="w-16 h-16 rounded-lg object-cover border border-border"
                    />
                  </div>

                  {/* Organization Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="font-semibold text-foreground text-lg leading-tight">{org.name}</h3>
                          {org.verified && (
                            <Badge variant="secondary" className="text-xs">
                              <Check className="w-3 h-3 mr-1" />
                              Verified
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground text-sm mb-2">{org.description}</p>
                      </div>

                      {selectedOrg === org.id && isLoading ? (
                        <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      )}
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{org.location}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        <span>{org.studentCount} students</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Help Text */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">Don't see your school? Contact support for assistance</p>
        </div>
      </div>
    </div>
  )
}
