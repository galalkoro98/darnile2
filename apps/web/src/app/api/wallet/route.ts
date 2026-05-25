import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { UserModel } from '@/lib/models/User'
import { SDG_RATE } from '@/lib/utils'

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()
    const user = await UserModel.findById(session.userId)
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    return NextResponse.json({
      data: {
        userId: user._id,
        balanceUsd: user.balanceUsd,
        sdgRate: SDG_RATE,
        sdgEquivalent: user.balanceUsd * SDG_RATE,
      },
    })
  } catch (err) {
    console.error('Wallet GET error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { balanceUsd } = await req.json()
    await connectDB()

    const user = await UserModel.findByIdAndUpdate(
      session.userId,
      { balanceUsd },
      { new: true }
    )

    return NextResponse.json({
      data: {
        userId: user?._id,
        balanceUsd: user?.balanceUsd,
        sdgRate: SDG_RATE,
        sdgEquivalent: (user?.balanceUsd || 0) * SDG_RATE,
      },
    })
  } catch (err) {
    console.error('Wallet PATCH error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
