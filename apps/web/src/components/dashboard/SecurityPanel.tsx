'use client'

import NileTopo from '@/components/brand/NileTopo'
import { Shield, Check } from '@/components/icons'

interface SecurityPanelProps {
  kycStatus?: string
  twoFaEnabled?: boolean
}

export default function SecurityPanel({ kycStatus = 'pending', twoFaEnabled = false }: SecurityPanelProps) {
  const items = [
    { label: 'Email verified', done: true },
    { label: 'Phone verified', done: true },
    { label: '2FA enabled', done: twoFaEnabled },
    { label: 'KYC approved', done: kycStatus === 'verified' },
    { label: 'End-to-end encrypted', done: true },
  ]

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #0B1B2E 0%, #142640 100%)',
        borderRadius: 16,
        padding: '18px 18px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <NileTopo width={260} height={160} color="#C9A24A" opacity={0.15} lines={6} seed={7} />

      <div style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
          <Shield size={18} color="#C9A24A" />
          <span
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 13,
              fontWeight: 600,
              color: '#F5EEDC',
            }}
          >
            Security
          </span>
        </div>

        <div
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 15,
            fontStyle: 'italic',
            color: '#F5EEDC',
            marginBottom: 14,
            lineHeight: 1.35,
          }}
        >
          Your account is fully secured
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {items.map(({ label, done }) => (
            <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  background: done ? 'rgba(63,166,106,0.2)' : 'rgba(255,255,255,0.06)',
                  border: `1px solid ${done ? '#3FA66A' : 'rgba(255,255,255,0.12)'}`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {done && <Check size={10} color="#3FA66A" strokeWidth={2.5} />}
              </div>
              <span
                style={{
                  fontFamily: "'Geist', system-ui, sans-serif",
                  fontSize: 12,
                  color: done ? '#B6BCC7' : '#7A8595',
                }}
              >
                {label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
