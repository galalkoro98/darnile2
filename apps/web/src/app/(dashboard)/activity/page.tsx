'use client'

import { useState, useEffect } from 'react'
import ActivityTable from '@/components/dashboard/ActivityTable'
import Pill from '@/components/ui/Pill'
import { formatUsd } from '@/lib/utils'

const FILTERS = ['All', 'Card', 'Transfers', 'Top-ups', 'Pending'] as const
type Filter = typeof FILTERS[number]

interface Transaction {
  _id: string
  kind: 'card' | 'topup' | 'send' | 'receive'
  merchant: string
  country: string
  amountUsd: number
  status: 'completed' | 'pending' | 'failed'
  category: 'gaming' | 'topup' | 'subscription' | 'p2p' | 'shopping' | 'other'
  createdAt: string
}

export default function ActivityPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [filter, setFilter] = useState<Filter>('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const kindMap: Partial<Record<Filter, string>> = {
      Card: 'card',
      'Top-ups': 'topup',
    }
    const kind = kindMap[filter]
    const url = `/api/transactions?limit=50${kind ? `&kind=${kind}` : ''}`

    fetch(url)
      .then((r) => r.json())
      .then((d) => setTransactions(d.data || []))
      .finally(() => setLoading(false))
  }, [filter])

  const filtered =
    filter === 'Transfers'
      ? transactions.filter((t) => t.kind === 'send' || t.kind === 'receive')
      : filter === 'Pending'
      ? transactions.filter((t) => t.status === 'pending')
      : transactions

  const totalSpent = transactions
    .filter((t) => t.amountUsd < 0)
    .reduce((sum, t) => sum + Math.abs(t.amountUsd), 0)

  const totalReceived = transactions
    .filter((t) => t.amountUsd > 0)
    .reduce((sum, t) => sum + t.amountUsd, 0)

  return (
    <div style={{ padding: '32px' }}>
      <h1
        style={{
          fontFamily: "'Instrument Serif', Georgia, serif",
          fontSize: 32,
          fontStyle: 'italic',
          color: '#0B1B2E',
          margin: 0,
          marginBottom: 24,
        }}
      >
        Activity
      </h1>

      {/* Stats strip */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 12,
          marginBottom: 24,
        }}
      >
        {[
          { label: 'Spent', value: formatUsd(totalSpent) },
          { label: 'Received', value: formatUsd(totalReceived) },
          { label: 'Transactions', value: String(transactions.length) },
        ].map(({ label, value }) => (
          <div
            key={label}
            style={{
              background: '#ffffff',
              borderRadius: 14,
              padding: '14px 18px',
              boxShadow: '0 1px 4px rgba(11,27,46,0.06)',
            }}
          >
            <div style={{ fontFamily: "'Geist', system-ui, sans-serif", fontSize: 11, color: '#7A8595', textTransform: 'uppercase', letterSpacing: '0.07em', marginBottom: 6 }}>
              {label}
            </div>
            <div style={{ fontFamily: "'Geist Mono', ui-monospace, monospace", fontSize: 20, fontWeight: 600, color: '#0B1B2E' }}>
              {value}
            </div>
          </div>
        ))}
      </div>

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={{
              padding: '7px 16px',
              borderRadius: 100,
              border: `1.5px solid ${filter === f ? '#C9A24A' : '#EDE5CF'}`,
              background: filter === f ? 'rgba(201,162,74,0.1)' : '#ffffff',
              cursor: 'pointer',
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 13,
              fontWeight: filter === f ? 500 : 400,
              color: filter === f ? '#C9A24A' : '#7A8595',
              transition: 'all 0.15s',
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Transaction list */}
      <div
        style={{
          background: '#ffffff',
          borderRadius: 16,
          padding: '4px 22px',
          boxShadow: '0 1px 6px rgba(11,27,46,0.07)',
        }}
      >
        {loading ? (
          <div style={{ padding: '32px', textAlign: 'center', color: '#7A8595', fontFamily: "'Geist', system-ui, sans-serif", fontSize: 14 }}>
            Loading...
          </div>
        ) : (
          <ActivityTable transactions={filtered} grouped={filter === 'All'} />
        )}
      </div>
    </div>
  )
}
