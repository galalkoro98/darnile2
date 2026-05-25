import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { UserModel } from '@/lib/models/User'
import { TransactionModel } from '@/lib/models/Transaction'
import { SDG_RATE } from '@/lib/utils'

export async function POST(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { amountUsd, paymentMethod } = await req.json()
    if (!amountUsd || amountUsd <= 0) {
      return NextResponse.json({ error: 'Invalid amount' }, { status: 400 })
    }

    await connectDB()

    const user = await UserModel.findByIdAndUpdate(
      session.userId,
      { $inc: { balanceUsd: amountUsd } },
      { new: true }
    )

    await TransactionModel.create({
      userId: session.userId,
      kind: 'topup',
      merchant: `Top-up · ${paymentMethod || 'Bank Transfer'}`,
      country: 'SD',
      amountUsd,
      status: 'completed',
      category: 'topup',
    })

    return NextResponse.json({
      data: {
        userId: user?._id,
        balanceUsd: user?.balanceUsd,
        sdgRate: SDG_RATE,
        sdgEquivalent: (user?.balanceUsd || 0) * SDG_RATE,
      },
    })
  } catch (err) {
    console.error('Top-up error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
