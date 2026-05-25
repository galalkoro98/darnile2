'use client'

import NileTopo from './NileTopo'
import Wordmark from './Wordmark'

interface Props {
  width?: number
  height?: number
  number?: string
  holder?: string
  exp?: string
  cvc?: string
  variant?: 'dark' | 'cream'
  revealed?: boolean
  network?: 'visa' | 'mastercard'
}

function EMVChip({ size = 32, cream = false }: { size?: number; cream?: boolean }) {
  const h = size * 0.72
  const bg1 = cream ? '#A7843A' : '#C9A24A'
  const bg2 = cream ? '#C9A24A' : '#D9B86A'
  const lineColor = cream ? '#0B1B2E' : '#0B1B2E'

  return (
    <svg width={size} height={h} viewBox={`0 0 ${size} ${h}`} aria-hidden="true">
      <defs>
        <linearGradient id="chipGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={bg1} />
          <stop offset="100%" stopColor={bg2} />
        </linearGradient>
      </defs>
      <rect width={size} height={h} rx={size * 0.12} fill="url(#chipGrad)" />
      {/* Chip contacts */}
      <line x1={size * 0.33} y1={0} x2={size * 0.33} y2={h} stroke={lineColor} strokeWidth={0.7} opacity={0.35} />
      <line x1={size * 0.66} y1={0} x2={size * 0.66} y2={h} stroke={lineColor} strokeWidth={0.7} opacity={0.35} />
      <line x1={0} y1={h * 0.38} x2={size} y2={h * 0.38} stroke={lineColor} strokeWidth={0.7} opacity={0.35} />
      <line x1={0} y1={h * 0.65} x2={size} y2={h * 0.65} stroke={lineColor} strokeWidth={0.7} opacity={0.35} />
    </svg>
  )
}

function ContactlessIcon({ size = 20, color = '#C9A24A' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2 Q20 7 20 12 Q20 17 12 22" stroke={color} strokeWidth={1.8} strokeLinecap="round" fill="none" opacity={0.9} />
      <path d="M12 6 Q17 9 17 12 Q17 15 12 18" stroke={color} strokeWidth={1.8} strokeLinecap="round" fill="none" opacity={0.75} />
      <path d="M12 10 Q14 11 14 12 Q14 13 12 14" stroke={color} strokeWidth={1.8} strokeLinecap="round" fill="none" opacity={0.6} />
    </svg>
  )
}

function NetworkMark({ network, dark, size = 40 }: { network: 'visa' | 'mastercard'; dark: boolean; size?: number }) {
  if (network === 'visa') {
    return (
      <span
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: size * 0.48,
          color: dark ? '#D9B86A' : '#A7843A',
          fontStyle: 'italic',
          letterSpacing: '-0.02em',
          userSelect: 'none',
        }}
      >
        Nile·Pay
      </span>
    )
  }
  // Mastercard - overlapping circles
  return (
    <svg width={size} height={size * 0.6} viewBox={`0 0 ${size} ${size * 0.6}`} aria-hidden="true">
      <circle cx={size * 0.35} cy={size * 0.3} r={size * 0.26} fill="#EB001B" opacity={0.85} />
      <circle cx={size * 0.65} cy={size * 0.3} r={size * 0.26} fill="#F79E1B" opacity={0.85} />
    </svg>
  )
}

function maskNumber(num: string): string {
  // Remove spaces, keep last 4
  const digits = num.replace(/\s/g, '')
  const last4 = digits.slice(-4)
  return `••••  ••••  ••••  ${last4}`
}

