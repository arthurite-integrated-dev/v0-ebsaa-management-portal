'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { FileText, Plus, Upload, Edit2, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'

const mySignage = [
  {
    id: 'SG-001',
    businessName: 'Mama Eze Shop',
    address: '45 New Layout, Abakaliki',
    signType: 'Shop Front Sign',
    status: 'approved',
    registeredDate: '2024-08-15',
    permitId: 'EBSAA-2024-0001',
    dimensions: '2m x 1.5m',
    material: 'Acrylic with LED',
    photos: 1
  },
  {
    id: 'SG-002',
    businessName: 'ABC Electronics',
    address: '12 Victory Street, Abakaliki',
    signType: 'LED Display',
    status: 'pending',
    registeredDate: '2025-01-10',
    permitId: 'EBSAA-2025-0045',
    dimensions: '3m x 2m',
    material: 'LED Screen',
    photos: 2
  },
  {
    id: 'SG-003',
    businessName: 'Paradise Hair Salon',
    address: '78 Commercial Avenue, Afikpo',
    signType: 'Wall-mounted Sign',
    status: 'approved',
    registeredDate: '2024-11-20',
    permitId: 'EBSAA-2024-0045',
    dimensions: '1.5m x 1m',
    material: 'Metal and Paint',
    photos: 1
  },
]

const metrics = [
  { label: 'Total Signage', value: mySignage.length },
  { label: 'Approved', value: mySignage.filter(s => s.status === 'approved').length },
  { label: 'Pending', value: mySignage.filter(s => s.status === 'pending').length },
]

export default function MySignagePage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'approved' | 'pending'>('all')
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filteredSignage = mySignage.filter(sign => {
    const matchesSearch = sign.businessName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         sign.address.toLowerCase().includes(searchTerm.toLowerCase())
    if (filterStatus === 'all') return matchesSearch
    return matchesSearch && sign.status === filterStatus
  })

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-foreground">My Signage</h1>
          <p className="text-sm sm:text-base text-muted-foreground mt-2">Manage all your in-premise signage registrations</p>
        </div>
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 w-full sm:w-auto">
              <Plus className="w-4 h-4" />
              Register New Signage
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Register New Signage</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="business-name">Business Name</Label>
                <Input id="business-name" placeholder="Your business name" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="address">Business Address</Label>
                <Input id="address" placeholder="Enter address in Ebonyi State" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="sign-type">Signage Type</Label>
                <Input id="sign-type" placeholder="e.g., Shop Front Sign, LED Display" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="dimensions">Dimensions</Label>
                <Input id="dimensions" placeholder="e.g., 2m x 1.5m" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="material">Material</Label>
                <Input id="material" placeholder="e.g., Acrylic with LED" className="mt-1" />
              </div>
              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="Describe your signage" className="mt-1" rows={3} />
              </div>
              <div>
                <Label htmlFor="photo">Upload Photo(s)</Label>
                <Input id="photo" type="file" accept="image/*" multiple className="mt-1" />
              </div>
              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                Submit Registration
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-3 gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="border border-border">
            <CardContent className="pt-6">
              <p className="text-sm text-muted-foreground mb-1">{metric.label}</p>
              <p className="text-2xl font-bold text-foreground">{metric.value}</p>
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
            placeholder="Search by business name or address..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full"
          />
          <div className="flex gap-2 flex-wrap">
            {(['all', 'approved', 'pending'] as const).map(status => (
              <Button
                key={status}
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                className="capitalize"
              >
                {status === 'all' ? 'All Signage' : status}
              </Button>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Signage List */}
      <div className="space-y-4">
        {filteredSignage.length === 0 ? (
          <Card className="border border-border">
            <CardContent className="py-12 text-center">
              <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No signage found</p>
            </CardContent>
          </Card>
        ) : (
          filteredSignage.map(sign => (
            <Card key={sign.id} className="border border-border hover:shadow-md transition">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-foreground">{sign.businessName}</h3>
                      <Badge className={sign.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                        {sign.status === 'approved' ? 'Approved' : 'Pending Review'}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{sign.address}</p>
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
                    <p className="text-xs text-muted-foreground uppercase">Sign Type</p>
                    <p className="font-semibold text-foreground mt-1">{sign.signType}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Dimensions</p>
                    <p className="font-semibold text-foreground mt-1">{sign.dimensions}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Material</p>
                    <p className="font-semibold text-foreground mt-1">{sign.material}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">Permit ID</p>
                    <p className="font-mono text-primary text-sm mt-1">{sign.permitId}</p>
                  </div>
                </div>

                <div className="flex gap-2 mt-4 pt-4 border-t border-border">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                    <Upload className="w-4 h-4" />
                    View {sign.photos} Photo{sign.photos > 1 ? 's' : ''}
                  </Button>
                  {sign.status === 'approved' && (
                    <Button size="sm" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                      Download Permit
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  )
}
