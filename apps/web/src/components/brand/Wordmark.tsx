'use client'

interface Props {
  size?: number
  color?: string
  withFlow?: boolean
  lang?: 'en' | 'ar'
}

export default function Wordmark({
  size = 28,
  color = '#C9A24A',
  withFlow = true,
  lang = 'en',
}: Props) {
  if (lang === 'ar') {
    return (
      <span
        style={{
          fontFamily: "'Noto Naskh Arabic', serif",
          fontSize: size,
          color,
          direction: 'rtl',
          display: 'inline-block',
        }}
      >
        دار النيل
      </span>
    )
  }

  const flowHeight = size * 0.25
  const totalWidth = size * 3.2

  return (
    <span
      style={{
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        lineHeight: 1,
        userSelect: 'none',
      }}
    >
      <span
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: size,
          color,
          letterSpacing: '-0.01em',
          lineHeight: 1,
        }}
      >
        <em style={{ fontStyle: 'italic' }}>Dar</em>
        <span style={{ fontStyle: 'normal', fontWeight: 400 }}>Nile</span>
      </span>
      {withFlow && (
        <svg
          width={totalWidth}
          height={flowHeight}
          viewBox={`0 0 ${totalWidth} ${flowHeight}`}
          style={{ marginTop: size * 0.04 }}
          aria-hidden="true"
        >
          <path
            d={`M 0 ${flowHeight * 0.7} Q ${totalWidth * 0.25} ${flowHeight * 0.1} ${totalWidth * 0.5} ${flowHeight * 0.6} Q ${totalWidth * 0.75} ${flowHeight * 1.1} ${totalWidth} ${flowHeight * 0.4}`}
            stroke={color}
            strokeWidth={size * 0.055}
            fill="none"
            strokeLinecap="round"
            opacity={0.85}
          />
        </svg>
      )}
    </span>
  )
}