export default function VirtualCard({
  width = 340,
  height = 215,
  number = '4242424242429010',
  holder = 'MOHAMED A. AHMED',
  exp = '04/29',
  cvc = '247',
  variant = 'dark',
  revealed = true,
  network = 'visa',
}: Props) {
  const isDark = variant === 'dark'
  const textColor = isDark ? '#F5EEDC' : '#0B1B2E'
  const mutedColor = isDark ? '#B6BCC7' : '#7A8595'
  const chipColor = isDark ? '#C9A24A' : '#A7843A'
  const radius = height * 0.084

  const displayNumber = revealed ? (number.replace(/(.{4})/g, '$1 ').trim()) : maskNumber(number)

  const fontSize = {
    number: width * 0.062,
    label: width * 0.038,
    value: width * 0.045,
    small: width * 0.034,
  }

  const pad = width * 0.07

  return (
    <div
      style={{
        width,
        height,
        borderRadius: radius,
        position: 'relative',
        overflow: 'hidden',
        background: isDark
          ? `linear-gradient(135deg, #0B1B2E 0%, #142640 50%, #1E3556 100%)`
          : `linear-gradient(135deg, #FAF7F0 0%, #F5EEDC 60%, #EDE5CF 100%)`,
        boxShadow: isDark
          ? '0 24px 48px rgba(8,19,32,0.55), 0 4px 16px rgba(201,162,74,0.12)'
          : '0 16px 40px rgba(11,27,46,0.18)',
        flexShrink: 0,
      }}
    >
      {/* NileTopo background */}
      <NileTopo
        width={width}
        height={height}
        color={isDark ? '#C9A24A' : '#A7843A'}
        opacity={isDark ? 0.38 : 0.22}
        lines={9}
        seed={3}
      />

      {/* Radial gold sheen top-left */}
      <div
        style={{
          position: 'absolute',
          top: -height * 0.2,
          left: -width * 0.1,
          width: width * 0.65,
          height: height * 0.7,
          background: isDark
            ? 'radial-gradient(ellipse at 30% 30%, rgba(201,162,74,0.18) 0%, transparent 70%)'
            : 'radial-gradient(ellipse at 30% 30%, rgba(167,132,58,0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Top row: Wordmark + Chip + Contactless */}
      <div
        style={{
          position: 'absolute',
          top: pad,
          left: pad,
          right: pad,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Wordmark
          size={width * 0.072}
          color={isDark ? '#C9A24A' : '#A7843A'}
          withFlow={true}
        />
        <div style={{ display: 'flex', alignItems: 'center', gap: width * 0.03 }}>
          <EMVChip size={width * 0.1} cream={!isDark} />
          <ContactlessIcon size={width * 0.065} color={chipColor} />
        </div>
      </div>

      {/* Card number */}
      <div
        style={{
          position: 'absolute',
          left: pad,
          right: pad,
          top: '50%',
          transform: 'translateY(-50%)',
          fontFamily: "'Geist Mono', ui-monospace, monospace",
          fontSize: fontSize.number,
          color: textColor,
          letterSpacing: '0.12em',
          fontWeight: 500,
        }}
      >
        {displayNumber}
      </div>

      {/* Bottom row */}
      <div
        style={{
          position: 'absolute',
          bottom: pad,
          left: pad,
          right: pad,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: fontSize.label,
              color: mutedColor,
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
            }}
          >
            {holder}
          </span>
          <div style={{ display: 'flex', gap: width * 0.05, alignItems: 'center' }}>
            <div>
              <div
                style={{
                  fontFamily: "'Geist', system-ui, sans-serif",
                  fontSize: fontSize.small,
                  color: mutedColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                EXP
              </div>
              <div
                style={{
                  fontFamily: "'Geist Mono', ui-monospace, monospace",
                  fontSize: fontSize.value,
                  color: textColor,
                  letterSpacing: '0.06em',
                }}
              >
                {exp}
              </div>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "'Geist', system-ui, sans-serif",
                  fontSize: fontSize.small,
                  color: mutedColor,
                  textTransform: 'uppercase',
                  letterSpacing: '0.06em',
                }}
              >
                CVC
              </div>
              <div
                style={{
                  fontFamily: "'Geist Mono', ui-monospace, monospace",
                  fontSize: fontSize.value,
                  color: textColor,
                  letterSpacing: '0.06em',
                }}
              >
                {revealed ? cvc : '•••'}
              </div>
            </div>
          </div>
        </div>

        {/* Network mark */}
        <NetworkMark network={network} dark={isDark} size={width * 0.13} />
      </div>
    </div>
  )
}
