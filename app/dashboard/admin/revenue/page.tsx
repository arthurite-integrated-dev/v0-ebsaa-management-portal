'use client'

import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { TrendingUp, TrendingDown, DollarSign, PieChart as PieChartIcon } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

const monthlyRevenue = [
  { month: 'Jan', revenue: 2850000, target: 3000000 },
  { month: 'Feb', revenue: 2920000, target: 3000000 },
  { month: 'Mar', revenue: 3150000, target: 3000000 },
  { month: 'Apr', revenue: 3420000, target: 3000000 },
  { month: 'May', revenue: 3680000, target: 3500000 },
  { month: 'Jun', revenue: 3950000, target: 3500000 },
]

const revenueByType = [
  { name: 'Static Billboards', value: 8500000, color: '#006400' },
  { name: 'Dynamic LED', value: 6200000, color: '#D4AF37' },
  { name: 'Transit Ads', value: 4300000, color: '#2E7D32' },
  { name: 'Digital Screens', value: 5100000, color: '#1565C0' },
  { name: 'Others', value: 2900000, color: '#F57C00' },
]

const agencyRevenue = [
  { agency: 'Paxo AdServices', revenue: 6800000, contribution: 32 },
  { agency: 'TrendAds Nigeria', revenue: 5200000, contribution: 24 },
  { agency: 'Metro Brands', revenue: 4500000, contribution: 21 },
  { agency: 'Premier Ads', revenue: 3100000, contribution: 15 },
  { agency: 'Others', revenue: 1800000, contribution: 8 },
]

export default function RevenueAnalyticsPage() {
  const totalRevenue = 21400000
  const monthlyAverage = totalRevenue / 6
  const growthRate = 15.3
  const projectedAnnual = monthlyAverage * 12

  return (
    <div className="p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
          <DollarSign className="w-8 h-8 text-accent" />
          Revenue Analytics
        </h1>
        <p className="text-muted-foreground mt-2">Track revenue from signage permits and advertisements</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Total Revenue (6 months)</p>
            <p className="text-3xl font-bold text-accent mt-2">₦{(totalRevenue / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-green-600 font-semibold mt-2 flex items-center gap-1">
              <TrendingUp className="w-4 h-4" /> +{growthRate}% vs last year
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Monthly Average</p>
            <p className="text-3xl font-bold text-primary mt-2">₦{(monthlyAverage / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-muted-foreground mt-2">Calculated from 6 months</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Projected Annual</p>
            <p className="text-3xl font-bold text-green-600 mt-2">₦{(projectedAnnual / 1000000).toFixed(1)}M</p>
            <p className="text-xs text-muted-foreground mt-2">Based on current trend</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <p className="text-sm font-medium text-muted-foreground">Target Achievement</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">94%</p>
            <p className="text-xs text-muted-foreground mt-2">Of quarterly target</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-2 gap-4">
        {/* Monthly Revenue vs Target */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Revenue vs Target</CardTitle>
            <CardDescription>Revenue performance against monthly targets</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₦${(value / 1000000).toFixed(1)}M`} />
                <Legend />
                <Bar dataKey="revenue" fill="#006400" name="Actual Revenue" />
                <Bar dataKey="target" fill="#D4AF37" name="Target" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Revenue by Type */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Distribution by Type</CardTitle>
            <CardDescription>Breakdown of revenue sources</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie data={revenueByType} cx="50%" cy="50%" labelLine={false} label={({ name, value }) => `${name}: ₦${(value / 1000000).toFixed(1)}M`} outerRadius={80} fill="#8884d8" dataKey="value">
                  {revenueByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `₦${(value / 1000000).toFixed(1)}M`} />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Trend */}
      <Card>
        <CardHeader>
          <CardTitle>Revenue Trend (6-Month)</CardTitle>
          <CardDescription>Overall revenue growth trajectory</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyRevenue}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip formatter={(value) => `₦${(value / 1000000).toFixed(1)}M`} />
              <Legend />
              <Line type="monotone" dataKey="revenue" stroke="#006400" strokeWidth={3} name="Actual Revenue" dot={{ fill: '#D4AF37', r: 6 }} activeDot={{ r: 8 }} />
              <Line type="monotone" dataKey="target" stroke="#D4AF37" strokeWidth={2} strokeDasharray="5 5" name="Target" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Agencies */}
      <Card>
        <CardHeader>
          <CardTitle>Top Performing Agencies</CardTitle>
          <CardDescription>Agencies by revenue contribution</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {agencyRevenue.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="font-semibold text-foreground">{item.agency}</p>
                  <div className="w-full bg-muted rounded-full h-2 mt-1">
                    <div className="bg-primary h-full rounded-full" style={{ width: `${item.contribution}%` }}></div>
                  </div>
                </div>
                <div className="text-right ml-4">
                  <p className="font-bold text-accent">₦{(item.revenue / 1000000).toFixed(1)}M</p>
                  <p className="text-xs text-muted-foreground">{item.contribution}%</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
