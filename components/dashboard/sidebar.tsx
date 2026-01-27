'use client'

import Link from 'next/link'
import { 
  LayoutDashboard, 
  BarChart3, 
  AlertCircle, 
  Package, 
  FileText, 
  Zap, 
  MapPin,
  Users,
  Settings,
  LogOut
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface SidebarProps {
  isOpen: boolean
  currentRole: 'admin' | 'agency' | 'business'
  onRoleChange: (role: 'admin' | 'agency' | 'business') => void
}

const adminItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/admin' },
  { icon: FileText, label: 'Permit Requests', href: '/dashboard/admin/permit-requests' },
  { icon: MapPin, label: 'Billboard Inventory', href: '/dashboard/admin/inventory' },
  { icon: BarChart3, label: 'Revenue Analytics', href: '/dashboard/admin/revenue' },
  { icon: AlertCircle, label: 'Complaints & Reports', href: '/dashboard/admin/complaints' },
  { icon: Users, label: 'Users Management', href: '/dashboard/admin/users' },
]

const agencyItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/agency' },
  { icon: Package, label: 'My Installations', href: '/dashboard/agency/installations' },
  { icon: Zap, label: 'Marketplace', href: '/dashboard/agency/marketplace' },
  { icon: FileText, label: 'Applications', href: '/dashboard/agency/applications' },
  { icon: MapPin, label: 'Renewal Calendar', href: '/dashboard/agency/calendar' },
]

const businessItems = [
  { icon: LayoutDashboard, label: 'Dashboard', href: '/dashboard/business' },
  { icon: FileText, label: 'My Signage', href: '/dashboard/business/signage' },
  { icon: Package, label: 'Permits', href: '/dashboard/business/permits' },
  { icon: AlertCircle, label: 'Compliance', href: '/dashboard/business/compliance' },
]

export function Sidebar({ isOpen, currentRole, onRoleChange }: SidebarProps) {
  const items = currentRole === 'admin' ? adminItems : currentRole === 'agency' ? agencyItems : businessItems

  return (
    <aside
      className={cn(
        'bg-sidebar text-sidebar-foreground border-r border-sidebar-border transition-all duration-300 flex flex-col',
        isOpen ? 'w-64' : 'w-20'
      )}
    >
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sidebar-primary rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-sidebar-primary-foreground font-bold text-sm">EB</span>
          </div>
          {isOpen && <span className="font-bold text-lg">EBSAA</span>}
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-6 space-y-2 overflow-y-auto">
        {items.map((item) => {
          const IconComponent = item.icon
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-3 py-2 rounded-lg transition-colors',
                'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
                'text-sidebar-foreground'
              )}
            >
              <IconComponent className="w-5 h-5 flex-shrink-0" />
              {isOpen && <span className="text-sm font-medium truncate">{item.label}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Role Selector */}
      <div className={cn('border-t border-sidebar-border p-3 space-y-2', !isOpen && 'flex flex-col items-center')}>
        {isOpen && <p className="text-xs uppercase font-semibold text-sidebar-accent px-3 mb-2">Switch Role</p>}
        <Button
          variant={currentRole === 'admin' ? 'default' : 'ghost'}
          size={isOpen ? 'sm' : 'icon'}
          onClick={() => onRoleChange('admin')}
          className={cn(isOpen && 'w-full justify-start')}
          title="Admin"
        >
          <div className="w-4 h-4 rounded-full bg-current" />
          {isOpen && <span className="ml-2">Admin</span>}
        </Button>
        <Button
          variant={currentRole === 'agency' ? 'default' : 'ghost'}
          size={isOpen ? 'sm' : 'icon'}
          onClick={() => onRoleChange('agency')}
          className={cn(isOpen && 'w-full justify-start')}
          title="Agency"
        >
          <div className="w-4 h-4 rounded-full bg-current" />
          {isOpen && <span className="ml-2">Agency</span>}
        </Button>
        <Button
          variant={currentRole === 'business' ? 'default' : 'ghost'}
          size={isOpen ? 'sm' : 'icon'}
          onClick={() => onRoleChange('business')}
          className={cn(isOpen && 'w-full justify-start')}
          title="Business"
        >
          <div className="w-4 h-4 rounded-full bg-current" />
          {isOpen && <span className="ml-2">Business</span>}
        </Button>
      </div>

      {/* Footer */}
      <div className={cn('border-t border-sidebar-border p-3 flex', !isOpen && 'flex-col items-center')}>
        <Button variant="ghost" size="icon" className="text-sidebar-accent-foreground" title="Logout">
          <LogOut className="w-5 h-5" />
        </Button>
      </div>
    </aside>
  )
}
