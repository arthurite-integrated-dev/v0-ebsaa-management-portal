'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Package, MapPin, TrendingUp, Calendar, Edit2, Trash2 } from 'lucide-react'
import { useState } from 'react'

const installations = [
  {
    id: 'INST-001',
    location: 'Vincent Road, Abakaliki',
    type: 'LED Unipole',
    status: 'active',
    revenue: '₦500,000',
    expiryDate: '2025-06-15',
    impressions: '125,000/month',
    startDate: '2024-06-15',
    owner: 'EBSAA Government'
  },
  {
    id: 'INST-002',
    location: 'International Market, Abakaliki',
    type: 'Billboard',
    status: 'active',
    revenue: '₦600,000',
    expiryDate: '2025-08-20',
    impressions: '150,000/month',
    startDate: '2024-08-20',
    owner: 'EBSAA Government'
  },
  {
    id: 'INST-003',
    location: 'Afikpo Macgregor Junction',
    type: 'Street Pole Banner',
    status: 'active',
    revenue: '₦350,000',
    expiryDate: '2025-05-10',
    impressions: '95,000/month',
    startDate: '2024-05-10',
    owner: 'EBSAA Government'
  },
]

const metrics = [
  { icon: Package, label: 'Total Installations', value: '3', color: 'bg-blue-50' },
  { icon: MapPin, label: 'Active Sites', value: '3', color: 'bg-green-50' },
  { icon: TrendingUp, label: 'Monthly Revenue', value: '₦1,450,000', color: 'bg-amber-50' },
  { icon: Calendar, label: 'Avg. Expiry', value: '150 days', color: 'bg-purple-50' },
]

export default function InstallationsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'expiring' | 'expired'>('all')

  const filteredInstallations = installations.filter(inst => {
    const matchesSearch = inst.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         inst.type.toLowerCase().includes(searchTerm.toLowerCase())
    
    if (filterStatus === 'all') return matchesSearch
    if (filterStatus === 'active') return matchesSearch && inst.status === 'active'
    
    return matchesSearch
  })

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">My Installations</h1>
        <p className="text-muted-foreground mt-2">Manage all your active signage installations and view performance metrics</p>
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
            {(['all', 'active', 'expiring', 'expired'] as const).map(status => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                className="capitalize"
              >
                {status === 'all' ? 'All Installations' : status}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Installations List */}
      <div className="space-y-4">
        {filteredInstallations.length === 0 ? (
          <Card className="border border-border">
            <CardContent className="py-12 text-center">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No installations found</p>
            </CardContent>
          </Card>
        ) : (
          filteredInstallations.map(inst => (
            <Card key={inst.id} className="border border-border hover:shadow-md transition">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{inst.location}</h3>
                      <Badge className="bg-green-100 text-green-800">{inst.status}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{inst.type} • Started: {inst.startDate}</p>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Edit2 className="w-4 h-4" />
                      Edit
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2 text-red-600 bg-transparent">
                      <Trash2 className="w-4 h-4" />
                      Remove
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-border">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Monthly Revenue</p>
                    <p className="font-bold text-primary text-lg mt-1">{inst.revenue}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Monthly Impressions</p>
                    <p className="font-semibold text-foreground mt-1">{inst.impressions}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Expiry Date</p>
                    <p className="font-semibold text-foreground mt-1">{inst.expiryDate}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Days Remaining</p>
                    <p className="font-semibold text-foreground mt-1">140 days</p>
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
