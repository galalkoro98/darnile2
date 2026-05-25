'use client'

interface Props {
  width: number
  height: number
  color?: string
  opacity?: number
  lines?: number
  seed?: number
}

export default function NileTopo({
  width,
  height,
  color = '#C9A24A',
  opacity = 0.55,
  lines = 7,
  seed = 1,
}: Props) {
  const paths: JSX.Element[] = []

  for (let i = 0; i < lines; i++) {
    const t = lines === 1 ? 0.5 : i / (lines - 1)
    const y = height * (0.08 + t * 0.84)
    const phase = (i + seed) * 0.7
    const amp = 14 + (i % 3) * 4
    const strokeWidth = 0.7 + (i % 2) * 0.3
    const lineOpacity = opacity * (0.35 + t * 0.7)

    let d = `M 0 ${y}`
    for (let s = 0; s < 6; s++) {
      const x1 = (width / 6) * (s + 0.5)
      const x2 = (width / 6) * (s + 1)
      const wave = Math.sin(s * 1.2 + phase) * amp
      const wave2 = Math.cos((s + 0.5) * 1.4 + phase) * amp * 0.6
      d += ` Q ${x1} ${y + wave + wave2} ${x2} ${y + wave * 0.4}`
    }

    paths.push(
      <path
        key={i}
        d={d}
        stroke={color}
        strokeWidth={strokeWidth}
        fill="none"
        opacity={lineOpacity}
      />
    )
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {paths}
    </svg>
  )
}
