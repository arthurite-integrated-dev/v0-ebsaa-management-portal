'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Zap, MapPin, Users, TrendingUp } from 'lucide-react'
import { useState } from 'react'

const marketplaceListings = [
  {
    id: 'MP-001',
    location: 'Afikpo Main Market',
    type: 'Billboard',
    status: 'available',
    monthlyRate: '₦450,000',
    size: '8m x 4m',
    traffic: 'High',
    visibility: 'Excellent',
    demographic: 'Mixed - Commercial Hub',
    applications: 2
  },
  {
    id: 'MP-002',
    location: 'Edda Road Junction',
    type: 'LED Unipole',
    status: 'available',
    monthlyRate: '₦380,000',
    size: '3m x 3m',
    traffic: 'Medium',
    visibility: 'Good',
    demographic: 'Commuters & Residents',
    applications: 1
  },
  {
    id: 'MP-003',
    location: 'Presidency Road, Abakaliki',
    type: 'Street Pole Banner',
    status: 'available',
    monthlyRate: '₦200,000',
    size: '2m x 1.5m',
    traffic: 'Medium-High',
    visibility: 'Good',
    demographic: 'Office Workers',
    applications: 0
  },
  {
    id: 'MP-004',
    location: 'EBSU Gate Entrance',
    type: 'Gantry Sign',
    status: 'reserved',
    monthlyRate: '₦550,000',
    size: '5m x 3m',
    traffic: 'Very High',
    visibility: 'Excellent',
    demographic: 'Students & Visitors',
    applications: 5
  },
]

const metrics = [
  { icon: Zap, label: 'Available Sites', value: '3', color: 'bg-green-50' },
  { icon: MapPin, label: 'Total Listings', value: '4', color: 'bg-blue-50' },
  { icon: Users, label: 'Pending Applications', value: '3', color: 'bg-amber-50' },
  { icon: TrendingUp, label: 'Avg Monthly Rate', value: '₦395,000', color: 'bg-purple-50' },
]

export default function MarketplacePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'available' | 'reserved'>('all')
  const [sortBy, setSortBy] = useState<'rate-low' | 'rate-high' | 'traffic'>('traffic')

  const filteredListings = marketplaceListings
    .filter(listing => {
      const matchesSearch = listing.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           listing.type.toLowerCase().includes(searchTerm.toLowerCase())
      if (filterStatus === 'all') return matchesSearch
      return matchesSearch && listing.status === filterStatus
    })
    .sort((a, b) => {
      if (sortBy === 'rate-low') {
        return parseInt(a.monthlyRate.replace(/[^\d]/g, '')) - parseInt(b.monthlyRate.replace(/[^\d]/g, ''))
      }
      if (sortBy === 'rate-high') {
        return parseInt(b.monthlyRate.replace(/[^\d]/g, '')) - parseInt(a.monthlyRate.replace(/[^\d]/g, ''))
      }
      return 0
    })

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Marketplace</h1>
        <p className="text-muted-foreground mt-2">Browse available signage locations and apply for installations</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const IconComponent = metric.icon
          return (
            <Card key={index} className="border border-border">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                    <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                  </div>
                  <div className={`p-3 rounded-lg ${metric.color}`}>
                    <IconComponent className="w-6 h-6 text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Search and Filter */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Search & Filter</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Search by location or type..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
          <div className="flex gap-2 flex-wrap">
            {(['all', 'available', 'reserved'] as const).map(status => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                className="capitalize"
              >
                {status === 'all' ? 'All' : status}
              </Button>
            ))}
          </div>
          <div>
            <label className="text-sm font-medium text-foreground">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="mt-2 w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
            >
              <option value="traffic">High Traffic (Recommended)</option>
              <option value="rate-low">Price: Low to High</option>
              <option value="rate-high">Price: High to Low</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Marketplace Listings */}
      <div className="space-y-4">
        {filteredListings.length === 0 ? (
          <Card className="border border-border">
            <CardContent className="py-12 text-center">
              <Zap className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No listings match your criteria</p>
            </CardContent>
          </Card>
        ) : (
          filteredListings.map(listing => (
            <Card key={listing.id} className="border border-border hover:shadow-md transition">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{listing.location}</h3>
                      <Badge className={listing.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                        {listing.status === 'available' ? 'Available' : 'Reserved'}
                      </Badge>
                      {listing.applications > 0 && (
                        <Badge variant="outline" className="border-amber-300 text-amber-700">
                          {listing.applications} Application{listing.applications > 1 ? 's' : ''}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{listing.type} • {listing.size}</p>
                  </div>
                  {listing.status === 'available' && (
                    <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                      Apply Now
                    </Button>
                  )}
                  {listing.status === 'reserved' && (
                    <Button variant="outline" disabled>
                      Reserved
                    </Button>
                  )}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Monthly Rate</p>
                    <p className="font-bold text-primary text-lg mt-1">{listing.monthlyRate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Traffic Volume</p>
                    <p className="font-semibold text-foreground mt-1">{listing.traffic}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Visibility</p>
                    <p className="font-semibold text-foreground mt-1">{listing.visibility}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Target Demographic</p>
                    <p className="font-semibold text-foreground text-sm mt-1">{listing.demographic}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
