'use client'

import { useState, useEffect } from 'react'
import NileTopo from '@/components/brand/NileTopo'
import Toggle from '@/components/ui/Toggle'
import Button from '@/components/ui/Button'
import Pill from '@/components/ui/Pill'
import VirtualCard from '@/components/brand/VirtualCard'
import { Lock, Unlock } from '@/components/icons'

interface CardData {
  last4: string
  holderName: string
  expiry: string
  network: 'visa' | 'mastercard'
  variant: 'dark' | 'cream'
  frozen: boolean
  monthlyLimit: number
  monthlySpent: number
  dailyLimit: number
  status: string
}

export default function SettingsPage() {
  const [card, setCard] = useState<CardData | null>(null)
  const [toggles, setToggles] = useState({
    online: true,
    subscriptions: true,
    atm: false,
    notifications: true,
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetch('/api/card')
      .then((r) => r.json())
      .then((d) => setCard(d.data))
  }, [])

  const handleFreeze = async () => {
    if (!card) return
    setLoading(true)
    try {
      const action = card.frozen ? 'unfreeze' : 'freeze'
      const res = await fetch('/api/card', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action }),
      })
      const data = await res.json()
      setCard(data.data)
    } finally {
      setLoading(false)
    }
  }

  const isFrozen = card?.frozen

  return (
    <div style={{ padding: '32px', maxWidth: 640 }}>
      <h1
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 28,
          fontStyle: 'italic',
          color: '#0B1B2E',
          margin: 0,
          marginBottom: 28,
        }}
      >
        Card controls
      </h1>

      {/* Hero freeze card */}
      <div
        style={{
          background: isFrozen
            ? 'linear-gradient(135deg, #142640 0%, #2E7AAE 100%)'
            : 'linear-gradient(135deg, #0B1B2E 0%, #142640 100%)',
          borderRadius: 20,
          padding: '28px 28px',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: 20,
          transition: 'background 0.4s ease',
        }}
      >
        <NileTopo width={640} height={220} color="#C9A24A" opacity={0.18} lines={7} seed={8} />
        <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <Pill
              color={isFrozen ? '#2E7AAE' : '#3FA66A'}
              background={isFrozen ? 'rgba(46,122,174,0.2)' : 'rgba(63,166,106,0.15)'}
              size="sm"
            >
              {isFrozen ? 'FROZEN' : 'ACTIVE'}
            </Pill>
            <div style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 22, fontStyle: 'italic', color: '#F5EEDC', marginTop: 12 }}>
              {isFrozen ? 'Card is frozen' : 'Card is active'}
            </div>
            <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 13, color: '#7A8595', marginTop: 4 }}>
              {isFrozen ? 'No transactions can be made while frozen' : 'All transactions are enabled'}
            </div>
            <button
              onClick={handleFreeze}
              disabled={loading}
              style={{
                marginTop: 16,
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 22px',
                borderRadius: 10,
                border: `1px solid ${isFrozen ? '#C9A24A' : 'rgba(201,84,74,0.4)'}`,
                background: isFrozen ? 'rgba(201,162,74,0.12)' : 'rgba(201,84,74,0.1)',
                cursor: 'pointer',
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 13,
                fontWeight: 500,
                color: isFrozen ? '#C9A24A' : '#C9544A',
                transition: 'all 0.15s',
              }}
            >
              {isFrozen ? <Unlock size={15} /> : <Lock size={15} />}
              {isFrozen ? 'Unfreeze card' : 'Freeze card'}
            </button>
          </div>
          <VirtualCard
            width={160}
            height={101}
            number={`000000000000${card?.last4 || '0000'}`}
            holder={card?.holderName || 'CARD HOLDER'}
            exp={card?.expiry || '04/29'}
            variant={card?.variant || 'dark'}
            revealed={false}
            network={card?.network || 'visa'}
          />
        </div>
      </div>

      {/* Spending limits */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 16,
          padding: '20px 22px',
          boxShadow: '0 1px 6px rgba(11,27,46,0.07)',
          marginBottom: 16,
        }}
      >
        <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 14, fontWeight: 600, color: '#0B1B2E', marginBottom: 18 }}>
          Spending limits
        </div>

        {[
          { label: 'Daily limit', value: card?.dailyLimit || 200, used: 0, max: card?.dailyLimit || 200 },
          { label: 'Monthly limit', value: card?.monthlyLimit || 1000, used: card?.monthlySpent || 0, max: card?.monthlyLimit || 1000 },
        ].map(({ label, value, used, max }) => (
          <div key={label} style={{ marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
              <span style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 13, color: '#3A4859' }}>{label}</span>
              <span style={{ fontFamily: "'Geist Mono', ui-monospace, monospace", fontSize: 13, color: '#0B1B2E' }}>
                ${used} / ${value}
              </span>
            </div>
            <div style={{ height: 6, background: '#EDE5CF', borderRadius: 100, overflow: 'hidden' }}>
              <div
                style={{
                  height: '100%',
                  width: `${Math.min(100, (used / max) * 100)}%`,
                  background: used / max > 0.8 ? '#D9933A' : '#C9A24A',
                  borderRadius: 100,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Toggle controls */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 16,
          padding: '20px 22px',
          boxShadow: '0 1px 6px rgba(11,27,46,0.07)',
          marginBottom: 16,
        }}
      >
        <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 14, fontWeight: 600, color: '#0B1B2E', marginBottom: 18 }}>
          Transaction types
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {[
            { key: 'online' as const, label: 'Online payments', desc: 'Purchases on websites and apps' },
            { key: 'subscriptions' as const, label: 'Subscriptions', desc: 'Recurring charges and memberships' },
            { key: 'atm' as const, label: 'ATM withdrawals', desc: 'Currently disabled for this card' },
            { key: 'notifications' as const, label: 'Transaction alerts', desc: 'Get notified for every transaction' },
          ].map(({ key, label, desc }) => (
            <div key={key} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 14, color: '#0B1B2E', marginBottom: 2 }}>
                  {label}
                </div>
                <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 11, color: '#B6BCC7' }}>
                  {desc}
                </div>
              </div>
              <Toggle
                checked={toggles[key]}
                onChange={(v) => setToggles((prev) => ({ ...prev, [key]: v }))}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Allowed regions */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 16,
          padding: '20px 22px',
          boxShadow: '0 1px 6px rgba(11,27,46,0.07)',
          marginBottom: 24,
        }}
      >
        <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 14, fontWeight: 600, color: '#0B1B2E', marginBottom: 14 }}>
          Allowed regions
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {['🇺🇸 US', '🇬🇧 UK', '🇦🇪 UAE', '🇩🇪 DE', '🇸🇦 KSA'].map((r) => (
            <span
              key={r}
              style={{
                padding: '5px 12px',
                borderRadius: 100,
                background: 'rgba(201,162,74,0.1)',
                border: '1px solid rgba(201,162,74,0.25)',
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 12,
                color: '#3A4859',
              }}
            >
              {r}
            </span>
          ))}
          <span
            style={{
              padding: '5px 12px',
              borderRadius: 100,
              border: '1.5px dashed #EDE5CF',
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 12,
              color: '#B6BCC7',
              cursor: 'pointer',
            }}
          >
            + Add region
          </span>
        </div>
      </div>

      {/* Danger zone */}
      <Button
        variant="danger"
        fullWidth
        style={{ borderRadius: 12 }}
        onClick={() => confirm('Are you sure you want to cancel and re-issue your card? This cannot be undone.')}
      >
        Cancel card &amp; re-issue
      </Button>
    </div>
  )
}
