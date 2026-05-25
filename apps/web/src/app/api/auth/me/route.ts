import { NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { UserModel } from '@/lib/models/User'

export async function GET() {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    await connectDB()
    const user = await UserModel.findById(session.userId).select('-passwordHash')
    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 })
    }

    return NextResponse.json({
      data: {
        _id: user._id,
        phone: user.phone,
        name: user.name,
        email: user.email,
        nameAr: user.nameAr,
        kycStatus: user.kycStatus,
        language: user.language,
        balanceUsd: user.balanceUsd,
        createdAt: user.createdAt,
      },
    })
  } catch (err) {
    console.error('Me error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
