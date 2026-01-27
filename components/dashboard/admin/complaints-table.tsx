'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { AlertTriangle, CheckCircle, Clock } from 'lucide-react'

const complaints = [
  {
    id: 'CMP-001',
    date: '2025-01-23',
    type: 'Damaged Billboard',
    location: 'Vincent Road, Abakaliki',
    reporter: 'Anonymous',
    status: 'pending',
    description: 'Billboard leaning, poses safety risk'
  },
  {
    id: 'CMP-002',
    date: '2025-01-22',
    type: 'Illegal Sign',
    location: 'Presidency Road, Abakaliki',
    reporter: 'Eze John',
    status: 'resolved',
    description: 'Unlicensed advertisement on building'
  },
  {
    id: 'CMP-003',
    date: '2025-01-21',
    type: 'Expired Permit',
    location: 'International Market, Abakaliki',
    reporter: 'Agency Inspection',
    status: 'in-progress',
    description: 'License expired 3 months ago'
  },
  {
    id: 'CMP-004',
    date: '2025-01-20',
    type: 'Damaged Billboard',
    location: 'Ebonyi State University Gate',
    reporter: 'Campus Security',
    status: 'pending',
    description: 'Rusted structure, needs replacement'
  },
  {
    id: 'CMP-005',
    date: '2025-01-19',
    type: 'Obstruction',
    location: 'Afikpo Macgregor Junction',
    reporter: 'Traffic Authority',
    status: 'resolved',
    description: 'Sign blocks traffic visibility'
  },
]

const typeConfig = {
  'Damaged Billboard': { icon: AlertTriangle, color: 'text-red-600', bg: 'bg-red-50' },
  'Illegal Sign': { icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-50' },
  'Expired Permit': { icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50' },
  'Obstruction': { icon: AlertTriangle, color: 'text-yellow-600', bg: 'bg-yellow-50' },
}

const statusConfig = {
  pending: { label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  'in-progress': { label: 'In Progress', color: 'bg-blue-100 text-blue-800' },
  resolved: { label: 'Resolved', color: 'bg-green-100 text-green-800' },
}

export function ComplaintsTable() {
  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-b border-border hover:bg-transparent">
              <TableHead className="text-foreground font-semibold">ID</TableHead>
              <TableHead className="text-foreground font-semibold">Date</TableHead>
              <TableHead className="text-foreground font-semibold">Type</TableHead>
              <TableHead className="text-foreground font-semibold">Location</TableHead>
              <TableHead className="text-foreground font-semibold">Reporter</TableHead>
              <TableHead className="text-foreground font-semibold">Status</TableHead>
              <TableHead className="text-foreground font-semibold">Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {complaints.map((complaint) => {
              const statusConfig_ = statusConfig[complaint.status as keyof typeof statusConfig]
              const typeConfig_ = typeConfig[complaint.type as keyof typeof typeConfig]
              const IconComponent = typeConfig_?.icon || AlertTriangle
              return (
                <TableRow key={complaint.id} className="border-b border-border hover:bg-secondary/50">
                  <TableCell className="font-mono font-semibold text-foreground">{complaint.id}</TableCell>
                  <TableCell className="text-foreground text-sm">{complaint.date}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <IconComponent className={`w-4 h-4 ${typeConfig_?.color}`} />
                      <span className="text-foreground">{complaint.type}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-foreground text-sm">{complaint.location}</TableCell>
                  <TableCell className="text-foreground text-sm">{complaint.reporter}</TableCell>
                  <TableCell>
                    <Badge className={statusConfig_.color}>
                      {statusConfig_.label}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-foreground text-sm max-w-xs">{complaint.description}</TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}
