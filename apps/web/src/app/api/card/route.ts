import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { CardModel } from '@/lib/models/Card'
import { UserModel } from '@/lib/models/User'
import { generateMockCard } from '@/lib/utils'

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()
    let card = await CardModel.findOne({ userId: session.userId })

    if (!card) {
      const user = await UserModel.findById(session.userId)
      const cardData = generateMockCard(user?.name?.toUpperCase() || 'CARD HOLDER')
      card = await CardModel.create({
        userId: session.userId,
        number: cardData.number,
        last4: cardData.last4,
        holderName: user?.name?.toUpperCase() || 'CARD HOLDER',
        expiry: cardData.expiry,
        cvc: cardData.cvc,
        network: 'visa',
        variant: 'dark',
        frozen: false,
        monthlyLimit: 1000,
        monthlySpent: 0,
        dailyLimit: 200,
        status: 'active',
      })
    }

    return NextResponse.json({
      data: {
        userId: card.userId,
        last4: card.last4,
        holderName: card.holderName,
        expiry: card.expiry,
        network: card.network,
        variant: card.variant,
        frozen: card.frozen,
        monthlyLimit: card.monthlyLimit,
        monthlySpent: card.monthlySpent,
        dailyLimit: card.dailyLimit,
        status: card.status,
        // number and cvc not returned unless revealed
      },
    })
  } catch (err) {
    console.error('Card GET error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { action } = await req.json()
    await connectDB()

    const card = await CardModel.findOne({ userId: session.userId })
    if (!card) {
      return NextResponse.json({ error: 'Card not found' }, { status: 404 })
    }

    if (action === 'freeze') {
      card.frozen = true
      card.status = 'frozen'
      await card.save()
    } else if (action === 'unfreeze') {
      card.frozen = false
      card.status = 'active'
      await card.save()
    } else if (action === 'reveal') {
      return NextResponse.json({
        data: {
          userId: card.userId,
          number: card.number,
          last4: card.last4,
          holderName: card.holderName,
          expiry: card.expiry,
          cvc: card.cvc,
          network: card.network,
          variant: card.variant,
          frozen: card.frozen,
          monthlyLimit: card.monthlyLimit,
          monthlySpent: card.monthlySpent,
          dailyLimit: card.dailyLimit,
          status: card.status,
        },
      })
    } else {
      return NextResponse.json({ error: 'Invalid action' }, { status: 400 })
    }

    return NextResponse.json({
      data: {
        userId: card.userId,
        last4: card.last4,
        holderName: card.holderName,
        expiry: card.expiry,
        network: card.network,
        variant: card.variant,
        frozen: card.frozen,
        monthlyLimit: card.monthlyLimit,
        monthlySpent: card.monthlySpent,
        dailyLimit: card.dailyLimit,
        status: card.status,
      },
    })
  } catch (err) {
    console.error('Card PATCH error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
