'use client'

import { useState } from 'react'
import { FileText, Search, Filter, Check, X, Eye, Clock, CheckCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

const permitRequests = [
  {
    id: 'PRM-2025-001',
    date: '2025-01-20',
    applicant: 'Paxo AdServices',
    type: 'Billboard Installation',
    location: 'Vincent Road, Abakaliki',
    amount: '₦45,000',
    status: 'Pending',
    documents: 'Complete',
    priority: 'High',
  },
  {
    id: 'PRM-2025-002',
    date: '2025-01-19',
    applicant: 'TrendAds Nigeria',
    type: 'Permit Renewal',
    location: 'Presidency Road, Abakaliki',
    amount: '₦65,000',
    status: 'Under Review',
    documents: 'Complete',
    priority: 'Medium',
  },
  {
    id: 'PRM-2025-003',
    date: '2025-01-18',
    applicant: 'Emeka\'s General Store',
    type: 'In-Premise Signage',
    location: 'Abakaliki Main Market',
    amount: '₦25,000',
    status: 'Pending',
    documents: 'Incomplete',
    priority: 'Low',
  },
  {
    id: 'PRM-2025-004',
    date: '2025-01-17',
    applicant: 'Metro Brands',
    type: 'Mobile Branding',
    location: 'Afikpo CBD',
    amount: '₦85,000',
    status: 'Under Review',
    documents: 'Complete',
    priority: 'High',
  },
  {
    id: 'PRM-2025-005',
    date: '2025-01-16',
    applicant: 'Premier Ads',
    type: 'Temporary Billboard',
    location: 'Event Center, Edda',
    amount: '₦35,000',
    status: 'Approved',
    documents: 'Complete',
    priority: 'Medium',
  },
  {
    id: 'PRM-2025-006',
    date: '2025-01-15',
    applicant: 'Shop Express',
    type: 'In-Premise Signage',
    location: 'Edda Business District',
    amount: '₦20,000',
    status: 'Pending',
    documents: 'Complete',
    priority: 'Low',
  },
  {
    id: 'PRM-2025-007',
    date: '2025-01-14',
    applicant: 'Chioma Udeze',
    type: 'Street Furniture',
    location: 'Abakaliki Shopping Mall',
    amount: '₦55,000',
    status: 'Rejected',
    documents: 'Incomplete',
    priority: 'Medium',
  },
  {
    id: 'PRM-2025-008',
    date: '2025-01-13',
    applicant: 'TrendAds Nigeria',
    type: 'Development Board',
    location: 'Construction Site - Abakaliki',
    amount: '₦75,000',
    status: 'Under Review',
    documents: 'Complete',
    priority: 'High',
  },
]

const statusColors = {
  Pending: 'bg-yellow-100 text-yellow-800',
  'Under Review': 'bg-blue-100 text-blue-800',
  Approved: 'bg-green-100 text-green-800',
  Rejected: 'bg-red-100 text-red-800',
}

const priorityColors = {
  High: 'border-red-300 bg-red-50',
  Medium: 'border-yellow-300 bg-yellow-50',
  Low: 'border-blue-300 bg-blue-50',
}

const documentColors = {
  Complete: 'text-green-600',
  Incomplete: 'text-red-600',
}

export default function PermitRequestsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterType, setFilterType] = useState('All')

  const filteredRequests = permitRequests.filter((request) => {
    const matchesSearch =
      request.applicant.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.location.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'All' || request.status === filterStatus
    const matchesType = filterType === 'All' || request.type === filterType
    return matchesSearch && matchesStatus && matchesType
  })

  const stats = {
    total: permitRequests.length,
    pending: permitRequests.filter((r) => r.status === 'Pending').length,
    underReview: permitRequests.filter((r) => r.status === 'Under Review').length,
    approved: permitRequests.filter((r) => r.status === 'Approved').length,
  }

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <FileText className="w-8 h-8 text-accent" />
            Permit Requests
          </h1>
          <p className="text-muted-foreground mt-2">Review and approve new permit applications</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">Export Report</Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Total Requests</p>
            <p className="text-3xl font-bold text-foreground mt-2">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-yellow-200">
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Pending</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.pending}</p>
          </CardContent>
        </Card>
        <Card className="border-blue-200">
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Under Review</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats.underReview}</p>
          </CardContent>
        </Card>
        <Card className="border-green-200">
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Approved</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats.approved}</p>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardHeader>
          <CardTitle>Filter & Search</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by applicant, request ID, or location..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              >
                <option>All Status</option>
                <option>Pending</option>
                <option>Under Review</option>
                <option>Approved</option>
                <option>Rejected</option>
              </select>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              >
                <option>All Types</option>
                <option>Billboard Installation</option>
                <option>Permit Renewal</option>
                <option>In-Premise Signage</option>
                <option>Mobile Branding</option>
                <option>Temporary Billboard</option>
                <option>Street Furniture</option>
                <option>Development Board</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="pt-6">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted">
                  <TableHead>Request ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Applicant</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Documents</TableHead>
                  <TableHead>Priority</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredRequests.map((request) => (
                  <TableRow key={request.id} className={`border-l-4 ${priorityColors[request.priority as keyof typeof priorityColors].replace('border-', 'border-l-')}`}>
                    <TableCell className="font-mono text-xs text-accent font-semibold">{request.id}</TableCell>
                    <TableCell className="text-sm">{request.date}</TableCell>
                    <TableCell className="font-medium">{request.applicant}</TableCell>
                    <TableCell className="text-sm">{request.type}</TableCell>
                    <TableCell className="text-sm">{request.location}</TableCell>
                    <TableCell className="font-semibold text-accent">{request.amount}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[request.status as keyof typeof statusColors]}`}>
                        {request.status}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`text-xs font-semibold ${documentColors[request.documents as keyof typeof documentColors]}`}>
                        {request.documents}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded text-xs font-semibold ${
                        request.priority === 'High'
                          ? 'bg-red-100 text-red-800'
                          : request.priority === 'Medium'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-blue-100 text-blue-800'
                      }`}>
                        {request.priority}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-1 justify-end">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="w-4 h-4" />
                        </Button>
                        {(request.status === 'Pending' || request.status === 'Under Review') && (
                          <>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-green-600 hover:bg-green-50">
                              <Check className="w-4 h-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive hover:bg-red-50">
                              <X className="w-4 h-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
