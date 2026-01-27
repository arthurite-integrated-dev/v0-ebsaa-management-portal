'use client'

import React from "react"

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/dashboard/sidebar'
import { Topbar } from '@/components/dashboard/topbar'
import { Footer } from '@/components/dashboard/footer'
import { ChatProvider } from '@/context/chat-context'
import { AIChatsbot } from '@/components/ai-chatbot'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [currentRole, setCurrentRole] = useState<'admin' | 'agency' | 'business'>('admin')
  const [sidebarOpen, setSidebarOpen] = useState(true)

  // Sync role from URL
  useEffect(() => {
    const pathRole = window.location.pathname.split('/')[2] as 'admin' | 'agency' | 'business'
    if (pathRole && ['admin', 'agency', 'business'].includes(pathRole)) {
      setCurrentRole(pathRole)
    }
  }, [])

  const handleRoleChange = (newRole: 'admin' | 'agency' | 'business') => {
    setCurrentRole(newRole)
    window.location.href = `/dashboard/${newRole}`
  }

  return (
    <ChatProvider>
      <div className="flex h-screen bg-background">
        <Sidebar 
          isOpen={sidebarOpen} 
          currentRole={currentRole}
          onRoleChange={handleRoleChange}
        />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Topbar 
            onMenuClick={() => setSidebarOpen(!sidebarOpen)}
            currentRole={currentRole}
            onRoleChange={handleRoleChange}
          />
          <main className="flex-1 overflow-auto">
            {children}
          </main>
          <Footer />
        </div>
      </div>
      <AIChatsbot />
    </ChatProvider>
  )
}
