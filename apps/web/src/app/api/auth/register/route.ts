import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { connectDB } from '@/lib/db'
import { UserModel } from '@/lib/models/User'
import { CardModel } from '@/lib/models/Card'
import { TransactionModel } from '@/lib/models/Transaction'
import { signToken, createAuthCookie } from '@/lib/auth'
import { generateMockCard } from '@/lib/utils'

export async function POST(req: NextRequest) {
  try {
    const { phone, name, email, password } = await req.json()

    if (!phone || !name || !password) {
      return NextResponse.json({ error: 'Phone, name, and password are required' }, { status: 400 })
    }

    await connectDB()

    const existing = await UserModel.findOne({ phone })
    if (existing) {
      return NextResponse.json({ error: 'Phone number already registered' }, { status: 409 })
    }

    const passwordHash = await bcrypt.hash(password, 12)

    const user = await UserModel.create({
      phone,
      name,
      email: email || undefined,
      passwordHash,
      kycStatus: 'pending',
      balanceUsd: 1284.50,
    })

    const cardData = generateMockCard(name.toUpperCase())
    await CardModel.create({
      userId: user._id,
      number: cardData.number,
      last4: cardData.last4,
      holderName: name.toUpperCase(),
      expiry: cardData.expiry,
      cvc: cardData.cvc,
      network: 'visa',
      variant: 'dark',
      frozen: false,
      monthlyLimit: 1000,
      monthlySpent: 117.99,
      dailyLimit: 200,
      status: 'active',
    })

    const now = new Date()
    const day1 = new Date(now.getTime() - 2 * 24 * 60 * 60 * 1000)
    const day2 = new Date(now.getTime() - 5 * 24 * 60 * 60 * 1000)
    const day3 = new Date(now.getTime() - 8 * 24 * 60 * 60 * 1000)

    await TransactionModel.insertMany([
      {
        userId: user._id,
        kind: 'card',
        merchant: 'Steam · Online',
        country: 'US',
        amountUsd: -42.99,
        category: 'gaming',
        status: 'completed',
        createdAt: day1,
      },
      {
        userId: user._id,
        kind: 'topup',
        merchant: 'Top-up · Bank of Khartoum',
        country: 'SD',
        amountUsd: 250,
        category: 'topup',
        status: 'completed',
        createdAt: day2,
      },
      {
        userId: user._id,
        kind: 'send',
        merchant: 'Sent to Layla Hassan',
        country: 'SD',
        amountUsd: -75.00,
        category: 'p2p',
        status: 'completed',
        createdAt: day3,
      },
    ])

    const token = await signToken({ userId: user._id.toString(), phone: user.phone })
    const cookie = createAuthCookie(token)

    const response = NextResponse.json(
      {
        data: {
          _id: user._id,
          phone: user.phone,
          name: user.name,
          email: user.email,
          kycStatus: user.kycStatus,
          language: user.language,
          balanceUsd: user.balanceUsd,
        },
      },
      { status: 201 }
    )

    response.cookies.set(cookie)
    return response
  } catch (err) {
    console.error('Register error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
