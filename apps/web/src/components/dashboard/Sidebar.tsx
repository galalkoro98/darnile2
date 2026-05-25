'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import NileTopo from '@/components/brand/NileTopo'
import Wordmark from '@/components/brand/Wordmark'
import { Home, CardIcon, Send, TopUp, History, Settings } from '@/components/icons'

interface SidebarProps {
  user?: {
    name: string
    phone: string
  }
}

const navItems = [
  { label: 'Overview', href: '/dashboard', icon: Home },
  { label: 'Card', href: '/card', icon: CardIcon },
  { label: 'Send', href: '/send', icon: Send },
  { label: 'Top-up', href: '/topup', icon: TopUp },
  { label: 'Activity', href: '/activity', icon: History },
  { label: 'Settings', href: '/settings', icon: Settings },
]

export default function Sidebar({ user }: SidebarProps) {
  const pathname = usePathname()

  const initials = user?.name
    ? user.name
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '?'

  return (
    <nav
      style={{
        width: 240,
        minHeight: '100vh',
        background: '#0B1B2E',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        flexShrink: 0,
        overflow: 'hidden',
      }}
    >
      <NileTopo width={240} height={800} color="#C9A24A" opacity={0.18} lines={9} seed={2} />

      {/* Wordmark */}
      <div style={{ padding: '28px 24px 8px' }}>
        <Wordmark size={26} color="#C9A24A" withFlow={true} />
      </div>

      {/* Nav items */}
      <div style={{ flex: 1, padding: '16px 12px', display: 'flex', flexDirection: 'column', gap: 2 }}>
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            href === '/dashboard'
              ? pathname === '/dashboard'
              : pathname.startsWith(href)

          return (
            <Link
              key={href}
              href={href}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '10px 14px',
                borderRadius: 10,
                textDecoration: 'none',
                background: isActive ? 'rgba(201,162,74,0.14)' : 'transparent',
                color: isActive ? '#C9A24A' : '#B6BCC7',
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 14,
                fontWeight: isActive ? 500 : 400,
                transition: 'all 0.15s',
              }}
            >
              <Icon size={18} color={isActive ? '#C9A24A' : '#7A8595'} />
              {label}
            </Link>
          )
        })}
      </div>

      {/* User card */}
      <div
        style={{
          margin: 12,
          padding: '12px 14px',
          borderRadius: 12,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.08)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
        }}
      >
        <div
          style={{
            width: 36,
            height: 36,
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #C9A24A, #D9B86A)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 13,
            fontWeight: 600,
            color: '#0B1B2E',
            flexShrink: 0,
          }}
        >
          {initials}
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 13,
              fontWeight: 500,
              color: '#F5EEDC',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {user?.name || 'User'}
          </div>
          <div
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 11,
              color: '#7A8595',
              marginTop: 1,
            }}
          >
            {user?.phone || ''}
          </div>
        </div>
      </div>
    </nav>
  )
}
