'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Wordmark from '@/components/brand/Wordmark'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Eye, EyeOff } from '@/components/icons'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const update = (field: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!form.name || !form.phone || !form.password) {
      setError('Name, phone, and password are required')
      return
    }

    if (form.password.length < 8) {
      setError('Password must be at least 8 characters')
      return
    }

    setLoading(true)

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })

      const data = await res.json()

      if (!res.ok) {
        setError(data.error || 'Registration failed')
        return
      }

      router.push('/kyc')
    } catch {
      setError('Network error. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20 }}>
        <Wordmark size={32} color="#C9A24A" />
        <div>
          <h1
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 28,
              fontStyle: 'italic',
              color: '#0B1B2E',
              textAlign: 'center',
              margin: 0,
              marginBottom: 6,
            }}
          >
            Create your account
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
            Join thousands of Sudanese users
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Input
          label="Full name"
          type="text"
          placeholder="Mohamed Ahmed"
          value={form.name}
          onChange={update('name')}
          autoComplete="name"
          required
        />

        <Input
          label="Phone number"
          type="tel"
          placeholder="912 345 678"
          value={form.phone}
          onChange={update('phone')}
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
              }}
            >
              +249
            </span>
          }
          autoComplete="tel"
          required
        />

        <Input
          label="Email address (optional)"
          type="email"
          placeholder="you@example.com"
          value={form.email}
          onChange={update('email')}
          autoComplete="email"
        />

        <Input
          label="Password"
          type={showPassword ? 'text' : 'password'}
          placeholder="At least 8 characters"
          value={form.password}
          onChange={update('password')}
          suffix={
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
            >
              {showPassword ? <EyeOff size={18} color="#7A8595" /> : <Eye size={18} color="#7A8595" />}
            </button>
          }
          autoComplete="new-password"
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

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
          style={{ marginTop: 6 }}
        >
          Create account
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
          Already have an account?{' '}
        </span>
        <Link
          href="/login"
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 14,
            color: '#C9A24A',
            textDecoration: 'none',
            fontWeight: 500,
          }}
        >
          Sign in
        </Link>
      </div>
    </div>
  )
}
