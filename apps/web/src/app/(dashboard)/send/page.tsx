'use client'

import { useState } from 'react'
import Input from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { Search, Send, Globe } from '@/components/icons'

const contacts = [
  { name: 'Layla Hassan', username: 'layla.h', phone: '+249912000001', initials: 'LH' },
  { name: 'Omar Mahdi', username: 'omar.m', phone: '+249912000002', initials: 'OM' },
  { name: 'Sara Khalid', username: 'sara.k', phone: '+249912000003', initials: 'SK' },
  { name: 'Ahmed Taha', username: 'ahmed.t', phone: '+249912000004', initials: 'AT' },
  { name: 'Fatima Osman', username: 'fatima.o', phone: '+249912000005', initials: 'FO' },
]

export default function SendPage() {
  const [amount, setAmount] = useState('75.00')
  const [search, setSearch] = useState('')
  const [selected, setSelected] = useState(contacts[0])
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.username.includes(search.toLowerCase())
  )

  const handleSend = async () => {
    if (!selected || !amount) return
    setLoading(true)
    setError('')
    try {
      const res = await fetch('/api/transfer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toPhone: selected.phone,
          amountUsd: parseFloat(amount),
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.error || 'Transfer failed')
      } else {
        setSuccess(true)
      }
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div
        style={{
          padding: '48px 32px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 20,
          textAlign: 'center',
        }}
      >
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'rgba(63,166,106,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
          }}
        >
          ✓
        </div>
        <h2
          style={{
            fontFamily: "'Instrument Serif', Georgia, serif",
            fontSize: 26,
            fontStyle: 'italic',
            color: '#0B1B2E',
            margin: 0,
          }}
        >
          Sent successfully!
        </h2>
        <p style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 14, color: '#7A8595' }}>
          ${amount} sent to {selected.name}
        </p>
        <Button variant="primary" onClick={() => { setSuccess(false); setAmount('75.00') }}>
          Send again
        </Button>
      </div>
    )
  }

  return (
    <div style={{ padding: '32px', maxWidth: 600 }}>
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
        Send money
      </h1>

      {/* Amount card */}
      <div
        style={{
          background: 'linear-gradient(135deg, #0B1B2E, #142640)',
          borderRadius: 18,
          padding: '24px 28px',
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div>
          <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 12, color: '#7A8595', marginBottom: 8 }}>
            Amount to send
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
            <span style={{ fontFamily: "'Instrument Serif', Georgia, serif", fontSize: 24, color: '#C9A24A' }}>$</span>
            <input
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 48,
                fontWeight: 600,
                color: '#F5EEDC',
                background: 'transparent',
                border: 'none',
                outline: 'none',
                width: 180,
                letterSpacing: '-0.02em',
              }}
            />
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 14, color: '#7A8595' }}>
            to {selected.name.split(' ')[0]}
          </span>
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #C9A24A, #D9B86A)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 12,
              fontWeight: 600,
              color: '#0B1B2E',
            }}
          >
            {selected.initials}
          </div>
        </div>
      </div>

      {/* Search */}
      <Input
        label="Recipient"
        placeholder="Name, @username, or phone"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        prefix={<Search size={16} color="#7A8595" />}
        style={{ marginBottom: 16 }}
      />

      {/* Contact list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginBottom: 24 }}>
        {filtered.map((contact) => (
          <button
            key={contact.username}
            onClick={() => setSelected(contact)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '12px 14px',
              borderRadius: 12,
              border: `1.5px solid ${selected.username === contact.username ? '#C9A24A' : '#EDE5CF'}`,
              background: selected.username === contact.username ? 'rgba(201,162,74,0.06)' : '#ffffff',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'all 0.15s',
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #0B1B2E, #1E3556)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 13,
                fontWeight: 600,
                color: '#C9A24A',
                flexShrink: 0,
              }}
            >
              {contact.initials}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 14, fontWeight: 500, color: '#0B1B2E' }}>
                {contact.name}
              </div>
              <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 12, color: '#7A8595' }}>
                @{contact.username}
              </div>
            </div>
            <div
              style={{
                padding: '6px 14px',
                borderRadius: 8,
                background: selected.username === contact.username ? '#C9A24A' : 'transparent',
                border: `1px solid ${selected.username === contact.username ? '#C9A24A' : '#EDE5CF'}`,
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 12,
                fontWeight: 500,
                color: selected.username === contact.username ? '#0B1B2E' : '#7A8595',
              }}
            >
              {selected.username === contact.username ? 'Selected' : 'Send'}
            </div>
          </button>
        ))}
      </div>

      {/* Cross-border */}
      <div
        style={{
          padding: '14px 16px',
          borderRadius: 12,
          border: '1px dashed #EDE5CF',
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <Globe size={18} color="#B6BCC7" />
        <div>
          <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 13, fontWeight: 500, color: '#7A8595' }}>
            Cross-border transfers
          </div>
          <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 11, color: '#B6BCC7' }}>
            Coming soon — Egypt, UAE, Saudi Arabia
          </div>
        </div>
      </div>

      {error && (
        <div
          style={{
            padding: '10px 14px',
            background: 'rgba(201,84,74,0.08)',
            border: '1px solid rgba(201,84,74,0.2)',
            borderRadius: 8,
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 13,
            color: '#C9544A',
            marginBottom: 16,
          }}
        >
          {error}
        </div>
      )}

      <Button variant="primary" size="lg" fullWidth loading={loading} onClick={handleSend}>
        <Send size={16} />
        Send ${amount} to {selected.name.split(' ')[0]}
      </Button>
    </div>
  )
}
