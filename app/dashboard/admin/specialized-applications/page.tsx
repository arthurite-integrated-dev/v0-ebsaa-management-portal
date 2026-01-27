'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { AlertCircle, Zap, MapPin, Building2, QrCode } from 'lucide-react'

// Mobile Branding Data
const mobileBrandingApplications = [
  {
    id: 'MB-001',
    company: 'Express Transport Ltd',
    vehicleCount: 5,
    plateNumbers: ['EBY-123-AB', 'EBY-124-AB', 'EBY-125-AB', 'EBY-126-AB', 'EBY-127-AB'],
    brandType: 'Company Logo & Contact',
    duration: '12 months',
    status: 'approved',
    approvalDate: '2024-12-15'
  },
  {
    id: 'MB-002',
    company: 'Metro Logistics',
    vehicleCount: 3,
    plateNumbers: ['EBY-200-CD', 'EBY-201-CD', 'EBY-202-CD'],
    brandType: 'Advertisement Wrap',
    duration: '6 months',
    status: 'pending',
    submittedDate: '2025-01-15'
  },
]

// Temporary Ads Data
const temporaryAdsApplications = [
  {
    id: 'TA-001',
    applicant: 'Ebonyi Fashion Week',
    adType: 'Banner',
    location: 'Abakaliki Main Street',
    startDate: '2025-02-01',
    endDate: '2025-02-28',
    status: 'approved',
    cost: '₦250,000'
  },
  {
    id: 'TA-002',
    applicant: 'State Carnival 2025',
    adType: 'Inflatable',
    location: 'Abakaliki Sports Ground',
    startDate: '2025-03-15',
    endDate: '2025-03-20',
    status: 'pending',
    cost: '₦500,000'
  },
]

// Street Furniture Data
const streetFurnitureItems = [
  {
    id: 'SF-001',
    type: 'Bus Shelter',
    location: 'Vincent Road, Abakaliki',
    quantity: 1,
    status: 'occupied',
    currentAdvertiser: 'Digital Solutions Ltd',
    installationDate: '2024-06-10',
    nextAvailable: 'TBD'
  },
  {
    id: 'SF-002',
    type: 'Street Lamp Pole Banner',
    location: 'Presidency Road (Set A)',
    quantity: 12,
    status: 'available',
    currentAdvertiser: 'N/A',
    installationDate: 'N/A',
    nextAvailable: 'Immediately'
  },
  {
    id: 'SF-003',
    type: 'Branded Bins',
    location: 'International Market Area',
    quantity: 8,
    status: 'occupied',
    currentAdvertiser: 'Keep Ebonyi Clean Initiative',
    installationDate: '2024-09-01',
    nextAvailable: 'N/A'
  },
]

// Development Boards Data
const developmentBoards = [
  {
    id: 'DB-001',
    projectName: 'Ebonyi State University New Complex',
    location: 'EBSU Main Campus, Abakaliki',
    architect: 'Architectural Design Associates',
    contractor: 'BuildRight Construction Ltd',
    projectValue: '₦2.5B',
    boardType: 'Large Development Board',
    status: 'active',
    registrationDate: '2024-08-20',
    completionDate: '2026-06-30'
  },
  {
    id: 'DB-002',
    projectName: 'Abakaliki Business Park Phase 2',
    location: 'New Layout, Abakaliki',
    architect: 'Prime Architects Consulting',
    contractor: 'Pinnacle Development Group',
    projectValue: '₦1.8B',
    boardType: 'Standard Development Board',
    status: 'pending_review',
    registrationDate: '2025-01-10',
    completionDate: '2025-12-31'
  },
]

