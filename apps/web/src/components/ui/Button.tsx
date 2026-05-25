'use client'

import { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'dark' | 'ghost' | 'danger'
  size?: 'sm' | 'md' | 'lg'
  children: ReactNode
  fullWidth?: boolean
  loading?: boolean
}

export default function Button({
  variant = 'primary',
  size = 'md',
  children,
  fullWidth = false,
  loading = false,
  disabled,
  className = '',
  style,
  ...props
}: ButtonProps) {
  const base: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontFamily: "'Geist', system-ui, sans-serif",
    fontWeight: 500,
    letterSpacing: '0.01em',
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    opacity: disabled || loading ? 0.6 : 1,
    transition: 'all 0.15s ease',
    border: '1px solid transparent',
    outline: 'none',
    width: fullWidth ? '100%' : undefined,
    borderRadius: 12,
  }

  const sizes: Record<string, React.CSSProperties> = {
    sm: { fontSize: 13, padding: '8px 16px', height: 36 },
    md: { fontSize: 15, padding: '12px 24px', height: 48 },
    lg: { fontSize: 16, padding: '14px 32px', height: 56 },
  }

  const variants: Record<string, React.CSSProperties> = {
    primary: {
      background: '#C9A24A',
      color: '#0B1B2E',
      borderColor: '#C9A24A',
    },
    dark: {
      background: '#0B1B2E',
      color: '#F5EEDC',
      borderColor: '#0B1B2E',
    },
    ghost: {
      background: 'transparent',
      color: '#0B1B2E',
      borderColor: '#0B1B2E',
    },
    danger: {
      background: 'transparent',
      color: '#C9544A',
      borderColor: '#C9544A',
    },
  }

  return (
    <button
      disabled={disabled || loading}
      style={{ ...base, ...sizes[size], ...variants[variant], ...style }}
      className={className}
      {...props}
    >
      {loading ? (
        <span
          style={{
            width: 16,
            height: 16,
            border: '2px solid currentColor',
            borderTopColor: 'transparent',
            borderRadius: '50%',
            animation: 'spin 0.8s linear infinite',
            display: 'inline-block',
          }}
        />
      ) : null}
      {children}
    </button>
  )
}
