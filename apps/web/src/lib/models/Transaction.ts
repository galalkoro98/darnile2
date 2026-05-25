import mongoose, { Schema, Document } from 'mongoose'

export interface ITransaction extends Document {
  userId: mongoose.Types.ObjectId
  kind: 'card' | 'topup' | 'send' | 'receive'
  merchant: string
  country: string
  amountUsd: number
  status: 'completed' | 'pending' | 'failed'
  category: 'gaming' | 'topup' | 'subscription' | 'p2p' | 'shopping' | 'other'
  toUserId?: mongoose.Types.ObjectId
  createdAt: Date
}

const TransactionSchema = new Schema<ITransaction>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  kind: { type: String, enum: ['card', 'topup', 'send', 'receive'], required: true },
  merchant: { type: String, required: true },
  country: { type: String, default: 'SD' },
  amountUsd: { type: Number, required: true },
  status: { type: String, enum: ['completed', 'pending', 'failed'], default: 'completed' },
  category: {
    type: String,
    enum: ['gaming', 'topup', 'subscription', 'p2p', 'shopping', 'other'],
    default: 'other',
  },
  toUserId: { type: Schema.Types.ObjectId, ref: 'User' },
}, { timestamps: true })

export const TransactionModel =
  mongoose.models.Transaction ||
  mongoose.model<ITransaction>('Transaction', TransactionSchema)
