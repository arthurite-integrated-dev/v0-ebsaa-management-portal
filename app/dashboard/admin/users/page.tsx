'use client'

import { useState } from 'react'
import { Users, Search, Filter, MoreVertical, Edit2, Trash2, Shield, Ban, Download } from 'lucide-react'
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

const users = [
  {
    id: 'USR-001',
    name: 'Chinedu Okafor',
    email: 'chinedu.okafor@ebsaa.gov',
    role: 'Admin',
    organization: 'EBSAA',
    status: 'Active',
    joinDate: '2024-01-15',
    lastLogin: '2025-01-20',
  },
  {
    id: 'USR-002',
    name: 'Amara Nwankwo',
    email: 'amara.nwankwo@ebsaa.gov',
    role: 'Admin',
    organization: 'EBSAA',
    status: 'Active',
    joinDate: '2024-02-10',
    lastLogin: '2025-01-19',
  },
  {
    id: 'USR-003',
    name: 'Ikechukwu Eze',
    email: 'ikechukwu.eze@paxoadservices.com',
    role: 'Agency',
    organization: 'Paxo AdServices',
    status: 'Active',
    joinDate: '2024-03-05',
    lastLogin: '2025-01-20',
  },
  {
    id: 'USR-004',
    name: 'Blessing Okoro',
    email: 'blessing.okoro@trendads.com',
    role: 'Agency',
    organization: 'TrendAds Nigeria',
    status: 'Active',
    joinDate: '2024-03-12',
    lastLogin: '2025-01-18',
  },
  {
    id: 'USR-005',
    name: 'David Udom',
    email: 'david.udom@metrobrands.ng',
    role: 'Agency',
    organization: 'Metro Brands',
    status: 'Inactive',
    joinDate: '2024-04-01',
    lastLogin: '2024-12-15',
  },
  {
    id: 'USR-006',
    name: 'Chioma Udeze',
    email: 'chioma.udeze@email.com',
    role: 'Business Owner',
    organization: 'Self-Employed',
    status: 'Active',
    joinDate: '2024-05-20',
    lastLogin: '2025-01-19',
  },
  {
    id: 'USR-007',
    name: 'Emeka Okwu',
    email: 'emeka.okwu@localshop.ng',
    role: 'Business Owner',
    organization: 'Emeka\'s General Store',
    status: 'Active',
    joinDate: '2024-06-08',
    lastLogin: '2025-01-20',
  },
  {
    id: 'USR-008',
    name: 'Ngozi Eze',
    email: 'ngozi.eze@shopexpress.ng',
    role: 'Business Owner',
    organization: 'Shop Express',
    status: 'Suspended',
    joinDate: '2024-06-15',
    lastLogin: '2025-01-05',
  },
]

const statusColors = {
  Active: 'bg-green-100 text-green-800',
  Inactive: 'bg-gray-100 text-gray-800',
  Suspended: 'bg-red-100 text-red-800',
}

const roleColors = {
  Admin: 'bg-primary text-primary-foreground',
  Agency: 'bg-accent text-accent-foreground',
  'Business Owner': 'bg-blue-100 text-blue-800',
}

export default function UsersManagementPage() {
  const [searchTerm, setSearchTerm] = useState('')
  const [filterRole, setFilterRole] = useState('All')
  const [filterStatus, setFilterStatus] = useState('All')

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.id.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesRole = filterRole === 'All' || user.role === filterRole
    const matchesStatus = filterStatus === 'All' || user.status === filterStatus
    return matchesSearch && matchesRole && matchesStatus
  })

  const stats = {
    total: users.length,
    admin: users.filter((u) => u.role === 'Admin').length,
    agency: users.filter((u) => u.role === 'Agency').length,
    businessOwner: users.filter((u) => u.role === 'Business Owner').length,
  }

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
            <Users className="w-8 h-8 text-primary" />
            Users Management
          </h1>
          <p className="text-muted-foreground mt-2">Manage portal users, roles, and permissions</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90">
          <Shield className="w-4 h-4 mr-2" />
          Add New User
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Total Users</p>
            <p className="text-3xl font-bold text-foreground mt-2">{stats.total}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Admin Users</p>
            <p className="text-3xl font-bold text-primary mt-2">{stats.admin}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Agencies</p>
            <p className="text-3xl font-bold text-accent mt-2">{stats.agency}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Business Owners</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{stats.businessOwner}</p>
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
                  placeholder="Search by name, email, or user ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9"
                />
              </div>
            </div>
            <div className="flex gap-2">
              <select
                value={filterRole}
                onChange={(e) => setFilterRole(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              >
                <option>All Roles</option>
                <option>Admin</option>
                <option>Agency</option>
                <option>Business Owner</option>
              </select>
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-border rounded-md bg-background text-foreground text-sm"
              >
                <option>All Status</option>
                <option>Active</option>
                <option>Inactive</option>
                <option>Suspended</option>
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
                  <TableHead>User ID</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Organization</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Join Date</TableHead>
                  <TableHead>Last Login</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell className="font-mono text-xs text-primary font-semibold">{user.id}</TableCell>
                    <TableCell className="font-medium">{user.name}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.email}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${roleColors[user.role as keyof typeof roleColors]}`}>
                        {user.role}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm">{user.organization}</TableCell>
                    <TableCell>
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${statusColors[user.status as keyof typeof statusColors]}`}>
                        {user.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.date}</TableCell>
                    <TableCell className="text-sm text-muted-foreground">{user.lastLogin}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex gap-1 justify-end">
                        <Button variant="ghost" size="icon" className="h-8 w-8">
                          <Edit2 className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive">
                          <Ban className="w-4 h-4" />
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
