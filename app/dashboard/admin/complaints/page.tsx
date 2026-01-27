'use client'

import { useState } from 'react'
import { AlertCircle, Search, Filter, CheckCircle, Clock, AlertTriangle, Eye, Download } from 'lucide-react'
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

const complaints = [
  {
    id: 'CMP-001',
    date: '2025-01-20',
    location: 'Vincent Road, Abakaliki',
    type: 'Damaged Billboard',
    severity: 'High',
    status: 'Resolved',
    reporter: 'Anonymous',
    description: 'Large portion of billboard face torn by wind damage',
  },
  {
    id: 'CMP-002',
    date: '2025-01-18',
    location: 'Presidency Road, Abakaliki',
    type: 'Illegal Advertising',
    severity: 'Medium',
    status: 'In Progress',
    reporter: 'Ministry of Commerce',
    description: 'Unregistered advertisement materials on public structure',
  },
  {
    id: 'CMP-003',
    date: '2025-01-15',
    location: 'International Market, Abakaliki',
    type: 'Safety Hazard',
    severity: 'High',
    status: 'Pending',
    reporter: 'Public Safety Officer',
    description: 'Billboard structure appears unstable, pose danger to public',
  },
  {
    id: 'CMP-004',
    date: '2025-01-12',
    location: 'EBSU Gate, Abakaliki',
    type: 'Obstructed View',
    severity: 'Low',
    status: 'Resolved',
    reporter: 'Anonymous',
    description: 'Billboard obstructing traffic signal visibility',
  },
  {
    id: 'CMP-005',
    date: '2025-01-10',
    location: 'Afikpo Macgregor Junction',
    type: 'Illegal Advertising',
    severity: 'Medium',
    status: 'In Progress',
    reporter: 'Traffic Authority',
    description: 'Promotional materials violating size regulations',
  },
  {
    id: 'CMP-006',
    date: '2025-01-08',
    location: 'Edda Market Square',
    type: 'Maintenance Issue',
    severity: 'Low',
    status: 'Resolved',
    reporter: 'Anonymous',
    description: 'Rust and corrosion on billboard support structure',
  },
  {
    id: 'CMP-007',
    date: '2025-01-05',
    location: 'Afikpo Main Street',
    type: 'Damaged Billboard',
    severity: 'High',
    status: 'Pending',
    reporter: 'Public',
    description: 'Billboard light fixtures not functioning',
  },
  {
    id: 'CMP-008',
    date: '2025-01-02',
    location: 'Edda Bye-Pass',
    type: 'Expired Permit',
    severity: 'Medium',
    status: 'In Progress',
    reporter: 'EBSAA Officers',
    description: 'Advertisement permit expired, not renewed',
  },
]

const severityColors = {
  High: 'bg-red-100 text-red-800',
  Medium: 'bg-yellow-100 text-yellow-800',
  Low: 'bg-blue-100 text-blue-800',
}

const statusIcons = {
  Pending: { icon: AlertTriangle, color: 'text-red-600' },
  'In Progress': { icon: Clock, color: 'text-yellow-600' },
  Resolved: { icon: CheckCircle, color: 'text-green-600' },
}

export default function ComplaintsPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [filterSeverity, setFilterSeverity] = useState('All')

  const filteredComplaints = complaints.filter((complaint) => {
    const matchesSearch =
      complaint.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      complaint.reporter.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'All' || complaint.status === filterStatus
    const matchesSeverity = filterSeverity === 'All' || complaint.severity === filterSeverity
    return matchesSearch && matchesStatus && matchesSeverity
  })

  const stats = {
    total: complaints.length,
    pending: complaints.filter((c) => c.status === 'Pending').length,
    inProgress: complaints.filter((c) => c.status === 'In Progress').length,
    resolved: complaints.filter((c) => c.status === 'Resolved').length,
  }

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <AlertCircle className="w-8 h-8 text-destructive" />
          Complaints & Reports
        </h1>
        <p className="text-muted-foreground mt-2">Track and manage public complaints and incident reports</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Total Complaints</p>
            <p className="text-3xl font-bold text-foreground mt-2">{stats.total}</p>
          </CardContent>
        </Card>
        <Card className="border-red-200">
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Pending</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{stats.pending}</p>
          </CardContent>
        </Card>
        <Card className="border-yellow-200">
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">In Progress</p>
            <p className="text-3xl font-bold text-yellow-600 mt-2">{stats.inProgress}</p>
          </CardContent>
        </Card>
        <Card className="border-green-200">
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Resolved</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{stats.resolved}</p>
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
                  placeholder="Search by location, ID, or reporter..."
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
                <option>In Progress</option>
                <option>Resolved</option>
              </select>
              <select
                value={filterSeverity}
                onChange={(e) => setFilterSeverity(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              >
                <option>All Severity</option>
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <Button variant="outline" size="icon">
                <Download className="w-4 h-4" />
              </Button>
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
                  <TableHead>ID</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Reporter</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredComplaints.map((complaint) => {
                  const StatusIcon = statusIcons[complaint.status as keyof typeof statusIcons]?.icon
                  const statusColor = statusIcons[complaint.status as keyof typeof statusIcons]?.color
                  return (
                    <TableRow key={complaint.id}>
                      <TableCell className="font-mono text-xs text-primary font-semibold">{complaint.id}</TableCell>
                      <TableCell className="text-sm">{complaint.date}</TableCell>
                      <TableCell className="font-medium text-sm">{complaint.location}</TableCell>
                      <TableCell className="text-sm">{complaint.type}</TableCell>
                      <TableCell>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${severityColors[complaint.severity as keyof typeof severityColors]}`}>
                          {complaint.severity}
                        </span>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          {StatusIcon && <StatusIcon className={`w-4 h-4 ${statusColor}`} />}
                          <span className="text-sm font-medium">{complaint.status}</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">{complaint.reporter}</TableCell>
                      <TableCell className="text-right">
                        <Button variant="ghost" size="icon" className="h-8 w-8" title={complaint.description}>
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
