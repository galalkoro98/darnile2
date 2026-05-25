'use client'

interface StatItem {
  label: string
  value: string
  delta?: string
  deltaPositive?: boolean
  progress?: number
}

interface StatsRowProps {
  items: StatItem[]
}

function StatCard({ label, value, delta, deltaPositive, progress }: StatItem) {
  return (
    <div
      style={{
        background: '#ffffff',
        borderRadius: 14,
        padding: '16px 18px',
        boxShadow: '0 1px 6px rgba(11,27,46,0.07)',
      }}
    >
      <div
        style={{
          fontFamily: "'Geist', system-ui, sans-serif",
          fontSize: 11,
          color: '#7A8595',
          textTransform: 'uppercase',
          letterSpacing: '0.07em',
          marginBottom: 8,
        }}
      >
        {label}
      </div>
      <div
        style={{
          fontFamily: "'Geist Mono', ui-monospace, monospace",
          fontSize: 22,
          fontWeight: 600,
          color: '#0B1B2E',
          letterSpacing: '-0.02em',
          marginBottom: delta ? 4 : 0,
        }}
      >
        {value}
      </div>
      {delta && (
        <div
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 11,
            color: deltaPositive ? '#3FA66A' : '#C9544A',
            display: 'flex',
            alignItems: 'center',
            gap: 3,
          }}
        >
          {deltaPositive ? '↑' : '↓'} {delta}
        </div>
      )}
      {progress !== undefined && (
        <div
          style={{
            marginTop: 8,
            height: 4,
            background: '#EDE5CF',
            borderRadius: 100,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${Math.min(100, progress)}%`,
              background: progress > 80 ? '#D9933A' : '#C9A24A',
              borderRadius: 100,
              transition: 'width 0.3s ease',
            }}
          />
        </div>
      )}
    </div>
  )
}

export default function StatsRow({ items }: StatsRowProps) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(4, 1fr)',
        gap: 12,
      }}
    >
      {items.map((item) => (
        <StatCard key={item.label} {...item} />
      ))}
    </div>
  )
}
