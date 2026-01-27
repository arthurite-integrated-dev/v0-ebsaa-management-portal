'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Calendar, AlertTriangle, CheckCircle, Clock } from 'lucide-react'
import { useState } from 'react'

const renewalData = [
  {
    id: 'INST-001',
    location: 'Vincent Road, Abakaliki',
    type: 'LED Unipole',
    expiryDate: '2025-06-15',
    daysLeft: 140,
    monthlyRate: '₦500,000',
    status: 'scheduled'
  },
  {
    id: 'INST-002',
    location: 'International Market, Abakaliki',
    type: 'Billboard',
    expiryDate: '2025-08-20',
    daysLeft: 206,
    monthlyRate: '₦600,000',
    status: 'scheduled'
  },
  {
    id: 'INST-003',
    location: 'Afikpo Macgregor Junction',
    type: 'Street Pole Banner',
    expiryDate: '2025-05-10',
    daysLeft: 103,
    monthlyRate: '₦350,000',
    status: 'urgent'
  },
  {
    id: 'INST-004',
    location: 'Edda Road Industrial Park',
    type: 'LED Unipole',
    expiryDate: '2025-04-01',
    daysLeft: 65,
    monthlyRate: '₦420,000',
    status: 'warning'
  },
]

const upcomingByMonth = {
  'April 2025': renewalData.filter(r => r.expiryDate.startsWith('2025-04')),
  'May 2025': renewalData.filter(r => r.expiryDate.startsWith('2025-05')),
  'June 2025': renewalData.filter(r => r.expiryDate.startsWith('2025-06')),
  'August 2025': renewalData.filter(r => r.expiryDate.startsWith('2025-08')),
}

const metrics = [
  { label: 'Total Renewals Due', value: '4', icon: Calendar },
  { label: 'Urgent (< 60 days)', value: '1', icon: AlertTriangle, color: 'text-red-600' },
  { label: 'Warning (60-90 days)', value: '1', icon: Clock, color: 'text-yellow-600' },
  { label: 'Scheduled', value: '2', icon: CheckCircle, color: 'text-green-600' },
]

const statusConfig = {
  urgent: { color: 'bg-red-100 text-red-800', label: 'URGENT - Renew Soon!' },
  warning: { color: 'bg-yellow-100 text-yellow-800', label: 'Due Within 90 Days' },
  scheduled: { color: 'bg-blue-100 text-blue-800', label: 'Scheduled' },
}

export default function RenewalCalendarPage() {
  const [expandedMonth, setExpandedMonth] = useState<string | null>('April 2025')

  const totalRevenue = renewalData.reduce((sum, item) => {
    return sum + parseInt(item.monthlyRate.replace(/[^\d]/g, ''))
  }, 0)

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Renewal Calendar</h1>
        <p className="text-muted-foreground mt-2">Track upcoming permit renewals and plan ahead</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const IconComponent = metric.icon
          return (
            <Card key={index} className="border border-border">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
                    <p className={`text-2xl font-bold ${metric.color || 'text-foreground'}`}>{metric.value}</p>
                  </div>
                  <div className="p-2 rounded-lg bg-gray-100">
                    <IconComponent className={`w-5 h-5 ${metric.color || 'text-primary'}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Revenue Projection */}
      <Card className="border border-border bg-gradient-to-br from-primary/5 to-accent/5">
        <CardHeader>
          <CardTitle>Annual Renewal Revenue</CardTitle>
          <CardDescription>Projected monthly revenue from all renewals</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold text-primary">₦{(totalRevenue / 1_000_000).toFixed(1)}M</span>
            <span className="text-muted-foreground">per month across all sites</span>
          </div>
        </CardContent>
      </Card>

      {/* Timeline by Month */}
      <div className="space-y-4">
        {Object.entries(upcomingByMonth).map(([month, items]) => {
          if (items.length === 0) return null
          
          const isExpanded = expandedMonth === month
          const hasUrgent = items.some(item => item.status === 'urgent')
          
          return (
            <Card key={month} className={`border ${hasUrgent ? 'border-red-300 bg-red-50' : 'border-border'}`}>
              <div
                onClick={() => setExpandedMonth(isExpanded ? null : month)}
                className="cursor-pointer"
              >
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <CardTitle>{month}</CardTitle>
                        <p className="text-sm text-muted-foreground mt-1">{items.length} renewal{items.length > 1 ? 's' : ''}</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      {isExpanded ? '−' : '+'}
                    </Button>
                  </div>
                </CardHeader>
              </div>

              {isExpanded && (
                <CardContent className="space-y-3 border-t border-border pt-4">
                  {items.map((renewal) => {
                    const config = statusConfig[renewal.status as keyof typeof statusConfig]
                    return (
                      <div key={renewal.id} className="p-4 border border-border rounded-lg hover:bg-secondary/50 transition">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex-1">
                            <h4 className="font-semibold text-foreground">{renewal.location}</h4>
                            <p className="text-sm text-muted-foreground mt-1">{renewal.type}</p>
                          </div>
                          <Badge className={config.color}>{config.label}</Badge>
                        </div>

                        <div className="grid grid-cols-3 md:grid-cols-4 gap-4 text-sm pt-3 border-t border-border">
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Expires</p>
                            <p className="font-semibold text-foreground mt-1">{renewal.expiryDate}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Days Left</p>
                            <p className={`font-bold mt-1 ${
                              renewal.daysLeft < 60 ? 'text-red-600' : 
                              renewal.daysLeft < 90 ? 'text-yellow-600' : 
                              'text-green-600'
                            }`}>
                              {renewal.daysLeft} days
                            </p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Monthly Rate</p>
                            <p className="font-semibold text-primary mt-1">{renewal.monthlyRate}</p>
                          </div>
                          <div>
                            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                              Renew Now
                            </Button>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>

      {/* Tips Card */}
      <Card className="border border-border bg-blue-50">
        <CardHeader>
          <CardTitle className="text-base">Renewal Tips</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>• Renew permits at least 30 days before expiry to avoid service interruptions</p>
          <p>• Bulk renewals are processed faster - consider bundling multiple locations</p>
          <p>• Early renewals may be eligible for promotional discounts</p>
          <p>• Keep documentation updated to expedite renewal approvals</p>
        </CardContent>
      </Card>
    </div>
  )
}
