import { NextRequest, NextResponse } from 'next/server'
import { connectDB } from '@/lib/db'
import { OTPModel } from '@/lib/models/OTP'

export async function POST(req: NextRequest) {
  try {
    const { phone, code } = await req.json()
    if (!phone || !code) {
      return NextResponse.json({ error: 'Phone and code are required' }, { status: 400 })
    }

    await connectDB()

    const otp = await OTPModel.findOne({
      phone,
      code,
      used: false,
      expiresAt: { $gt: new Date() },
    })

    if (!otp) {
      return NextResponse.json({ error: 'Invalid or expired OTP' }, { status: 400 })
    }

    otp.used = true
    await otp.save()

    return NextResponse.json({ verified: true })
  } catch (err) {
    console.error('OTP verify error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
