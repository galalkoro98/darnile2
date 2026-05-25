import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import NileTopo from '@/components/brand/NileTopo'
import Wordmark from '@/components/brand/Wordmark'
import { Shield } from '@/components/icons'
import Link from 'next/link'

export default async function HomePage() {
  const session = await getSession()
  if (session) {
    redirect('/dashboard')
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(160deg, #0B1B2E 0%, #142640 50%, #1E3556 100%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '48px 24px',
      }}
    >
      <NileTopo width={1200} height={900} color="#C9A24A" opacity={0.3} lines={11} seed={2} />

      {/* Radial sheen */}
      <div
        style={{
          position: 'absolute',
          top: -120,
          left: '50%',
          transform: 'translateX(-50%)',
          width: 600,
          height: 400,
          background: 'radial-gradient(ellipse at center, rgba(201,162,74,0.12) 0%, transparent 65%)',
          pointerEvents: 'none',
        }}
      />

      <div
        style={{
          position: 'relative',
          zIndex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 0,
          maxWidth: 520,
          width: '100%',
          textAlign: 'center',
        }}
      >
        <Wordmark size={64} color="#C9A24A" withFlow={true} />

        <div
          style={{
            marginTop: 36,
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 42,
            fontStyle: 'italic',
            color: '#F5EEDC',
            lineHeight: 1.15,
            letterSpacing: '-0.01em',
          }}
        >
          Your hard-currency
          <br />
          wallet for Sudan
        </div>

        <div
          style={{
            marginTop: 18,
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 16,
            color: '#7A8595',
            lineHeight: 1.6,
            maxWidth: 380,
          }}
        >
          Send USD, receive a virtual card, and protect your savings from currency depreciation — built for Sudanese diaspora.
        </div>

        <div
          style={{
            marginTop: 40,
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            width: '100%',
            maxWidth: 340,
          }}
        >
          <Link
            href="/register"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '15px 32px',
              borderRadius: 12,
              background: '#C9A24A',
              color: '#0B1B2E',
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 15,
              fontWeight: 600,
              textDecoration: 'none',
              letterSpacing: '0.01em',
              transition: 'all 0.15s',
            }}
          >
            Get started
          </Link>

          <Link
            href="/login"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '15px 32px',
              borderRadius: 12,
              background: 'transparent',
              color: '#F5EEDC',
              border: '1.5px solid rgba(245,238,220,0.25)',
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 15,
              fontWeight: 400,
              textDecoration: 'none',
              transition: 'all 0.15s',
            }}
          >
            Sign in
          </Link>
        </div>

        {/* Trust footer */}
        <div
          style={{
            marginTop: 48,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Shield size={14} color="#7A8595" />
          <span
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 11,
              color: '#7A8595',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            Licensed · End-to-End Encrypted
          </span>
        </div>
      </div>
    </div>
  )
}
