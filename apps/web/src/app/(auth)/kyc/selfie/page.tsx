'use client'

import { useRouter } from 'next/navigation'
import NileTopo from '@/components/brand/NileTopo'
import Button from '@/components/ui/Button'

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
            background: i < current ? '#C9A24A' : 'rgba(255,255,255,0.15)',
            transition: 'background 0.3s',
          }}
        />
      ))}
    </div>
  )
}

export default function KYCSelfie() {
  const router = useRouter()

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #0B1B2E 0%, #142640 100%)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        padding: '36px 24px 32px',
        maxWidth: 480,
        margin: '0 auto',
      }}
    >
      <NileTopo width={480} height={900} color="#C9A24A" opacity={0.22} lines={8} seed={4} />

      <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column' }}>
        <StepIndicator current={3} total={4} />

        <h1
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 28,
            fontStyle: 'italic',
            color: '#F5EEDC',
            margin: 0,
            marginBottom: 8,
          }}
        >
          Take a selfie
        </h1>
        <p
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 14,
            color: '#7A8595',
            margin: 0,
            marginBottom: 32,
          }}
        >
          Make sure your face is fully visible, well-lit, and centred.
        </p>

        {/* Face frame */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ position: 'relative', width: 240, height: 300 }}>
            {/* Dashed gold ellipse */}
            <svg width={240} height={300} viewBox="0 0 240 300" style={{ position: 'absolute', inset: 0 }}>
              <ellipse
                cx="120"
                cy="150"
                rx="105"
                ry="135"
                fill="none"
                stroke="#C9A24A"
                strokeWidth="2"
                strokeDasharray="8 6"
                opacity={0.8}
              />
            </svg>

            {/* Face silhouette */}
            <div
              style={{
                position: 'absolute',
                inset: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width={160} height={200} viewBox="0 0 160 200" fill="none" opacity={0.2}>
                {/* Head */}
                <ellipse cx="80" cy="75" rx="52" ry="60" fill="#7A8595" />
                {/* Neck */}
                <rect x="66" y="130" width="28" height="30" rx="4" fill="#7A8595" />
                {/* Shoulders */}
                <path d="M 20 195 Q 30 155 66 148 Q 80 145 94 148 Q 130 155 140 195 Z" fill="#7A8595" />
              </svg>
            </div>
          </div>
        </div>

        {/* Status chips */}
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 16 }}>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 100,
              background: 'rgba(63,166,106,0.15)',
              border: '1px solid rgba(63,166,106,0.3)',
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 12,
              color: '#3FA66A',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            ● Good lighting
          </span>
          <span
            style={{
              padding: '6px 14px',
              borderRadius: 100,
              background: 'rgba(63,166,106,0.15)',
              border: '1px solid rgba(63,166,106,0.3)',
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 12,
              color: '#3FA66A',
              display: 'flex',
              alignItems: 'center',
              gap: 5,
            }}
          >
            ● Face centred
          </span>
        </div>

        {/* Turn instruction */}
        <div
          style={{
            textAlign: 'center',
            padding: '10px 20px',
            background: 'rgba(201,162,74,0.1)',
            border: '1px solid rgba(201,162,74,0.25)',
            borderRadius: 100,
            marginBottom: 28,
          }}
        >
          <span
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 13,
              color: '#C9A24A',
            }}
          >
            Now turn your head slowly →
          </span>
        </div>

        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={() => router.push('/dashboard')}
        >
          Complete verification
        </Button>
      </div>
    </div>
  )
}
