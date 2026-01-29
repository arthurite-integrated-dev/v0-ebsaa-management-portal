'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { FileText, Upload, Download, CheckCircle, AlertCircle } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const mySignage = [
  {
    id: 'SG-001',
    businessName: 'Mama Eze Shop',
    address: '45 New Layout, Abakaliki',
    signType: 'Shop Front Sign',
    status: 'approved',
    registeredDate: '2024-08-15',
    permitId: 'EBSAA-2024-0001'
  },
  {
    id: 'SG-002',
    businessName: 'ABC Electronics',
    address: '12 Victory Street, Abakaliki',
    signType: 'LED Display',
    status: 'pending',
    registeredDate: '2025-01-10',
    permitId: 'EBSAA-2025-0045'
  },
]

const permits = [
  {
    id: 'PERM-001',
    permitId: 'EBSAA-2024-0001',
    businessName: 'Mama Eze Shop',
    issueDate: '2024-08-20',
    expiryDate: '2025-08-20',
    status: 'active',
    type: 'On-Premise Signage'
  },
  {
    id: 'PERM-002',
    permitId: 'EBSAA-2025-0045',
    businessName: 'ABC Electronics',
    issueDate: '2025-01-15',
    expiryDate: '2026-01-15',
    status: 'active',
    type: 'LED Display Permit'
  },
]

const complianceItems = [
  {
    id: 'COMP-001',
    description: 'Annual Inspection',
    dueDate: '2025-06-20',
    status: 'pending',
    action: 'Schedule inspection'
  },
  {
    id: 'COMP-002',
    description: 'Safety Certificate Update',
    dueDate: '2025-03-10',
    status: 'pending',
    action: 'Submit document'
  },
]

const metrics = [
  { label: 'Total Signage', value: '2', icon: '📋' },
  { label: 'Active Permits', value: '2', icon: '✅' },
  { label: 'Compliance Items', value: '2', icon: '⚠️' },
  { label: 'Days Until Renewal', value: '209', icon: '📅' },
]

export default function BusinessOwnerDashboard() {
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Business Owner Portal</h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">Register and manage your in-premise signage</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {metrics.map((metric, index) => (
          <Card key={index} className="border border-border">
            <CardContent className="pt-4 sm:pt-6">
              <p className="text-xl sm:text-2xl font-bold text-foreground">{metric.value}</p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2">{metric.label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Tabs */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle className="text-xl sm:text-2xl">Management Center</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="signage" className="w-full">
            <TabsList className="grid w-full grid-cols-1 sm:grid-cols-3 gap-2">
              <TabsTrigger value="signage">My Signage</TabsTrigger>
              <TabsTrigger value="permits">Permits</TabsTrigger>
              <TabsTrigger value="compliance">Compliance</TabsTrigger>
            </TabsList>

            {/* My Signage Tab */}
            <TabsContent value="signage" className="space-y-4 mt-6">
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    + Register New Signage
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
                      <Label htmlFor="description">Description</Label>
                      <Textarea id="description" placeholder="Describe your signage" className="mt-1" rows={3} />
                    </div>
                    <div>
                      <Label htmlFor="photo">Upload Photo</Label>
                      <Input id="photo" type="file" accept="image/*" className="mt-1" />
                    </div>
                    <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                      Submit Registration
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>

              <div className="space-y-4">
                {mySignage.map((sign) => (
                  <div key={sign.id} className="p-4 border border-border rounded-lg hover:bg-secondary/50 transition">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground">{sign.businessName}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{sign.address}</p>
                      </div>
                      <Badge className={sign.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                        {sign.status === 'approved' ? 'Approved' : 'Pending'}
                      </Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Signage Type</p>
                        <p className="font-semibold text-foreground">{sign.signType}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Registered</p>
                        <p className="font-semibold text-foreground">{sign.registeredDate}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Permits Tab */}
            <TabsContent value="permits" className="space-y-4 mt-6">
              <div className="space-y-4">
                {permits.map((permit) => (
                  <div key={permit.id} className="p-4 border border-border rounded-lg hover:bg-secondary/50 transition">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-foreground">{permit.businessName}</h4>
                        <p className="text-xs font-mono text-muted-foreground mt-1">{permit.permitId}</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800">Active</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-muted-foreground">Type</p>
                        <p className="font-semibold text-foreground">{permit.type}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Issued</p>
                        <p className="font-semibold text-foreground">{permit.issueDate}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Expires</p>
                        <p className="font-semibold text-foreground">{permit.expiryDate}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm" className="flex items-center gap-2 border-primary text-primary bg-transparent">
                        <Download className="w-4 h-4" />
                        Download Permit
                      </Button>
                      <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                        <Upload className="w-4 h-4" />
                        Upload Document
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            {/* Compliance Tab */}
            <TabsContent value="compliance" className="space-y-4 mt-6">
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                <div className="flex gap-3">
                  <AlertCircle className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-900">Compliance Status</h4>
                    <p className="text-sm text-blue-800 mt-1">You have 2 pending compliance items. Please address them to maintain active permit status.</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {complianceItems.map((item) => (
                  <div key={item.id} className="p-4 border border-border rounded-lg">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h4 className="font-semibold text-foreground">{item.description}</h4>
                        <p className="text-sm text-muted-foreground mt-1">Due: {item.dueDate}</p>
                      </div>
                      <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>
                    </div>
                    <Button variant="outline" size="sm" className="border-primary text-primary bg-transparent">
                      {item.action}
                    </Button>
                  </div>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Digital Permit Card */}
      <Card className="border-2 border-primary bg-gradient-to-br from-primary/5 to-accent/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FileText className="w-5 h-5" />
            Digital Permit Card
          </CardTitle>
          <CardDescription>Download and display your official EBSAA permit</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-white border-2 border-primary rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-primary mb-2">EBSAA</div>
            <p className="font-semibold text-foreground mb-1">Official Permit</p>
            <p className="text-sm text-muted-foreground mb-4">Mama Eze Shop</p>
            <p className="text-xs text-muted-foreground mb-4 font-mono">EBSAA-2024-0001</p>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Download Permit Card (PDF)
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
