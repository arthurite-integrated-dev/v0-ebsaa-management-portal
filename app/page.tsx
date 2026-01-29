'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Building2, Store, Shield } from 'lucide-react'
import Link from 'next/link'

export default function Home() {
  const [selectedRole, setSelectedRole] = useState<string | null>(null)

  const roles = [
    {
      id: 'admin',
      title: 'Government Official',
      description: 'Manage permits, revenue, compliance, and infrastructure for Ebonyi State',
      icon: Shield,
      color: 'from-green-600 to-green-700',
      textColor: 'text-green-700',
    },
    {
      id: 'agency',
      title: 'Advertising Agency',
      description: 'Apply for billboard sites, manage permits, and track installations',
      icon: Building2,
      color: 'from-amber-500 to-amber-600',
      textColor: 'text-amber-600',
    },
    {
      id: 'business',
      title: 'Business Owner',
      description: 'Register in-premise signage, manage permits, and track compliance',
      icon: Store,
      color: 'from-slate-600 to-slate-700',
      textColor: 'text-slate-700',
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">EB</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">EBSAA Portal</h1>
              <p className="text-sm text-muted-foreground">Salt of the Nation</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-16">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mb-3 sm:mb-4">Ebonyi State Signage & Advertisement Agency</h2>
          <p className="text-base sm:text-lg lg:text-xl text-muted-foreground">Select your role to get started</p>
        </div>

        {/* Role Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {roles.map((role) => {
            const IconComponent = role.icon
            return (
              <Card
                key={role.id}
                className={`cursor-pointer transition-all hover:shadow-lg ${
                  selectedRole === role.id ? 'ring-2 ring-primary' : ''
                }`}
                onClick={() => setSelectedRole(role.id)}
              >
                <CardHeader>
                  <div className={`w-12 sm:w-14 h-12 sm:h-14 rounded-lg bg-gradient-to-br ${role.color} flex items-center justify-center mb-4`}>
                    <IconComponent className="w-6 sm:w-7 h-6 sm:h-7 text-white" />
                  </div>
                  <CardTitle className={`${role.textColor} text-lg sm:text-xl`}>{role.title}</CardTitle>
                  <CardDescription className="text-xs sm:text-sm">{role.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    asChild
                    className={`w-full ${role.id === selectedRole ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'}`}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <Link href={`/dashboard/${role.id}`}>
                      Access Dashboard
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Info Section */}
        <Card className="bg-card border border-border">
          <CardHeader>
            <CardTitle className="text-xl sm:text-2xl">About EBSAA</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm sm:text-base text-foreground">
              The Ebonyi State Signage and Advertisement Agency (EBSAA) is committed to promoting aesthetic excellence while regulating outdoor advertising and signage throughout the state.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
              <div className="p-3 sm:p-4 bg-secondary rounded-lg">
                <h4 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Government Oversight</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">Comprehensive monitoring and revenue management</p>
              </div>
              <div className="p-3 sm:p-4 bg-secondary rounded-lg">
                <h4 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Advertiser Support</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">Easy permit applications and marketplace access</p>
              </div>
              <div className="p-3 sm:p-4 bg-secondary rounded-lg">
                <h4 className="font-semibold text-foreground mb-2 text-sm sm:text-base">Business Compliance</h4>
                <p className="text-xs sm:text-sm text-muted-foreground">Simple registration and digital permits</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-muted-foreground">
            EBSAA - Promoting Aesthetic Excellence in the Salt of the Nation
          </p>
        </div>
      </footer>
    </div>
  )
}
