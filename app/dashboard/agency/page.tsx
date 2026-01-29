'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Package, MapPin, FileText, TrendingUp, AlertCircle, Clock } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'

const installations = [
  {
    id: 'INST-001',
    location: 'Vincent Road, Abakaliki',
    type: 'LED Unipole',
    status: 'active',
    revenue: '₦500,000',
    expiryDate: '2025-06-15',
    impressions: '125,000/month'
  },
  {
    id: 'INST-002',
    location: 'International Market, Abakaliki',
    type: 'Billboard',
    status: 'active',
    revenue: '₦600,000',
    expiryDate: '2025-08-20',
    impressions: '150,000/month'
  },
]

const marketplaceListings = [
  {
    id: 'MP-001',
    location: 'Afikpo Main Market',
    type: 'Billboard',
    status: 'available',
    monthlyRate: '₦450,000',
    size: '8m x 4m',
    traffic: 'High'
  },
  {
    id: 'MP-002',
    location: 'Edda Road Junction',
    type: 'LED Unipole',
    status: 'available',
    monthlyRate: '₦380,000',
    size: '3m x 3m',
    traffic: 'Medium'
  },
]

const applications = [
  {
    id: 'APP-001',
    date: '2025-01-20',
    location: 'Abakaliki Main Street',
    type: 'Street Banner',
    status: 'pending',
    submittedDate: '2025-01-20'
  },
  {
    id: 'APP-002',
    date: '2025-01-15',
    location: 'Afikpo Market Road',
    type: 'Billboard',
    status: 'approved',
    submittedDate: '2025-01-10'
  },
]

const upcomingRenewals = [
  {
    id: 'INST-001',
    location: 'Vincent Road, Abakaliki',
    type: 'LED Unipole',
    expiryDate: '2025-06-15',
    daysLeft: 140
  },
  {
    id: 'INST-002',
    location: 'International Market, Abakaliki',
    type: 'Billboard',
    expiryDate: '2025-08-20',
    daysLeft: 206
  },
]

const metrics = [
  {
    icon: Package,
    label: 'Active Installations',
    value: '2',
    change: 'Operating normally'
  },
  {
    icon: MapPin,
    label: 'Available Sites',
    value: '8',
    change: 'In marketplace'
  },
  {
    icon: FileText,
    label: 'Pending Applications',
    value: '1',
    change: 'Awaiting approval'
  },
  {
    icon: TrendingUp,
    label: 'Monthly Revenue',
    value: '₦1,100,000',
    change: 'From active sites'
  },
]

export default function AgencyDashboard() {
  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Agency Portal</h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">Manage your signage installations, find new sites, and track permits</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const IconComponent = metric.icon
          return (
            <Card key={index} className="border border-border">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1">{metric.label}</p>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">{metric.value}</p>
                    <p className="text-xs text-muted-foreground mt-2">{metric.change}</p>
                  </div>
                  <div className="p-2 sm:p-3 rounded-lg bg-amber-50 flex-shrink-0">
                    <IconComponent className="w-5 sm:w-6 h-5 sm:h-6 text-amber-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Tabs Section */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="text-xl sm:text-2xl">Management Hub</CardTitle>
          <CardDescription className="text-xs sm:text-sm">View your installations, browse the marketplace, and manage applications</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="installations" className="w-full">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 gap-2">
              <TabsTrigger value="installations">My Installations</TabsTrigger>
              <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
              <TabsTrigger value="applications">Applications</TabsTrigger>
            </TabsList>

            {/* My Installations */}
            <TabsContent value="installations" className="space-y-4 mt-6">
              {installations.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No active installations
                </div>
              ) : (
                <div className="space-y-4">
                  {installations.map((inst) => (
                    <div key={inst.id} className="p-4 border border-border rounded-lg hover:bg-secondary/50 transition">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold text-foreground">{inst.location}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{inst.type}</p>
                        </div>
                        <Badge className="bg-green-100 text-green-800">Active</Badge>
                      </div>
                      <div className="grid grid-cols-3 gap-4 text-sm">
                        <div>
                          <p className="text-muted-foreground">Monthly Revenue</p>
                          <p className="font-semibold text-primary">{inst.revenue}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Expiry Date</p>
                          <p className="font-semibold text-foreground">{inst.expiryDate}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Monthly Impressions</p>
                          <p className="font-semibold text-foreground">{inst.impressions}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </TabsContent>

            {/* Marketplace */}
            <TabsContent value="marketplace" className="space-y-4 mt-6">
              <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                Request New Site
              </Button>
              <div className="space-y-4">
                {marketplaceListings.map((listing) => (
                  <div key={listing.id} className="p-4 border border-border rounded-lg hover:bg-secondary/50 transition">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground">{listing.location}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{listing.type} • {listing.size}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Available</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-muted-foreground">Monthly Rate</p>
                        <p className="font-semibold text-primary">{listing.monthlyRate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Traffic Volume</p>
                        <p className="font-semibold text-foreground">{listing.traffic}</p>
                      </div>
                    </div>
                    <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent">
                      Apply Now
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Applications */}
            <TabsContent value="applications" className="space-y-4 mt-6">
              <div className="space-y-4">
                {applications.map((app) => (
                  <div key={app.id} className="p-4 border border-border rounded-lg hover:bg-secondary/50 transition">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground">{app.location}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{app.type}</p>
                      </div>
                      <Badge className={app.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                        {app.status === 'approved' ? 'Approved' : 'Pending'}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">Submitted: {app.submittedDate}</p>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Renewal Calendar */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-5 h-5 text-amber-600" />
            Renewal Calendar
          </CardTitle>
          <CardDescription>Upcoming permit renewals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {upcomingRenewals.map((renewal) => (
              <div key={renewal.id} className="p-4 border border-border rounded-lg">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-foreground">{renewal.location}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{renewal.type}</p>
                  </div>
                  <Badge className={renewal.daysLeft < 60 ? 'bg-red-100 text-red-800' : 'bg-blue-100 text-blue-800'}>
                    {renewal.daysLeft} days
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">Expires: {renewal.expiryDate}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
