'use client'

import { Menu } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import Link from 'next/link'
import Image from 'next/image'
import { Home } from 'lucide-react' // Import Home component

interface TopbarProps {
  onMenuClick: () => void
  currentRole: 'admin' | 'agency' | 'business'
  onRoleChange: (role: 'admin' | 'agency' | 'business') => void
}

const roleInfo = {
  admin: {
    title: 'Government Official',
    color: 'bg-green-600',
    badge: 'ADMIN'
  },
  agency: {
    title: 'Advertising Agency',
    color: 'bg-amber-600',
    badge: 'AGENCY'
  },
  business: {
    title: 'Business Owner',
    color: 'bg-slate-600',
    badge: 'BUSINESS'
  }
}

export function Topbar({ onMenuClick, currentRole, onRoleChange }: TopbarProps) {
  const info = roleInfo[currentRole]

  return (
    <header className="border-b border-border bg-card shadow-sm sticky top-0 z-40">
      <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
        {/* Left Section */}
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={onMenuClick}
            className="text-foreground"
          >
            <Menu className="w-5 h-5" />
          </Button>
          <Link href="/" className="flex items-center gap-3 hover:opacity-90 transition">
            <Image
              src="/images/ebonyi-state-logo.png"
              alt="Ebonyi State Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="font-bold text-foreground hidden sm:inline text-sm">EBONYI STATE<br />SIGNAGE & ADVERTISEMENT</span>
          </Link>
        </div>

        {/* Center - Current Role Display */}
        <div className="flex items-center gap-3">
          <span className="text-sm text-muted-foreground">Current Role:</span>
          <div className={cn('px-3 py-1 rounded-full text-white text-sm font-semibold', info.color)}>
            {info.badge}
          </div>
        </div>

        {/* Right Section - Role Switcher & Menu */}
        <div className="flex items-center gap-4">
          {/* Demo Role Switcher */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="text-sm font-semibold border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                Demo Role Switcher
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <DropdownMenuLabel>Select Demo Role</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem
                onClick={() => onRoleChange('admin')}
                className={currentRole === 'admin' ? 'bg-green-100 text-green-900' : ''}
              >
                <div className="w-3 h-3 rounded-full bg-green-600 mr-2" />
                Government Official
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onRoleChange('agency')}
                className={currentRole === 'agency' ? 'bg-amber-100 text-amber-900' : ''}
              >
                <div className="w-3 h-3 rounded-full bg-amber-600 mr-2" />
                Advertising Agency
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onRoleChange('business')}
                className={currentRole === 'business' ? 'bg-slate-100 text-slate-900' : ''}
              >
                <div className="w-3 h-3 rounded-full bg-slate-600 mr-2" />
                Business Owner
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>

          {/* User Menu */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="ghost"
                className="w-10 h-10 rounded-full bg-secondary text-secondary-foreground font-semibold"
              >
                U
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}

function cn(...classes: (string | boolean | undefined)[]) {
  return classes.filter(Boolean).join(' ')
}
