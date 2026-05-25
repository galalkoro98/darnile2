'use client'

import { ReactNode } from 'react'
import Sidebar from '@/components/dashboard/Sidebar'

interface DashboardLayoutProps {
  children: ReactNode
  user?: {
    name: string
    phone: string
  }
  lang?: 'en' | 'ar'
}

export default function DashboardLayout({ children, user, lang = 'en' }: DashboardLayoutProps) {
  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: '#FAF7F0',
        direction: lang === 'ar' ? 'rtl' : 'ltr',
      }}
    >
      <Sidebar user={user} />
      <main
        style={{
          flex: 1,
          minWidth: 0,
          overflowY: 'auto',
        }}
      >
        {children}
      </main>
    </div>
  )
}
