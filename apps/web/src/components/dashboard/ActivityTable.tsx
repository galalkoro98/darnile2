'use client'

import { formatUsd } from '@/lib/utils'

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

interface ActivityTableProps {
  transactions: Transaction[]
  grouped?: boolean
}

const categoryColors: Record<string, { bg: string; color: string; icon: string }> = {
  gaming: { bg: 'rgba(46,122,174,0.12)', color: '#2E7AAE', icon: '🎮' },
  topup: { bg: 'rgba(63,166,106,0.12)', color: '#3FA66A', icon: '↑' },
  subscription: { bg: 'rgba(201,162,74,0.12)', color: '#C9A24A', icon: '⟳' },
  p2p: { bg: 'rgba(217,147,58,0.12)', color: '#D9933A', icon: '↗' },
  shopping: { bg: 'rgba(201,162,74,0.12)', color: '#C9A24A', icon: '🛍' },
  other: { bg: 'rgba(182,188,199,0.12)', color: '#7A8595', icon: '·' },
}

function TxRow({ tx }: { tx: Transaction }) {
  const cat = categoryColors[tx.category] || categoryColors.other
  const isCredit = tx.amountUsd > 0
  const date = new Date(tx.createdAt)
  const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        padding: '12px 0',
        borderBottom: '1px solid rgba(237,229,207,0.6)',
        gap: 12,
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: 38,
          height: 38,
          borderRadius: 10,
          background: cat.bg,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 16,
          color: cat.color,
          flexShrink: 0,
        }}
      >
        {cat.icon}
      </div>

      {/* Details */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 13,
            fontWeight: 500,
            color: '#0B1B2E',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {tx.merchant}
        </div>
        <div
          style={{
            fontFamily: "'Geist', system-ui, sans-serif",
            fontSize: 11,
            color: '#7A8595',
            marginTop: 2,
          }}
        >
          {dateStr} · {tx.country}
        </div>
      </div>

      {/* Amount + Status */}
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div
          style={{
            fontFamily: "'Geist Mono', ui-monospace, monospace",
            fontSize: 13,
            fontWeight: 600,
            color: isCredit ? '#3FA66A' : '#0B1B2E',
          }}
        >
          {isCredit ? '+' : ''}{formatUsd(tx.amountUsd)}
        </div>
        <div
          style={{
            fontSize: 10,
            color: tx.status === 'completed' ? '#3FA66A' : tx.status === 'pending' ? '#D9933A' : '#C9544A',
            textTransform: 'uppercase',
            letterSpacing: '0.06em',
            marginTop: 2,
          }}
        >
          {tx.status}
        </div>
      </div>
    </div>
  )
}

function groupByDate(transactions: Transaction[]) {
  const groups: Record<string, Transaction[]> = {}
  const now = new Date()

  for (const tx of transactions) {
    const d = new Date(tx.createdAt)
    const diffDays = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24))

    let key: string
    if (diffDays === 0) key = 'Today'
    else if (diffDays <= 7) key = 'This week'
    else if (diffDays <= 14) key = 'Last week'
    else key = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })

    if (!groups[key]) groups[key] = []
    groups[key].push(tx)
  }
  return groups
}

export default function ActivityTable({ transactions, grouped = false }: ActivityTableProps) {
  if (transactions.length === 0) {
    return (
      <div
        style={{
          padding: '32px',
          textAlign: 'center',
          fontFamily: "'Geist', system-ui, sans-serif",
          fontSize: 14,
          color: '#7A8595',
        }}
      >
        No transactions yet
      </div>
    )
  }

  if (!grouped) {
    return (
      <div>
        {transactions.map((tx) => (
          <TxRow key={tx._id} tx={tx} />
        ))}
      </div>
    )
  }

  const groups = groupByDate(transactions)

  return (
    <div>
      {Object.entries(groups).map(([dateLabel, txs]) => (
        <div key={dateLabel}>
          <div
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 11,
              fontWeight: 600,
              color: '#7A8595',
              textTransform: 'uppercase',
              letterSpacing: '0.07em',
              padding: '12px 0 4px',
            }}
          >
            {dateLabel}
          </div>
          {txs.map((tx) => (
            <TxRow key={tx._id} tx={tx} />
          ))}
        </div>
      ))}
    </div>
  )
}
