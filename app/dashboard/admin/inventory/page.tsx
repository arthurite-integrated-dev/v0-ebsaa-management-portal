'use client'

import { useState } from 'react'
import { MapPin, Search, Filter, Download, Edit2, Trash2, Eye } from 'lucide-react'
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

const billboards = [
  { id: 'BID-001', location: 'Vincent Road, Abakaliki', type: 'Static', status: 'Occupied', owner: 'Paxo AdServices', expiryDate: '2025-06-15', size: '14x7', monthly: '₦45,000' },
  { id: 'BID-002', location: 'Presidency Road, Abakaliki', type: 'Dynamic LED', status: 'Occupied', owner: 'TrendAds Nigeria', expiryDate: '2025-08-20', size: '12x6', monthly: '₦65,000' },
  { id: 'BID-003', location: 'International Market, Abakaliki', type: 'Static', status: 'Free', owner: 'N/A', expiryDate: '-', size: '14x7', monthly: '₦45,000' },
  { id: 'BID-004', location: 'EBSU Gate, Abakaliki', type: 'Transit', status: 'Occupied', owner: 'Metro Brands', expiryDate: '2025-07-10', size: '10x5', monthly: '₦35,000' },
  { id: 'BID-005', location: 'Afikpo Macgregor Junction', type: 'Static', status: 'Maintenance', owner: 'TrendAds Nigeria', expiryDate: '2025-05-30', size: '14x7', monthly: '₦45,000' },
  { id: 'BID-006', location: 'Edda Market Square', type: 'Digital', status: 'Occupied', owner: 'Paxo AdServices', expiryDate: '2025-09-15', size: '8x4', monthly: '₦55,000' },
  { id: 'BID-007', location: 'Afikpo Main Street', type: 'Static', status: 'Free', owner: 'N/A', expiryDate: '-', size: '12x6', monthly: '₦40,000' },
  { id: 'BID-008', location: 'Edda Bye-Pass', type: 'Transit', status: 'Occupied', owner: 'Metro Brands', expiryDate: '2025-10-20', size: '10x5', monthly: '₦35,000' },
]

const statusColors = {
  Occupied: 'bg-green-100 text-green-800',
  Free: 'bg-blue-100 text-blue-800',
  Maintenance: 'bg-yellow-100 text-yellow-800',
}

export default function BillboardInventoryPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')

  const filteredBillboards = billboards.filter((billboard) => {
    const matchesSearch =
      billboard.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      billboard.owner.toLowerCase().includes(searchTerm.toLowerCase()) ||
      billboard.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === 'All' || billboard.status === filterStatus
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: billboards.length,
    occupied: billboards.filter((b) => b.status === 'Occupied').length,
    free: billboards.filter((b) => b.status === 'Free').length,
    maintenance: billboards.filter((b) => b.status === 'Maintenance').length,
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground flex items-center gap-2">
          <MapPin className="w-6 sm:w-8 h-6 sm:h-8 text-primary" />
          Billboard Inventory
        </h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">Manage all signage structures across Ebonyi State</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Total Billboards</p>
            <p className="text-2xl sm:text-3xl font-bold text-primary mt-2">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Occupied</p>
            <p className="text-2xl sm:text-3xl font-bold text-green-600 mt-2">{stats.occupied}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Available</p>
            <p className="text-2xl sm:text-3xl font-bold text-blue-600 mt-2">{stats.free}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">In Maintenance</p>
            <p className="text-2xl sm:text-3xl font-bold text-yellow-600 mt-2">{stats.maintenance}</p>
          </CardContent>
        </Card>
      </div>

      {/* Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Filter & Search</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search by location, owner, or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2 flex-wrap sm:flex-nowrap">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              >
                <option>All</option>
                <option>Occupied</option>
                <option>Free</option>
                <option>Maintenance</option>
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
                  <TableHead>Billboard ID</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Size</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Owner</TableHead>
                  <TableHead>Monthly Rate</TableHead>
                  <TableHead>Expiry Date</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredBillboards.map((billboard) => (
                  <TableRow key={billboard.id}>
                    <TableCell className="font-mono text-xs text-primary font-semibold">{billboard.id}</TableCell>
                    <TableCell className="font-medium">{billboard.location}</TableCell>
                    <TableCell className="text-sm">{billboard.type}</TableCell>
                    <TableCell className="text-sm">{billboard.size}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[billboard.status as keyof typeof statusColors]}`}>
                        {billboard.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">{billboard.owner}</TableCell>
                    <TableCell className="font-semibold text-primary">{billboard.monthly}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{billboard.expiryDate}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-1 justify-end">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Eye className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Trash2 className="w-4 h-4" />
                        </Button>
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
