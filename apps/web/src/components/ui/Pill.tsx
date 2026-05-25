'use client'

import { ReactNode } from 'react'

interface PillProps {
  children: ReactNode
  color?: string
  background?: string
  icon?: ReactNode
  size?: 'sm' | 'md'
  onClick?: () => void
}

export default function Pill({
  children,
  color = '#3A4859',
  background = 'rgba(58,72,89,0.1)',
  icon,
  size = 'md',
  onClick,
}: PillProps) {
  const fontSize = size === 'sm' ? 11 : 12
  const padding = size === 'sm' ? '3px 8px' : '4px 10px'
  const gap = size === 'sm' ? 3 : 4

  return (
    <span
      onClick={onClick}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap,
        background,
        color,
        borderRadius: 100,
        padding,
        fontFamily: "'Geist', system-ui, sans-serif",
        fontSize,
        fontWeight: 500,
        letterSpacing: '0.04em',
        textTransform: 'uppercase',
        cursor: onClick ? 'pointer' : 'default',
        userSelect: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      {icon}
      {children}
    </span>
  )
}
