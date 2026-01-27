'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { AlertCircle, CheckCircle, Clock, Upload, FileText } from 'lucide-react'
import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

const complianceItems = [
  {
    id: 'COMP-001',
    description: 'Annual Safety Inspection',
    category: 'Safety',
    dueDate: '2025-06-20',
    submittedDate: null,
    status: 'pending',
    action: 'Schedule inspection',
    priority: 'high',
    notes: 'Required for all active signs'
  },
  {
    id: 'COMP-002',
    description: 'Safety Certificate Update',
    category: 'Documentation',
    dueDate: '2025-03-10',
    submittedDate: null,
    status: 'pending',
    action: 'Submit document',
    priority: 'critical',
    notes: 'Must be signed by certified engineer'
  },
  {
    id: 'COMP-003',
    description: 'Structural Stability Report',
    category: 'Technical',
    dueDate: '2025-04-15',
    submittedDate: null,
    status: 'pending',
    action: 'Schedule assessment',
    priority: 'high',
    notes: 'Annual requirement'
  },
  {
    id: 'COMP-004',
    description: 'Insurance Policy Renewal',
    category: 'Financial',
    dueDate: '2025-02-01',
    submittedDate: '2025-01-25',
    status: 'completed',
    action: 'View certificate',
    priority: 'medium',
    notes: 'Minimum coverage: ₦5,000,000'
  },
  {
    id: 'COMP-005',
    description: 'Business License Verification',
    category: 'Legal',
    dueDate: '2025-12-31',
    submittedDate: '2024-12-10',
    status: 'completed',
    action: 'View license',
    priority: 'low',
    notes: 'Annual business registration'
  },
]

const complianceStatus = {
  completed: complianceItems.filter(c => c.status === 'completed').length,
  pending: complianceItems.filter(c => c.status === 'pending').length,
  overdue: complianceItems.filter(c => c.status === 'pending' && new Date(c.dueDate) < new Date()).length,
}

const priorityColors = {
  critical: 'bg-red-100 text-red-800',
  high: 'bg-orange-100 text-orange-800',
  medium: 'bg-yellow-100 text-yellow-800',
  low: 'bg-blue-100 text-blue-800',
}

const statusConfig = {
  completed: { icon: CheckCircle, color: 'text-green-600' },
  pending: { icon: Clock, color: 'text-yellow-600' },
}

