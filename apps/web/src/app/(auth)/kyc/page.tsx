'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Wordmark from '@/components/brand/Wordmark'
import Button from '@/components/ui/Button'
import { Camera, Shield } from '@/components/icons'

function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div style={{ display: 'flex', gap: 6, marginBottom: 28 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            flex: 1,
            height: 4,
            borderRadius: 100,
            background: i < current ? '#C9A24A' : '#EDE5CF',
            transition: 'background 0.3s',
          }}
        />
      ))}
    </div>
  )
}

export default function KYCPage() {
  const router = useRouter()
  const [frontCaptured, setFrontCaptured] = useState(false)
  const [backCaptured, setBackCaptured] = useState(false)

  const canContinue = frontCaptured

  return (
    <div
      style={{
        background: '#FAF7F0',
        minHeight: '100vh',
        padding: '36px 24px',
        maxWidth: 480,
        margin: '0 auto',
      }}
    >
      <div style={{ marginBottom: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
        <Wordmark size={22} color="#C9A24A" withFlow={false} />
      </div>

      <StepIndicator current={2} total={4} />

      <h1
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 28,
          fontStyle: 'italic',
          color: '#0B1B2E',
          margin: 0,
          marginBottom: 8,
          lineHeight: 1.2,
        }}
      >
        Photograph your National ID
      </h1>
      <p
        style={{
          fontFamily: "'Geist', system-ui, sans-serif",
          fontSize: 14,
          color: '#7A8595',
          margin: 0,
          marginBottom: 28,
        }}
      >
        Place your ID flat and ensure all corners are visible. Good lighting helps.
      </p>

      {/* Upload zones */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 24 }}>
        {/* Front side */}
        <button
          onClick={() => setFrontCaptured(true)}
          style={{
            width: '100%',
            height: 130,
            borderRadius: 14,
            border: `2px dashed ${frontCaptured ? '#3FA66A' : '#C9A24A'}`,
            background: frontCaptured ? 'rgba(63,166,106,0.06)' : 'transparent',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            transition: 'all 0.2s',
          }}
        >
          <Camera size={28} color={frontCaptured ? '#3FA66A' : '#C9A24A'} />
          <span
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 14,
              fontWeight: 500,
              color: frontCaptured ? '#3FA66A' : '#C9A24A',
            }}
          >
            {frontCaptured ? 'Front side captured ✓' : 'Front side — tap to photograph'}
          </span>
        </button>

        {/* Back side */}
        <button
          onClick={() => setBackCaptured(true)}
          style={{
            width: '100%',
            height: 130,
            borderRadius: 14,
            border: `2px ${backCaptured ? 'dashed' : 'solid'} ${backCaptured ? '#3FA66A' : '#1E3556'}`,
            background: backCaptured ? 'rgba(63,166,106,0.06)' : '#142640',
            cursor: 'pointer',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
            transition: 'all 0.2s',
          }}
        >
          <Camera size={28} color={backCaptured ? '#3FA66A' : '#7A8595'} />
          <span
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 14,
              fontWeight: 500,
              color: backCaptured ? '#3FA66A' : '#7A8595',
            }}
          >
            {backCaptured ? 'Back side captured ✓' : 'Back side — tap to photograph'}
          </span>
        </button>
      </div>

      {/* Privacy note */}
      <div
        style={{
          display: 'flex',
          gap: 8,
          padding: '12px 14px',
          background: 'rgba(201,162,74,0.06)',
          border: '1px solid rgba(201,162,74,0.2)',
          borderRadius: 10,
          marginBottom: 28,
        }}
      >
        <div style={{ flexShrink: 0, marginTop: 1 }}>
          <Shield size={16} color="#C9A24A" />
        </div>
        <span
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 12,
            color: '#7A8595',
            lineHeight: 1.5,
          }}
        >
          Your ID is encrypted and stored securely. We comply with PCI-DSS and never share your data without consent.
        </span>
      </div>

      <Button
        variant="primary"
        size="lg"
        fullWidth
        disabled={!canContinue}
        onClick={() => router.push('/kyc/selfie')}
      >
        Continue →
      </Button>

      <div style={{ textAlign: 'center', marginTop: 16 }}>
        <button
          onClick={() => router.push('/dashboard')}
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 13,
            color: '#7A8595',
            background: 'none',
            border: 'none',
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >
          Skip for now
        </button>
      </div>
    </div>
  )
}
