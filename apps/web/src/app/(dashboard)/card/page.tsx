'use client'

import { useState, useEffect } from 'react'
import VirtualCard from '@/components/brand/VirtualCard'
import NileTopo from '@/components/brand/NileTopo'
import Pill from '@/components/ui/Pill'
import { Eye, EyeOff, Copy, Lock, Unlock } from '@/components/icons'

interface CardData {
  last4: string
  holderName: string
  expiry: string
  number?: string
  cvc?: string
  network: 'visa' | 'mastercard'
  variant: 'dark' | 'cream'
  frozen: boolean
  monthlyLimit: number
  monthlySpent: number
  dailyLimit: number
  status: string
}

export default function CardPage() {
  const [card, setCard] = useState<CardData | null>(null)
  const [revealed, setRevealed] = useState(false)
  const [revealedData, setRevealedData] = useState<{ number: string; cvc: string } | null>(null)
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    fetch('/api/card')
      .then((r) => r.json())
      .then((d) => setCard(d.data))
      .finally(() => setLoading(false))
  }, [])

  const handleReveal = async () => {
    if (revealed) {
      setRevealed(false)
      setRevealedData(null)
      return
    }
    setActionLoading(true)
    try {
      const res = await fetch('/api/card', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'reveal' }),
      })
      const data = await res.json()
      setRevealedData({ number: data.data.number, cvc: data.data.cvc })
      setRevealed(true)
    } finally {
      setActionLoading(false)
    }
  }

  const handleFreeze = async () => {
    if (!card) return
    setActionLoading(true)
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
      setActionLoading(false)
    }
  }

  const handleCopy = () => {
    const num = revealedData?.number || card?.last4 || ''
    navigator.clipboard.writeText(num).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const spentPct = card ? (card.monthlySpent / card.monthlyLimit) * 100 : 0

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #0B1B2E 0%, #142640 55%, #1E3556 100%)',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <NileTopo width={900} height={900} color="#C9A24A" opacity={0.22} lines={9} seed={6} />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          padding: '40px 48px',
          maxWidth: 600,
        }}
      >
        <h1
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 28,
            fontStyle: 'italic',
            color: '#F5EEDC',
            margin: 0,
            marginBottom: 32,
          }}
        >
          Virtual Card
        </h1>

        {/* Large card */}
        <div style={{ display: 'flex', justifyContent: 'flex-start', marginBottom: 28 }}>
          <VirtualCard
            width={340}
            height={215}
            number={revealedData?.number || `000000000000${card?.last4 || '0000'}`}
            holder={card?.holderName || 'CARD HOLDER'}
            exp={card?.expiry || '04/29'}
            cvc={revealedData?.cvc || '•••'}
            variant={card?.variant || 'dark'}
            revealed={revealed}
            network={card?.network || 'visa'}
          />
        </div>

        {/* Status */}
        <div style={{ marginBottom: 20 }}>
          <Pill
            color={card?.frozen ? '#C9544A' : '#3FA66A'}
            background={card?.frozen ? 'rgba(201,84,74,0.15)' : 'rgba(63,166,106,0.15)'}
          >
            {loading ? 'Loading...' : card?.frozen ? 'FROZEN' : 'ACTIVE'}
          </Pill>
        </div>

        {/* Action buttons */}
        <div style={{ display: 'flex', gap: 12, marginBottom: 32 }}>
          {[
            {
              label: revealed ? 'Hide' : 'Reveal',
              icon: revealed ? <EyeOff size={16} /> : <Eye size={16} />,
              onClick: handleReveal,
            },
            {
              label: copied ? 'Copied!' : 'Copy',
              icon: <Copy size={16} />,
              onClick: handleCopy,
            },
            {
              label: card?.frozen ? 'Unfreeze' : 'Freeze',
              icon: card?.frozen ? <Unlock size={16} /> : <Lock size={16} />,
              onClick: handleFreeze,
              danger: !card?.frozen,
            },
          ].map(({ label, icon, onClick, danger }) => (
            <button
              key={label}
              onClick={onClick}
              disabled={actionLoading}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                padding: '12px 16px',
                borderRadius: 12,
                border: `1px solid ${danger ? 'rgba(201,84,74,0.3)' : 'rgba(255,255,255,0.12)'}`,
                background: danger ? 'rgba(201,84,74,0.08)' : 'rgba(255,255,255,0.06)',
                cursor: 'pointer',
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 13,
                fontWeight: 500,
                color: danger ? '#C9544A' : '#F5EEDC',
                transition: 'all 0.15s',
              }}
            >
              {icon}
              {label}
            </button>
          ))}
        </div>

        {/* Card details section */}
        <div
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 16,
            padding: '20px 22px',
            marginBottom: 24,
          }}
        >
          <div
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 12,
              fontWeight: 600,
              color: '#7A8595',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              marginBottom: 16,
            }}
          >
            Card details
          </div>

          {[
            { label: 'Card number', value: revealed ? (revealedData?.number || '').replace(/(.{4})/g, '$1 ').trim() : `•••• •••• •••• ${card?.last4}` },
            { label: 'Expiry', value: card?.expiry || '—' },
            { label: 'CVC', value: revealed ? (revealedData?.cvc || '—') : '•••' },
            { label: 'Network', value: card?.network === 'visa' ? 'Nile·Pay (Visa)' : 'Mastercard' },
          ].map(({ label, value }) => (
            <div
              key={label}
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                padding: '10px 0',
                borderBottom: '1px solid rgba(255,255,255,0.06)',
              }}
            >
              <span
                style={{
                  fontFamily: "'Geist', system-ui, sans-serif",
                  fontSize: 13,
                  color: '#7A8595',
                }}
              >
                {label}
              </span>
              <span
                style={{
                  fontFamily: "'Geist Mono', ui-monospace, monospace",
                  fontSize: 13,
                  color: '#F5EEDC',
                  letterSpacing: '0.04em',
                }}
              >
                {value}
              </span>
            </div>
          ))}
        </div>

        {/* Monthly spend */}
        <div
          style={{
            background: 'rgba(255,255,255,0.06)',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: 16,
            padding: '20px 22px',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 13,
                color: '#B6BCC7',
              }}
            >
              Monthly spend
            </span>
            <span
              style={{
                fontFamily: "'Geist Mono', ui-monospace, monospace",
                fontSize: 13,
                color: '#F5EEDC',
              }}
            >
              ${card?.monthlySpent || 0} / ${card?.monthlyLimit || 1000}
            </span>
          </div>
          <div
            style={{
              height: 6,
              background: 'rgba(255,255,255,0.1)',
              borderRadius: 100,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${spentPct}%`,
                background: spentPct > 80 ? '#D9933A' : '#C9A24A',
                borderRadius: 100,
                transition: 'width 0.3s ease',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
