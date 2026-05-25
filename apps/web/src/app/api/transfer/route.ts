import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { UserModel } from '@/lib/models/User'
import { TransactionModel } from '@/lib/models/Transaction'

export async function POST(req: NextRequest) {
  try {
    const session = await getSession()
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { toPhone, amountUsd, note } = await req.json()
    if (!toPhone || !amountUsd || amountUsd <= 0) {
      return NextResponse.json({ error: 'Recipient phone and valid amount required' }, { status: 400 })
    }

    await connectDB()

    const sender = await UserModel.findById(session.userId)
    if (!sender) {
      return NextResponse.json({ error: 'Sender not found' }, { status: 404 })
    }

    if (sender.balanceUsd < amountUsd) {
      return NextResponse.json({ error: 'Insufficient balance' }, { status: 400 })
    }

    const recipient = await UserModel.findOne({ phone: toPhone })
    if (!recipient) {
      return NextResponse.json({ error: 'Recipient not found' }, { status: 404 })
    }

    if (sender._id.toString() === recipient._id.toString()) {
      return NextResponse.json({ error: 'Cannot send to yourself' }, { status: 400 })
    }

    // Deduct from sender
    await UserModel.findByIdAndUpdate(sender._id, { $inc: { balanceUsd: -amountUsd } })
    // Add to recipient
    await UserModel.findByIdAndUpdate(recipient._id, { $inc: { balanceUsd: amountUsd } })

    // Create send transaction for sender
    await TransactionModel.create({
      userId: sender._id,
      kind: 'send',
      merchant: `Sent to ${recipient.name}${note ? ` · ${note}` : ''}`,
      country: 'SD',
      amountUsd: -amountUsd,
      status: 'completed',
      category: 'p2p',
      toUserId: recipient._id,
    })

    // Create receive transaction for recipient
    await TransactionModel.create({
      userId: recipient._id,
      kind: 'receive',
      merchant: `Received from ${sender.name}${note ? ` · ${note}` : ''}`,
      country: 'SD',
      amountUsd,
      status: 'completed',
      category: 'p2p',
      toUserId: sender._id,
    })

    const updatedSender = await UserModel.findById(sender._id)

    return NextResponse.json({
      data: {
        success: true,
        newBalance: updatedSender?.balanceUsd,
        sentTo: recipient.name,
        amountUsd,
      },
    })
  } catch (err) {
    console.error('Transfer error:', err)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
