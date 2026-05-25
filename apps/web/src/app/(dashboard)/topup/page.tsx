'use client'

import { useState } from 'react'
import Button from '@/components/ui/Button'
import { Swap, TopUp } from '@/components/icons'
import { SDG_RATE } from '@/lib/utils'

const QUICK_AMOUNTS = [100, 250, 500, 1000]
const PAYMENT_METHODS = [
  { id: 'bok', name: 'Bank of Khartoum', type: 'bank', last4: '4521' },
  { id: 'faisal', name: 'Faisal Islamic Bank', type: 'bank', last4: '8834' },
  { id: 'zain', name: 'Zain Cash', type: 'mobile', number: '+249 91 234 5678' },
]

export default function TopUpPage() {
  const [sdgAmount, setSdgAmount] = useState('670000')
  const [selectedMethod, setSelectedMethod] = useState(PAYMENT_METHODS[0].id)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const usdAmount = (parseFloat(sdgAmount.replace(/,/g, '')) / SDG_RATE) || 0

  const setQuick = (usd: number) => {
    setSdgAmount((usd * SDG_RATE).toLocaleString())
  }

  const handleTopup = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/wallet/topup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amountUsd: usdAmount,
          paymentMethod: PAYMENT_METHODS.find((m) => m.id === selectedMethod)?.name,
        }),
      })
      const data = await res.json()
      if (!res.ok) setError(data.error || 'Top-up failed')
      else setSuccess(true)
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div style={{ padding: '48px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, textAlign: 'center' }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(63,166,106,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>
          ✓
        </div>
        <h2 style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 26, fontStyle: 'italic', color: '#0B1B2E', margin: 0 }}>
          Top-up successful!
        </h2>
        <p style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 14, color: '#7A8595' }}>
          ${usdAmount.toFixed(2)} added to your wallet
        </p>
        <Button variant="primary" onClick={() => setSuccess(false)}>Top up again</Button>
      </div>
    )
  }

  return (
    <div style={{ padding: '32px', maxWidth: 520 }}>
      <h1
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 28,
          fontStyle: 'italic',
          color: '#0B1B2E',
          margin: 0,
          marginBottom: 28,
        }}
      >
        Top up wallet
      </h1>

      {/* Conversion card */}
      <div
        style={{
          background: '#0B1B2E',
          borderRadius: 18,
          padding: '24px 24px',
          marginBottom: 20,
        }}
      >
        {/* SDG input */}
        <div style={{ marginBottom: 4 }}>
          <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 11, color: '#7A8595', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
            You pay (SDG)
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <input
              value={sdgAmount}
              onChange={(e) => setSdgAmount(e.target.value)}
              style={{
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 40,
                fontWeight: 600,
                color: '#F5EEDC',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                width: '100%',
                letterSpacing: '-0.02em',
              }}
              placeholder="0"
            />
          </div>
        </div>

        {/* Swap icon */}
        <div style={{ display: 'flex', justifyContent: 'center', margin: '12px 0' }}>
          <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Swap size={16} color="#C9A24A" />
          </div>
        </div>

        {/* USD output */}
        <div>
          <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 11, color: '#7A8595', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.07em' }}>
            You receive (USD)
          </div>
          <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 40, fontWeight: 600, color: '#C9A24A', letterSpacing: '-0.02em' }}>
            ${usdAmount.toFixed(2)}
          </div>
          <div style={{ marginTop: 8, fontFamily: "'Geist', system-ui, sans-serif", fontSize: 12, color: '#7A8595', padding: '4px 10px', background: 'rgba(255,255,255,0.06)', borderRadius: 8, display: 'inline-block' }}>
            1 USD = {SDG_RATE.toLocaleString()} SDG · Rate locked
          </div>
        </div>
      </div>

      {/* Quick amounts */}
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 12, color: '#7A8595', marginBottom: 10 }}>
          Quick amounts (USD)
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {QUICK_AMOUNTS.map((amt) => (
            <button
              key={amt}
              onClick={() => setQuick(amt)}
              style={{
                padding: '8px 18px',
                borderRadius: 100,
                border: '1.5px solid',
                borderColor: usdAmount === amt ? '#C9A24A' : '#EDE5CF',
                background: usdAmount === amt ? 'rgba(201,162,74,0.1)' : 'transparent',
                cursor: 'pointer',
                fontFamily: "'Geist Mono', ui-monospace, monospace",
                fontSize: 13,
                fontWeight: 500,
                color: usdAmount === amt ? '#C9A24A' : '#3A4859',
                transition: 'all 0.15s',
              }}
            >
              ${amt}
            </button>
          ))}
        </div>
      </div>

      {/* Payment methods */}
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 12, color: '#7A8595', marginBottom: 10 }}>
          Payment method
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {PAYMENT_METHODS.map((method) => (
            <button
              key={method.id}
              onClick={() => setSelectedMethod(method.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '13px 16px',
                borderRadius: 12,
                border: `1.5px solid ${selectedMethod === method.id ? '#C9A24A' : '#EDE5CF'}`,
                background: selectedMethod === method.id ? 'rgba(201,162,74,0.05)' : '#ffffff',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s',
              }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 9,
                  background: '#EDE5CF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 14,
                  flexShrink: 0,
                }}
              >
                {method.type === 'bank' ? '🏦' : '📱'}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 13, fontWeight: 500, color: '#0B1B2E' }}>
                  {method.name}
                </div>
                <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 11, color: '#7A8595' }}>
                  {method.last4 ? `···· ${method.last4}` : method.number}
                </div>
              </div>
              {selectedMethod === method.id && (
                <div
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: '50%',
                    background: '#C9A24A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span style={{ color: '#0B1B2E', fontSize: 11, fontWeight: 700 }}>✓</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      {error && (
        <div style={{ padding: '10px 14px', background: 'rgba(201,84,74,0.08)', border: '1px solid rgba(201,84,74,0.2)', borderRadius: 8, fontFamily: "'Geist', system-ui, sans-serif", fontSize: 13, color: '#C9544A', marginBottom: 16 }}>
          {error}
        </div>
      )}

      <Button variant="primary" size="lg" fullWidth loading={loading} onClick={handleTopup}>
        <TopUp size={16} />
        Top up ${usdAmount.toFixed(2)}
      </Button>
    </div>
  )
}
