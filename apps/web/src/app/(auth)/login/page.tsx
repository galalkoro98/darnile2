'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Wordmark from '@/components/brand/Wordmark'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Eye, EyeOff } from '@/components/icons'

export default function LoginPage() {
  const router = useRouter()
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Login failed')
        return
      }

      router.push('/dashboard')
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 24 }}>
        <Wordmark size={32} color="#C9A24A" />
        <div>
          <h1
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 30,
              fontStyle: 'italic',
              color: '#0B1B2E',
              textAlign: 'center',
              margin: 0,
              marginBottom: 6,
            }}
          >
            Sign in
          </h1>
          <p
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 14,
              color: '#7A8595',
              textAlign: 'center',
              margin: 0,
            }}
          >
            Welcome back to DarNile
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Input
          label="Phone number"
          type="tel"
          placeholder="912 345 678"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          prefix={
            <span
              style={{
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 13,
                color: '#3A4859',
                background: '#EDE5CF',
                padding: '4px 8px',
                borderRadius: 6,
                fontWeight: 500,
                whiteSpace: 'nowrap',
              }}
            >
              +249
            </span>
          }
          autoComplete="tel"
          required
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          suffix={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              {showPassword ? <EyeOff size={18} color="#7A8595" /> : <Eye size={18} color="#7A8595" />}
            </button>
          }
          autoComplete="current-password"
          required
        />

        {error && (
          <div
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 13,
              color: '#C9544A',
              padding: '10px 14px',
              background: 'rgba(201,84,74,0.08)',
              borderRadius: 8,
              border: '1px solid rgba(201,84,74,0.2)',
            }}
          >
            {error}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Link
            href="#"
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 13,
              color: '#C9A24A',
              textDecoration: 'none',
            }}
          >
            Forgot password?
          </Link>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
          style={{ marginTop: 4 }}
        >
          Sign in
        </Button>
      </form>

      <div style={{ textAlign: 'center' }}>
        <span
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 14,
            color: '#7A8595',
          }}
        >
          No account?{' '}
        </span>
        <Link
          href="/register"
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 14,
            color: '#C9A24A',
            textDecoration: 'none',
            fontWeight: 500,
          }}
        >
          Get started
        </Link>
      </div>
    </div>
  )
}