export default function SpecializedApplicationsPage() {
  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Specialized Applications</h1>
        <p className="text-muted-foreground mt-2">Manage mobile branding, temporary ads, street furniture, and development boards</p>
      </div>

      {/* Tabs */}
      <div className="bg-card border border-border rounded-lg">
        <Tabs defaultValue="mobile" className="w-full">
          <TabsList className="grid w-full grid-cols-4 rounded-t-lg border-b border-border bg-secondary">
            <TabsTrigger value="mobile" className="rounded-none">Mobile Branding</TabsTrigger>
            <TabsTrigger value="temporary" className="rounded-none">Temporary Ads</TabsTrigger>
            <TabsTrigger value="furniture" className="rounded-none">Street Furniture</TabsTrigger>
            <TabsTrigger value="development" className="rounded-none">Development Boards</TabsTrigger>
          </TabsList>

          {/* Mobile Branding Tab */}
          <TabsContent value="mobile" className="p-6 sm:p-8 space-y-8 p-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Mobile Branding Applications</h3>
              <div className="space-y-4">
                {mobileBrandingApplications.map((app) => (
                  <Card key={app.id} className="border border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-foreground">{app.company}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{app.vehicleCount} vehicles • {app.duration}</p>
                        </div>
                        <Badge className={app.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                          {app.status === 'approved' ? 'Approved' : 'Pending'}
                        </Badge>
                      </div>
                      
                      <div className="bg-secondary rounded-lg p-4 mb-4">
                        <p className="text-sm font-semibold text-foreground mb-2">Vehicle Plate Numbers:</p>
                        <div className="flex flex-wrap gap-2">
                          {app.plateNumbers.map((plate) => (
                            <Badge key={plate} variant="secondary" className="font-mono">
                              {plate}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-muted-foreground">Brand Type</p>
                          <p className="font-semibold text-foreground">{app.brandType}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">{app.status === 'approved' ? 'Approved' : 'Submitted'}</p>
                          <p className="font-semibold text-foreground">{app.approvalDate || app.submittedDate}</p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          <QrCode className="w-4 h-4 mr-2" />
                          Generate QR Sticker
                        </Button>
                        {app.status === 'pending' && (
                          <Button size="sm" variant="outline">
                            Review Application
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Temporary Ads Tab */}
          <TabsContent value="temporary" className="p-6 sm:p-8 space-y-8 p-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Temporary Advertisements</h3>
              <div className="space-y-4">
                {temporaryAdsApplications.map((app) => (
                  <Card key={app.id} className="border border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-foreground">{app.applicant}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{app.adType} • {app.location}</p>
                        </div>
                        <Badge className={app.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                          {app.status === 'approved' ? 'Approved' : 'Pending'}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-muted-foreground">Start Date</p>
                          <p className="font-semibold text-foreground">{app.startDate}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">End Date</p>
                          <p className="font-semibold text-foreground">{app.endDate}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Cost</p>
                          <p className="font-semibold text-primary">{app.cost}</p>
                        </div>
                      </div>

                      {app.status === 'pending' && (
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                            Approve
                          </Button>
                          <Button size="sm" variant="outline">
                            Request Changes
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Street Furniture Tab */}
          <TabsContent value="furniture" className="p-6 sm:p-8 space-y-8 p-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Street Furniture Inventory</h3>
              <div className="space-y-4">
                {streetFurnitureItems.map((item) => (
                  <Card key={item.id} className="border border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-foreground">{item.type}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{item.location}</p>
                        </div>
                        <Badge className={item.status === 'available' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}>
                          {item.status === 'available' ? 'Available' : 'Occupied'}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-muted-foreground">Quantity</p>
                          <p className="font-semibold text-foreground">{item.quantity} unit{item.quantity !== 1 ? 's' : ''}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Current</p>
                          <p className="font-semibold text-foreground">{item.currentAdvertiser}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Next Available</p>
                          <p className="font-semibold text-foreground">{item.nextAvailable}</p>
                        </div>
                      </div>

                      {item.status === 'available' && (
                        <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                          Request Installation
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Development Boards Tab */}
          <TabsContent value="development" className="p-6 sm:p-8 space-y-8 p-6">
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4">Development Boards Registration</h3>
              <div className="space-y-4">
                {developmentBoards.map((board) => (
                  <Card key={board.id} className="border border-border">
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h4 className="font-semibold text-foreground">{board.projectName}</h4>
                          <p className="text-sm text-muted-foreground mt-1">{board.location}</p>
                        </div>
                        <Badge className={board.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}>
                          {board.status === 'active' ? 'Active' : 'Pending Review'}
                        </Badge>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                        <div>
                          <p className="text-muted-foreground">Architect</p>
                          <p className="font-semibold text-foreground">{board.architect}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Contractor</p>
                          <p className="font-semibold text-foreground">{board.contractor}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Project Value</p>
                          <p className="font-semibold text-primary">{board.projectValue}</p>
                        </div>
                        <div>
                          <p className="text-muted-foreground">Completion Date</p>
                          <p className="font-semibold text-foreground">{board.completionDate}</p>
                        </div>
                      </div>

                      {board.status === 'pending_review' && (
                        <div className="flex gap-2">
                          <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90">
                            Approve
                          </Button>
                          <Button size="sm" variant="outline">
                            Request Documentation
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
