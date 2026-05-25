import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { TransactionModel } from '@/lib/models/Transaction'

export async function GET(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(req.url)
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')
    const kind = searchParams.get('kind')

    await connectDB()

    const query: Record<string, unknown> = { userId: session.userId }
    if (kind) query.kind = kind

    const [transactions, total] = await Promise.all([
      TransactionModel.find(query)
        .sort({ createdAt: -1 })
        .skip(offset)
        .limit(limit)
        .lean(),
      TransactionModel.countDocuments(query),
    ])

    return NextResponse.json({
      data: transactions,
      total,
      limit,
      offset,
    })
  } catch (err) {
    console.error('Transactions GET error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
