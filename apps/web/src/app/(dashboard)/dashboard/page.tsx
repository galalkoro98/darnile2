import { getSession } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { UserModel } from '@/lib/models/User'
import { CardModel } from '@/lib/models/Card'
import { TransactionModel } from '@/lib/models/Transaction'
import { redirect } from 'next/navigation'
import BalanceCard from '@/components/dashboard/BalanceCard'
import CardPreview from '@/components/dashboard/CardPreview'
import StatsRow from '@/components/dashboard/StatsRow'
import ActivityTable from '@/components/dashboard/ActivityTable'
import QuickSend from '@/components/dashboard/QuickSend'
import SecurityPanel from '@/components/dashboard/SecurityPanel'
import { SDG_RATE, formatUsd } from '@/lib/utils'
import { Bell, Search, TopUp } from '@/components/icons'
import Link from 'next/link'

export default async function DashboardPage() {
  const session = await getSession()
  if (!session) redirect('/login')

  await connectDB()

  const [user, card, transactions] = await Promise.all([
    UserModel.findById(session.userId).lean(),
    CardModel.findOne({ userId: session.userId }).lean(),
    TransactionModel.find({ userId: session.userId })
      .sort({ createdAt: -1 })
      .limit(8)
      .lean(),
  ])

  if (!user) redirect('/login')

  const typedUser = user as unknown as {
    name: string
    balanceUsd: number
    kycStatus: string
    language?: string
  }

  const balanceUsd = typedUser.balanceUsd || 0
  const sdgEquivalent = balanceUsd * SDG_RATE

  type TxPlain = { amountUsd: number; kind: string }
  const txList = transactions as unknown as TxPlain[]

  const spent = txList
    .filter((t) => t.amountUsd < 0)
    .reduce((sum, t) => sum + Math.abs(t.amountUsd), 0)
  const received = txList
    .filter((t) => t.amountUsd > 0)
    .reduce((sum, t) => sum + t.amountUsd, 0)

  type CardPlain = {
    last4: string
    holderName: string
    expiry: string
    network: 'visa' | 'mastercard'
    variant: 'dark' | 'cream'
    frozen: boolean
    monthlyLimit: number
    monthlySpent: number
    dailyLimit: number
    status: string
  }
  const typedCard = card as unknown as CardPlain | null

  const statsItems = [
    {
      label: 'Spent this month',
      value: formatUsd(spent),
      delta: '12.4%',
      deltaPositive: false,
      progress: typedCard ? (typedCard.monthlySpent / typedCard.monthlyLimit) * 100 : 0,
    },
    {
      label: 'Top-ups',
      value: formatUsd(received),
      delta: '8.2%',
      deltaPositive: true,
    },
    {
      label: 'Sent to friends',
      value: formatUsd(
        txList
          .filter((t) => t.kind === 'send')
          .reduce((sum, t) => sum + Math.abs(t.amountUsd), 0)
      ),
    },
    {
      label: 'SDG / USD rate',
      value: SDG_RATE.toLocaleString(),
      delta: 'Locked',
      deltaPositive: true,
    },
  ]

  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening'
  const firstName = typedUser.name.split(' ')[0]

  return (
    <div style={{ padding: '28px 32px', maxWidth: 1200 }}>
      {/* Top bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 28,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 13,
              color: '#7A8595',
              marginBottom: 2,
            }}
          >
            {greeting},
          </div>
          <div
            style={{
              fontFamily: "'Instrument Serif', Georgia, serif",
              fontSize: 24,
              fontStyle: 'italic',
              color: '#0B1B2E',
            }}
          >
            {firstName}
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: '1px solid #EDE5CF',
              background: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Search size={18} color="#7A8595" />
          </button>

          <button
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              border: '1px solid #EDE5CF',
              background: '#ffffff',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
            }}
          >
            <Bell size={18} color="#7A8595" />
            <div
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: '#C9A24A',
                border: '1.5px solid #FAF7F0',
              }}
            />
          </button>

          <Link
            href="/topup"
            style={{
              padding: '10px 20px',
              borderRadius: 10,
              background: '#C9A24A',
              color: '#0B1B2E',
              fontFamily: "'Geist', system-ui, sans-serif",
              fontSize: 13,
              fontWeight: 600,
              textDecoration: 'none',
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <TopUp size={15} />
            Top-up
          </Link>
        </div>
      </div>

      {/* Balance + Card row */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.4fr 1fr',
          gap: 20,
          marginBottom: 20,
        }}
      >
        <BalanceCard
          balanceUsd={balanceUsd}
          sdgRate={SDG_RATE}
          sdgEquivalent={sdgEquivalent}
          monthDelta={12.4}
        />
        <CardPreview
          cardData={typedCard || undefined}
        />
      </div>

      {/* Stats row */}
      <div style={{ marginBottom: 20 }}>
        <StatsRow items={statsItems} />
      </div>

      {/* Activity + Side panel */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1.7fr 1fr',
          gap: 20,
        }}
      >
        {/* Activity table */}
        <div
          style={{
            background: '#ffffff',
            borderRadius: 16,
            padding: '20px 22px',
            boxShadow: '0 1px 6px rgba(11,27,46,0.07)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 12,
            }}
          >
            <span
              style={{
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 14,
                fontWeight: 600,
                color: '#0B1B2E',
              }}
            >
              Recent activity
            </span>
            <Link
              href="/activity"
              style={{
                fontFamily: "'Geist', system-ui, sans-serif",
                fontSize: 12,
                color: '#C9A24A',
                textDecoration: 'none',
              }}
            >
              See all →
            </Link>
          </div>
          <ActivityTable
            transactions={(transactions as unknown) as Parameters<typeof ActivityTable>[0]['transactions']}
          />
        </div>

        {/* Side panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <QuickSend />
          <SecurityPanel kycStatus={typedUser.kycStatus} />
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          marginTop: 32,
          paddingTop: 20,
          borderTop: '1px solid #EDE5CF',
          fontFamily: "'Geist', system-ui, sans-serif",
          fontSize: 11,
          color: '#B6BCC7',
          textAlign: 'center',
          letterSpacing: '0.06em',
        }}
      >
        DARNILE · LICENSED FINTECH · END-TO-END ENCRYPTED · POWERED BY NILE·PAY
      </div>
    </div>
  )
}
