'use client'

import { useState } from 'react'
import VirtualCard from '@/components/brand/VirtualCard'
import Pill from '@/components/ui/Pill'
import { Eye, EyeOff, Copy, Lock, Unlock } from '@/components/icons'

interface CardPreviewProps {
  cardData?: {
    last4: string
    holderName: string
    expiry: string
    number?: string
    cvc?: string
    network: 'visa' | 'mastercard'
    variant: 'dark' | 'cream'
    frozen: boolean
    status: string
  }
  onReveal?: () => Promise<{ number: string; cvc: string } | null>
  onFreeze?: () => Promise<void>
  onCopy?: (text: string) => void
}

export default function CardPreview({ cardData, onReveal, onFreeze, onCopy }: CardPreviewProps) {
  const [revealed, setRevealed] = useState(false)
  const [revealedData, setRevealedData] = useState<{ number: string; cvc: string } | null>(null)
  const [loading, setLoading] = useState(false)

  const handleReveal = async () => {
    if (revealed) {
      setRevealed(false)
      setRevealedData(null)
      return
    }
    if (onReveal) {
      setLoading(true)
      try {
        const data = await onReveal()
        setRevealedData(data)
        setRevealed(true)
      } finally {
        setLoading(false)
      }
    } else {
      setRevealed((v) => !v)
    }
  }

  const handleFreeze = async () => {
    if (onFreeze) {
      setLoading(true)
      try {
        await onFreeze()
      } finally {
        setLoading(false)
      }
    }
  }

  const handleCopy = () => {
    const num = revealedData?.number || cardData?.last4 || ''
    if (onCopy) onCopy(num)
    else navigator.clipboard.writeText(num).catch(() => {})
  }

  const displayNumber = revealedData?.number || `000000000000${cardData?.last4 || '0000'}`
  const displayCvc = revealedData?.cvc || '•••'
  const isFrozen = cardData?.frozen

  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: 18,
        padding: 20,
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        boxShadow: '0 2px 12px rgba(11,27,46,0.08)',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 14,
            fontWeight: 600,
            color: '#0B1B2E',
          }}
        >
          Your card
        </span>
        <Pill
          color={isFrozen ? '#C9544A' : '#3FA66A'}
          background={isFrozen ? 'rgba(201,84,74,0.1)' : 'rgba(63,166,106,0.1)'}
          size="sm"
        >
          {isFrozen ? 'FROZEN' : 'ACTIVE'}
        </Pill>
      </div>

      {/* Card */}
      <VirtualCard
        width={280}
        height={177}
        number={displayNumber}
        holder={cardData?.holderName || 'CARD HOLDER'}
        exp={cardData?.expiry || '04/29'}
        cvc={displayCvc}
        variant={cardData?.variant || 'dark'}
        revealed={revealed}
        network={cardData?.network || 'visa'}
      />

      {/* Actions */}
      <div style={{ display: 'flex', gap: 8 }}>
        <button
          onClick={handleReveal}
          disabled={loading}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            padding: '9px 12px',
            borderRadius: 9,
            border: '1px solid #EDE5CF',
            background: 'transparent',
            cursor: 'pointer',
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 12,
            fontWeight: 500,
            color: '#3A4859',
            transition: 'all 0.15s',
          }}
        >
          {revealed ? <EyeOff size={14} /> : <Eye size={14} />}
          {revealed ? 'Hide' : 'Reveal'}
        </button>

        <button
          onClick={handleCopy}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            padding: '9px 12px',
            borderRadius: 9,
            border: '1px solid #EDE5CF',
            background: 'transparent',
            cursor: 'pointer',
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 12,
            fontWeight: 500,
            color: '#3A4859',
            transition: 'all 0.15s',
          }}
        >
          <Copy size={14} />
          Copy
        </button>

        <button
          onClick={handleFreeze}
          disabled={loading}
          style={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 6,
            padding: '9px 12px',
            borderRadius: 9,
            border: `1px solid ${isFrozen ? 'rgba(201,84,74,0.3)' : '#EDE5CF'}`,
            background: isFrozen ? 'rgba(201,84,74,0.06)' : 'transparent',
            cursor: 'pointer',
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 12,
            fontWeight: 500,
            color: isFrozen ? '#C9544A' : '#3A4859',
            transition: 'all 0.15s',
          }}
        >
          {isFrozen ? <Unlock size={14} /> : <Lock size={14} />}
          {isFrozen ? 'Unfreeze' : 'Freeze'}
        </button>
      </div>
    </div>
  )
}
