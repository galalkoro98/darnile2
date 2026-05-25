'use client'

import NileTopo from '@/components/brand/NileTopo'
import Pill from '@/components/ui/Pill'
import { formatUsd } from '@/lib/utils'

interface BalanceCardProps {
  balanceUsd: number
  sdgRate: number
  sdgEquivalent: number
  monthDelta?: number
}

function Sparkline({ height = 36, width = 120 }: { height?: number; width?: number }) {
  const points = [0.6, 0.4, 0.7, 0.5, 0.8, 0.6, 0.9, 0.75, 1.0, 0.85]
  const pts = points
    .map((v, i) => `${(i / (points.length - 1)) * width},${height - v * height * 0.8}`)
    .join(' ')

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <polyline
        points={pts}
        fill="none"
        stroke="#C9A24A"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity={0.7}
      />
    </svg>
  )
}

export default function BalanceCard({ balanceUsd, sdgRate, sdgEquivalent, monthDelta = 12.4 }: BalanceCardProps) {
  const [dollars, cents] = balanceUsd.toFixed(2).split('.')
  const sdgFormatted = new Intl.NumberFormat('en-US').format(Math.round(sdgEquivalent))

  return (
    <div
      style={{
        background: 'linear-gradient(135deg, #0B1B2E 0%, #142640 55%, #1E3556 100%)',
        borderRadius: 22,
        padding: 28,
        position: 'relative',
        overflow: 'hidden',
        minHeight: 200,
      }}
    >
      <NileTopo width={600} height={200} color="#C9A24A" opacity={0.28} lines={7} seed={5} />

      {/* Radial sheen */}
      <div
        style={{
          position: 'absolute',
          top: -80,
          left: -40,
          width: 280,
          height: 240,
          background: 'radial-gradient(ellipse at 30% 30%, rgba(201,162,74,0.18) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <div style={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <Pill
            color="#C9A24A"
            background="rgba(201,162,74,0.15)"
            size="sm"
          >
            USD WALLET
          </Pill>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#3FA66A',
              }}
            />
            <span
              style={{
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 11,
                color: '#B6BCC7',
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              Live
            </span>
          </div>
        </div>

        {/* Balance */}
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 0, marginBottom: 4 }}>
          <span
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 28,
              color: '#C9A24A',
              lineHeight: 1,
              marginBottom: 8,
              marginRight: 4,
            }}
          >
            $
          </span>
          <span
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 62,
              fontWeight: 600,
              color: '#F5EEDC',
              lineHeight: 1,
              letterSpacing: '-0.03em',
            }}
          >
            {dollars}
          </span>
          <span
            style={{
              fontFamily: "'Geist Mono', ui-monospace, monospace",
              fontSize: 22,
              color: '#7A8595',
              lineHeight: 1,
              marginBottom: 8,
              marginLeft: 2,
            }}
          >
            .{cents}
          </span>
        </div>

        {/* SDG equivalent */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
          <span
            style={{
              fontFamily: "'Geist Mono', ui-monospace, monospace",
              fontSize: 13,
              color: '#7A8595',
            }}
          >
            ≈ SDG {sdgFormatted}
          </span>
          <span
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 11,
              color: '#7A8595',
              padding: '2px 7px',
              background: 'rgba(255,255,255,0.07)',
              borderRadius: 6,
              letterSpacing: '0.04em',
            }}
          >
            1 USD = {sdgRate.toLocaleString()} SDG · LOCKED
          </span>
        </div>

        {/* Sparkline + delta */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Sparkline width={120} height={36} />
          <div style={{ textAlign: 'right' }}>
            <div
              style={{
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 11,
                color: '#7A8595',
                marginBottom: 2,
              }}
            >
              This month
            </div>
            <div
              style={{
                fontFamily: "'Geist Mono', ui-monospace, monospace",
                fontSize: 14,
                color: monthDelta >= 0 ? '#3FA66A' : '#C9544A',
                fontWeight: 500,
              }}
            >
              {monthDelta >= 0 ? '+' : ''}{monthDelta}%
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
