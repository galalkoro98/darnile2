import { NextRequest, NextResponse } from 'next/server'
import bcrypt from 'bcryptjs'
import { connectDB } from '@/lib/db'
import { UserModel } from '@/lib/models/User'
import { signToken, createAuthCookie } from '@/lib/auth'

export async function POST(req: NextRequest) {
  try {
    const { phone, password } = await req.json()

    if (!phone || !password) {
      return NextResponse.json({ error: 'Phone and password are required' }, { status: 400 })
    }

    await connectDB()

    const user = await UserModel.findOne({ phone })
    if (!user) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const valid = await bcrypt.compare(password, user.passwordHash)
    if (!valid) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const token = await signToken({ userId: user._id.toString(), phone: user.phone })
    const cookie = createAuthCookie(token)

    const response = NextResponse.json({
      data: {
        _id: user._id,
        phone: user.phone,
        name: user.name,
        email: user.email,
        kycStatus: user.kycStatus,
        language: user.language,
        balanceUsd: user.balanceUsd,
      },
    })

    response.cookies.set(cookie)
    return response
  } catch (err) {
    console.error('Login error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
