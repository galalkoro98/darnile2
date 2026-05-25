import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { OTPModel } from '@/lib/models/OTP'

export async function POST(req: NextRequest) {
  try {
    const { phone } = await req.json()
    if (!phone) {
      return NextResponse.json({ error: 'Phone is required' }, { status: 400 })
    }

    await connectDB()

    // Invalidate old OTPs for this phone
    await OTPModel.updateMany({ phone, used: false }, { used: true })

    const expiresAt = new Date(Date.now() + 10 * 60 * 1000)
    await OTPModel.create({
      phone,
      code: '123456', // Dev mode fixed OTP
      expiresAt,
      used: false,
    })

    return NextResponse.json({ message: 'OTP sent' })
  } catch (err) {
    console.error('OTP send error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
