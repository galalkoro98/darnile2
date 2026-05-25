'use client'

import { Plus } from '@/components/icons'
import Link from 'next/link'

interface Contact {
  name: string
  initials: string
  phone?: string
}

const demoContacts: Contact[] = [
  { name: 'Layla H.', initials: 'LH' },
  { name: 'Omar M.', initials: 'OM' },
  { name: 'Sara K.', initials: 'SK' },
  { name: 'Ahmed T.', initials: 'AT' },
]

export default function QuickSend() {
  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: 16,
        padding: '16px 18px',
        boxShadow: '0 1px 6px rgba(11,27,46,0.07)',
      }}
    >
      <div
        style={{
          fontFamily: "'Geist', system-ui, sans-serif",
          fontSize: 13,
          fontWeight: 600,
          color: '#0B1B2E',
          marginBottom: 14,
        }}
      >
        Quick Send
      </div>

      <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
        {demoContacts.map((contact) => (
          <Link
            key={contact.name}
            href="/send"
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 6,
              textDecoration: 'none',
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #0B1B2E, #1E3556)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 13,
                fontWeight: 600,
                color: '#C9A24A',
              }}
            >
              {contact.initials}
            </div>
            <span
              style={{
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 10,
                color: '#7A8595',
                textAlign: 'center',
              }}
            >
              {contact.name}
            </span>
          </Link>
        ))}

        {/* New button */}
        <Link
          href="/send"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 6,
            textDecoration: 'none',
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              border: '1.5px dashed #EDE5CF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Plus size={16} color="#B6BCC7" />
          </div>
          <span
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 10,
              color: '#B6BCC7',
            }}
          >
            New
          </span>
        </Link>
      </div>
    </div>
  )
}
