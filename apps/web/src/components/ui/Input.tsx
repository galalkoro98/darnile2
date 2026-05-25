'use client'

import { InputHTMLAttributes, ReactNode } from 'react'

interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'prefix'> {
  label?: string
  error?: string
  prefix?: ReactNode
  suffix?: ReactNode
}

export default function Input({
  label,
  error,
  prefix,
  suffix,
  className = '',
  style,
  ...props
}: InputProps) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && (
        <label
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 13,
            fontWeight: 500,
            color: '#3A4859',
            letterSpacing: '0.02em',
          }}
        >
          {label}
        </label>
      )}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          background: '#FAF7F0',
          border: `1.5px solid ${error ? '#C9544A' : '#EDE5CF'}`,
          borderRadius: 10,
          transition: 'border-color 0.15s',
        }}
      >
        {prefix && (
          <div
            style={{
              paddingLeft: 14,
              paddingRight: 8,
              color: '#7A8595',
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0,
            }}
          >
            {prefix}
          </div>
        )}
        <input
          style={{
            flex: 1,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 15,
            color: '#0B1B2E',
            padding: prefix ? '12px 14px 12px 0' : '12px 14px',
            width: '100%',
            ...style,
          }}
          className={className}
          {...props}
        />
        {suffix && (
          <div
            style={{
              paddingRight: 14,
              color: '#7A8595',
              display: 'flex',
              alignItems: 'center',
              flexShrink: 0,
              cursor: 'pointer',
            }}
          >
            {suffix}
          </div>
        )}
      </div>
      {error && (
        <span
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 12,
            color: '#C9544A',
          }}
        >
          {error}
        </span>
      )}
    </div>
  )
}
