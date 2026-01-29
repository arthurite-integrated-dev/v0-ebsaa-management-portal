'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { DollarSign, MapPin, Clock, AlertTriangle, TrendingUp, Users } from 'lucide-react'
import { ComplaintsTable } from '@/components/dashboard/admin/complaints-table'
import { BillboardInventory } from '@/components/dashboard/admin/billboard-inventory'

const revenueData = [
  { month: 'Jan', revenue: 2400 },
  { month: 'Feb', revenue: 1398 },
  { month: 'Mar', revenue: 9800 },
  { month: 'Apr', revenue: 3908 },
  { month: 'May', revenue: 4800 },
  { month: 'Jun', revenue: 3800 },
  { month: 'Jul', revenue: 4300 },
]

const statusData = [
  { name: 'Free', value: 24, color: '#16a34a' },
  { name: 'Occupied', value: 56, color: '#d4af37' },
  { name: 'Maintenance', value: 20, color: '#ef4444' },
]

const metrics = [
  {
    icon: DollarSign,
    label: 'Total Revenue (NGN)',
    value: '₦24,500,000',
    change: '+12.5%',
    color: 'text-green-600',
    bgColor: 'bg-green-50'
  },
  {
    icon: MapPin,
    label: 'Active Structures',
    value: '100',
    change: '+5 this month',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  },
  {
    icon: Clock,
    label: 'Pending Permits',
    value: '12',
    change: '-2 from last week',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50'
  },
  {
    icon: AlertTriangle,
    label: 'Enforcement Alerts',
    value: '8',
    change: '+3 this week',
    color: 'text-red-600',
    bgColor: 'bg-red-50'
  },
]

export default function AdminDashboard() {
  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground">Government Dashboard</h1>
        <p className="text-sm sm:text-base text-muted-foreground mt-2">Monitor signage infrastructure, revenue, and compliance across Ebonyi State</p>
      </div>

      {/* Metrics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((metric, index) => {
          const IconComponent = metric.icon
          return (
            <Card key={index} className="border border-border">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm text-muted-foreground mb-1">{metric.label}</p>
                    <p className="text-xl sm:text-2xl font-bold text-foreground">{metric.value}</p>
                    <p className={`text-xs mt-2 ${metric.color}`}>{metric.change}</p>
                  </div>
                  <div className={`p-2 sm:p-3 rounded-lg flex-shrink-0 ${metric.bgColor}`}>
                    <IconComponent className={`w-5 sm:w-6 h-5 sm:h-6 ${metric.color}`} />
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Chart */}
        <Card className="lg:col-span-2 border border-border">
          <CardHeader>
            <CardTitle>Monthly Revenue</CardTitle>
            <CardDescription>Revenue collection from signage permits and licenses</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#f3f4f6', border: '1px solid #e5e7eb' }}
                  formatter={(value) => `₦${value.toLocaleString()}`}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#006400" 
                  strokeWidth={2}
                  dot={{ fill: '#006400', r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Status Distribution */}
        <Card className="border border-border">
          <CardHeader>
            <CardTitle>Structure Status</CardTitle>
            <CardDescription>Current billboard status distribution</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value} structures`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Billboard Inventory */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Billboard Inventory</CardTitle>
          <CardDescription>All registered signage structures across Ebonyi State</CardDescription>
        </CardHeader>
        <CardContent>
          <BillboardInventory />
        </CardContent>
      </Card>

      {/* Complaints Feed */}
      <Card className="border border-border">
        <CardHeader>
          <CardTitle>Complaints & Reports</CardTitle>
          <CardDescription>Recent reports of damaged billboards and illegal signage</CardDescription>
        </CardHeader>
        <CardContent>
          <ComplaintsTable />
        </CardContent>
      </Card>
    </div>
  )
}