export default function CompliancePage() {
  const [expandedItems, setExpandedItems] = useState<string[]>([])
  const [selectedItem, setSelectedItem] = useState<typeof complianceItems[0] | null>(null)

  const toggleExpanded = (id: string) => {
    setExpandedItems(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    )
  }

  const isPending = (item: typeof complianceItems[0]) => item.status === 'pending'
  const isOverdue = (item: typeof complianceItems[0]) => 
    item.status === 'pending' && new Date(item.dueDate) < new Date()

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Compliance</h1>
        <p className="text-muted-foreground mt-2">Track compliance requirements and maintain permit validity</p>
      </div>

      {/* Status Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Completed</p>
                <p className="text-3xl font-bold text-green-600">{complianceStatus.completed}</p>
              </div>
              <CheckCircle className="w-10 h-10 text-green-200" />
            </div>
          </CardContent>
        </Card>

        <Card className="border border-border">
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">{complianceStatus.pending}</p>
              </div>
              <Clock className="w-10 h-10 text-yellow-200" />
            </div>
          </CardContent>
        </Card>

        <Card className={`border ${complianceStatus.overdue > 0 ? 'border-red-300 bg-red-50' : 'border-border'}`}>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Overdue</p>
                <p className={`text-3xl font-bold ${complianceStatus.overdue > 0 ? 'text-red-600' : 'text-green-600'}`}>
                  {complianceStatus.overdue}
                </p>
              </div>
              <AlertCircle className={`w-10 h-10 ${complianceStatus.overdue > 0 ? 'text-red-200' : 'text-green-200'}`} />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Compliance Alert Banner */}
      {complianceStatus.overdue > 0 && (
        <Card className="border-2 border-red-300 bg-red-50">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="font-semibold text-red-900">Compliance Alert</h3>
                <p className="text-red-800 text-sm mt-1">
                  You have {complianceStatus.overdue} overdue compliance item{complianceStatus.overdue > 1 ? 's' : ''}. 
                  Address these immediately to maintain permit validity.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Compliance Items */}
      <div className="space-y-3">
        {complianceItems.map(item => {
          const isExpanded = expandedItems.includes(item.id)
          const config = statusConfig[item.status as keyof typeof statusConfig]
          const StatusIcon = config.icon
          
          return (
            <Card 
              key={item.id}
              className={`border transition ${
                isOverdue(item) ? 'border-red-300 bg-red-50' : 
                isPending(item) ? 'border-yellow-200 bg-yellow-50' : 
                'border-border'
              }`}
            >
              <div
                onClick={() => toggleExpanded(item.id)}
                className="cursor-pointer"
              >
                <CardContent className="pt-6 pb-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <StatusIcon className={`w-5 h-5 ${config.color} flex-shrink-0 mt-0.5`} />
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h3 className="font-semibold text-foreground">{item.description}</h3>
                          <Badge className={priorityColors[item.priority as keyof typeof priorityColors]}>
                            {item.priority}
                          </Badge>
                          <Badge variant="outline">{item.category}</Badge>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          Due: <span className="font-semibold">{item.dueDate}</span>
                        </p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      {isExpanded ? '−' : '+'}
                    </Button>
                  </div>
                </CardContent>
              </div>

              {isExpanded && (
                <CardContent className="pb-6 border-t border-border pt-4 space-y-4">
                  <div>
                    <p className="text-sm text-muted-foreground">Notes</p>
                    <p className="text-foreground mt-1">{item.notes}</p>
                  </div>

                  {item.submittedDate && (
                    <div>
                      <p className="text-sm text-muted-foreground">Submitted Date</p>
                      <p className="font-semibold text-green-600 mt-1">{item.submittedDate}</p>
                    </div>
                  )}

                  <div className="flex gap-2 pt-2">
                    {isPending(item) ? (
                      <>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                              <Upload className="w-4 h-4" />
                              Submit Document
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="sm:max-w-md">
                            <DialogHeader>
                              <DialogTitle>Submit Compliance Document</DialogTitle>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="doc-type">Document Type</Label>
                                <Input 
                                  id="doc-type" 
                                  value={item.description}
                                  readOnly 
                                  className="mt-1 bg-muted"
                                />
                              </div>
                              <div>
                                <Label htmlFor="file">Upload File</Label>
                                <Input id="file" type="file" className="mt-1" />
                              </div>
                              <div>
                                <Label htmlFor="notes">Additional Notes</Label>
                                <Input id="notes" placeholder="Add any notes..." className="mt-1" />
                              </div>
                              <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                                Submit
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                        <Button variant="outline" size="sm">
                          Schedule
                        </Button>
                      </>
                    ) : (
                      <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                        <FileText className="w-4 h-4" />
                        View Certificate
                      </Button>
                    )}
                  </div>
                </CardContent>
              )}
            </Card>
          )
        })}
      </div>

      {/* Compliance Calendar */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Compliance Schedule</CardTitle>
          <CardDescription>Upcoming compliance requirements</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {complianceItems
              .filter(item => item.status === 'pending')
              .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
              .map(item => (
                <div key={item.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                  <div>
                    <p className="font-semibold text-foreground text-sm">{item.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">Due: {item.dueDate}</p>
                  </div>
                  <Badge className={isOverdue(item) ? 'bg-red-100 text-red-800' : 'bg-yellow-100 text-yellow-800'}>
                    {isOverdue(item) ? 'Overdue' : 'Pending'}
                  </Badge>
                </div>
              ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
