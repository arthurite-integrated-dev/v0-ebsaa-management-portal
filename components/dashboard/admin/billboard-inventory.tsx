'use client'

import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { MoreHorizontal } from 'lucide-react'

const billboards = [
  {
    id: 'BB-001',
    location: 'Vincent Road, Abakaliki',
    type: 'LED Unipole',
    status: 'occupied',
    owner: 'Digital Pro Ads',
    expiryDate: '2025-06-15',
    revenue: '₦500,000'
  },
  {
    id: 'BB-002',
    location: 'Presidency Road, Abakaliki',
    type: 'Billboard',
    status: 'occupied',
    owner: 'Ebonyi Brands Ltd',
    expiryDate: '2025-08-20',
    revenue: '₦600,000'
  },
  {
    id: 'BB-003',
    location: 'International Market, Abakaliki',
    type: 'Street Banner',
    status: 'free',
    owner: 'N/A',
    expiryDate: 'Available',
    revenue: '₦0'
  },
  {
    id: 'BB-004',
    location: 'Ebonyi State University Gate',
    type: 'Billboard',
    status: 'occupied',
    owner: 'State Media Group',
    expiryDate: '2025-05-10',
    revenue: '₦550,000'
  },
  {
    id: 'BB-005',
    location: 'Afikpo Macgregor Junction',
    type: 'LED Unipole',
    status: 'occupied',
    owner: 'Afikpo Enterprises',
    expiryDate: '2025-07-30',
    revenue: '₦480,000'
  },
  {
    id: 'BB-006',
    location: 'Afikpo Main Market',
    type: 'Billboard',
    status: 'free',
    owner: 'N/A',
    expiryDate: 'Available',
    revenue: '₦0'
  },
  {
    id: 'BB-007',
    location: 'Edda Road Junction',
    type: 'Street Pole Banner',
    status: 'occupied',
    owner: 'Northern Brands Co',
    expiryDate: '2025-09-05',
    revenue: '₦420,000'
  },
]

const statusConfig = {
  occupied: { label: 'Occupied', color: 'bg-amber-100 text-amber-800' },
  free: { label: 'Available', color: 'bg-green-100 text-green-800' },
  maintenance: { label: 'Maintenance', color: 'bg-red-100 text-red-800' },
}

export function BillboardInventory() {
  return (
    <div className="overflow-x-auto">
      <Table>
        <TableHeader>
          <TableRow className="border-b border-border hover:bg-transparent">
            <TableHead className="text-foreground font-semibold">ID</TableHead>
            <TableHead className="text-foreground font-semibold">Location</TableHead>
            <TableHead className="text-foreground font-semibold">Type</TableHead>
            <TableHead className="text-foreground font-semibold">Status</TableHead>
            <TableHead className="text-foreground font-semibold">Current Owner</TableHead>
            <TableHead className="text-foreground font-semibold">Expiry Date</TableHead>
            <TableHead className="text-foreground font-semibold">Revenue</TableHead>
            <TableHead className="text-right text-foreground font-semibold">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {billboards.map((billboard) => {
            const statusConfig_ = statusConfig[billboard.status as keyof typeof statusConfig]
            return (
              <TableRow key={billboard.id} className="border-b border-border hover:bg-secondary/50">
                <TableCell className="font-mono font-semibold text-foreground">{billboard.id}</TableCell>
                <TableCell className="text-foreground">{billboard.location}</TableCell>
                <TableCell className="text-foreground">{billboard.type}</TableCell>
                <TableCell>
                  <Badge className={statusConfig_.color}>
                    {statusConfig_.label}
                  </Badge>
                </TableCell>
                <TableCell className="text-foreground">{billboard.owner}</TableCell>
                <TableCell className="text-foreground text-sm">{billboard.expiryDate}</TableCell>
                <TableCell className="font-semibold text-primary">{billboard.revenue}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                    <MoreHorizontal className="w-4 h-4" />
                  </Button>
                </TableCell>
              </TableRow>
            )
          })}
        </TableBody>
      </Table>
    </div>
  )
}
