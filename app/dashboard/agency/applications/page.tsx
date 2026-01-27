'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { FileText, Clock, CheckCircle, XCircle, Eye } from 'lucide-react'
import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

const applications = [
  {
    id: 'APP-001',
    location: 'Abakaliki Main Street',
    type: 'Street Banner',
    status: 'pending',
    submittedDate: '2025-01-20',
    daysWaiting: 7,
    amount: '₦200,000',
    details: 'High-visibility location, estimated 100K monthly impressions'
  },
  {
    id: 'APP-002',
    location: 'Afikpo Market Road',
    type: 'Billboard',
    status: 'approved',
    submittedDate: '2025-01-10',
    daysWaiting: 17,
    amount: '₦450,000',
    approvalDate: '2025-01-17',
    details: 'Prime commercial location in busy market area'
  },
  {
    id: 'APP-003',
    location: 'Edda Road Industrial Park',
    type: 'LED Unipole',
    status: 'under-review',
    submittedDate: '2025-01-15',
    daysWaiting: 12,
    amount: '₦380,000',
    details: 'Modern LED installation, high traffic corridor'
  },
  {
    id: 'APP-004',
    location: 'EBSU Campus Area',
    type: 'Gantry Sign',
    status: 'rejected',
    submittedDate: '2025-01-05',
    daysWaiting: 22,
    amount: '₦550,000',
    rejectionReason: 'Campus guidelines do not permit gantry installations',
    details: 'Large format installation for academic institution'
  },
]

const metrics = [
  { label: 'Total Applications', value: '4', pending: '1' },
  { label: 'Approved', value: '1', color: 'text-green-600' },
  { label: 'Under Review', value: '1', color: 'text-blue-600' },
  { label: 'Rejected', value: '1', color: 'text-red-600' },
]

const statusConfig = {
  pending: { color: 'bg-yellow-100 text-yellow-800', icon: Clock },
  'under-review': { color: 'bg-blue-100 text-blue-800', icon: Clock },
  approved: { color: 'bg-green-100 text-green-800', icon: CheckCircle },
  rejected: { color: 'bg-red-100 text-red-800', icon: XCircle },
}

export default function ApplicationsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'pending' | 'under-review' | 'approved' | 'rejected'>('all')
  const [selectedApp, setSelectedApp] = useState<typeof applications[0] | null>(null)

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.location.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         app.type.toLowerCase().includes(searchTerm.toLowerCase())
    if (filterStatus === 'all') return matchesSearch
    return matchesSearch && app.status === filterStatus
  })

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Applications</h1>
        <p className="text-muted-foreground mt-2">Track your permit applications and their approval status</p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="border border-border">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
              <div className="flex items-baseline gap-2">
                <p className="text-2xl font-bold text-foreground">{metric.value}</p>
                {metric.pending && <span className="text-xs text-yellow-600">({metric.pending} pending)</span>}
              </div>
            </CardContent>
          </Card>
        ))}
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
            {(['all', 'pending', 'under-review', 'approved', 'rejected'] as const).map(status => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                className="capitalize"
              >
                {status === 'all' ? 'All' : status === 'under-review' ? 'Under Review' : status}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Applications List */}
      <div className="space-y-4">
        {filteredApplications.length === 0 ? (
          <Card className="border border-border">
            <CardContent className="py-12 text-center">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No applications found</p>
            </CardContent>
          </Card>
        ) : (
          filteredApplications.map(app => {
            const config = statusConfig[app.status as keyof typeof statusConfig]
            const StatusIcon = config.icon
            
            return (
              <Dialog key={app.id}>
                <Card className="border border-border hover:shadow-md transition cursor-pointer">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <h3 className="text-lg font-semibold text-foreground">{app.location}</h3>
                          <Badge className={config.color}>
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {app.status === 'under-review' ? 'Under Review' : app.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{app.type}</p>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-3 border-t border-border">
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Amount</p>
                            <p className="font-bold text-primary mt-1">{app.amount}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Submitted</p>
                            <p className="font-semibold text-foreground text-sm mt-1">{app.submittedDate}</p>
                          </div>
                          <div>
                            <p className="text-xs text-muted-foreground uppercase">Days Waiting</p>
                            <p className="font-semibold text-foreground mt-1">{app.daysWaiting} days</p>
                          </div>
                          {app.approvalDate && (
                            <div>
                              <p className="text-xs text-muted-foreground uppercase">Approved</p>
                              <p className="font-semibold text-green-600 text-sm mt-1">{app.approvalDate}</p>
                            </div>
                          )}
                          {app.rejectionReason && (
                            <div className="md:col-span-4">
                              <p className="text-xs text-muted-foreground uppercase">Rejection Reason</p>
                              <p className="font-semibold text-red-600 text-sm mt-1">{app.rejectionReason}</p>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                          <Eye className="w-4 h-4" />
                          Details
                        </Button>
                      </DialogTrigger>
                    </div>
                  </CardContent>
                </Card>

                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Application Details</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Location</p>
                      <p className="font-semibold text-foreground mt-1">{app.location}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Type</p>
                      <p className="font-semibold text-foreground mt-1">{app.type}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Amount</p>
                      <p className="font-semibold text-primary text-lg mt-1">{app.amount}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Status</p>
                      <Badge className={`${config.color} mt-1`}>
                        {app.status === 'under-review' ? 'Under Review' : app.status}
                      </Badge>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground uppercase">Description</p>
                      <p className="text-foreground mt-1">{app.details}</p>
                    </div>
                    <div className="pt-4 border-t border-border">
                      <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                        Download Application
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            )
          })
        )}
      </div>
    </div>
  )
}
