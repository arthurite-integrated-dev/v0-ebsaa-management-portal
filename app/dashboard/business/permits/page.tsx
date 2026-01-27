'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Package, Download, Upload, Calendar, AlertCircle } from 'lucide-react'
import { useState } from 'react'

const permits = [
  {
    id: 'PERM-001',
    permitId: 'EBSAA-2024-0001',
    businessName: 'Mama Eze Shop',
    issueDate: '2024-08-20',
    expiryDate: '2025-08-20',
    status: 'active',
    type: 'On-Premise Signage',
    daysLeft: 210,
    location: '45 New Layout, Abakaliki'
  },
  {
    id: 'PERM-002',
    permitId: 'EBSAA-2025-0045',
    businessName: 'ABC Electronics',
    issueDate: '2025-01-15',
    expiryDate: '2026-01-15',
    status: 'active',
    type: 'LED Display Permit',
    daysLeft: 352,
    location: '12 Victory Street, Abakaliki'
  },
  {
    id: 'PERM-003',
    permitId: 'EBSAA-2024-0045',
    businessName: 'Paradise Hair Salon',
    issueDate: '2024-11-25',
    expiryDate: '2025-11-25',
    status: 'active',
    type: 'Wall-mounted Sign Permit',
    daysLeft: 302,
    location: '78 Commercial Avenue, Afikpo'
  },
]

const metrics = [
  { label: 'Active Permits', value: permits.filter(p => p.status === 'active').length },
  { label: 'Expiring Soon (< 60 days)', value: permits.filter(p => p.daysLeft < 60).length },
  { label: 'Total Registered', value: permits.length },
  { label: 'Annual Cost', value: '₦2,400,000' },
]

export default function PermitsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'expiry' | 'issued'>('expiry')

  const filteredPermits = permits
    .filter(permit =>
      permit.businessName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      permit.permitId.toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a, b) => {
      if (sortBy === 'expiry') {
        return new Date(a.expiryDate).getTime() - new Date(b.expiryDate).getTime()
      }
      return new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime()
    })

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Permits</h1>
        <p className="text-muted-foreground mt-2">View and manage all your active signage permits</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="border border-border">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Sort */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Search & Sort</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Search by business name or permit ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
          <div>
            <label className="text-sm font-medium text-foreground">Sort By</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="mt-2 w-full px-3 py-2 border border-input rounded-md bg-background text-foreground"
            >
              <option value="expiry">Expiry Date (Soonest First)</option>
              <option value="issued">Recently Issued</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Permits List */}
      <div className="space-y-4">
        {filteredPermits.length === 0 ? (
          <Card className="border border-border">
            <CardContent className="py-12 text-center">
              <Package className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No permits found</p>
            </CardContent>
          </Card>
        ) : (
          filteredPermits.map(permit => {
            const isExpiringSoon = permit.daysLeft < 60
            
            return (
              <Card key={permit.id} className={`border ${isExpiringSoon ? 'border-yellow-300 bg-yellow-50' : 'border-border'}`}>
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-semibold text-foreground">{permit.businessName}</h3>
                        <Badge className="bg-green-100 text-green-800">{permit.status}</Badge>
                        {isExpiringSoon && (
                          <Badge className="bg-yellow-100 text-yellow-800 gap-1 flex items-center">
                            <AlertCircle className="w-3 h-3" />
                            Expiring Soon
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{permit.location}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4 pt-4 border-t border-border mb-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Permit ID</p>
                      <p className="font-mono text-primary text-sm mt-1">{permit.permitId}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Type</p>
                      <p className="font-semibold text-foreground text-sm mt-1">{permit.type}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Issued</p>
                      <p className="font-semibold text-foreground mt-1">{permit.issueDate}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Expires</p>
                      <p className={`font-bold mt-1 ${isExpiringSoon ? 'text-yellow-600' : 'text-green-600'}`}>
                        {permit.expiryDate}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Days Left</p>
                      <p className={`font-bold text-lg mt-1 ${isExpiringSoon ? 'text-yellow-600' : 'text-green-600'}`}>
                        {permit.daysLeft}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-3 border-t border-border">
                    <Button variant="outline" size="sm" className="gap-2 border-primary text-primary bg-transparent">
                      <Download className="w-4 h-4" />
                      Download Permit
                    </Button>
                    <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                      <Upload className="w-4 h-4" />
                      Upload Document
                    </Button>
                    {isExpiringSoon && (
                      <Button size="sm" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90 ml-auto">
                        <Calendar className="w-4 h-4" />
                        Renew Now
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })
        )}
      </div>

      {/* Info Banner */}
      <Card className="border border-blue-200 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-blue-600" />
            Permit Management Tips
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>• Renew your permit at least 30 days before expiry to maintain compliance</p>
          <p>• Keep digital copies of all permit documents for quick reference</p>
          <p>• Update business information immediately to avoid permit suspension</p>
          <p>• Contact EBSAA support if your permit status changes unexpectedly</p>
        </CardContent>
      </Card>
    </div>
  )
}
