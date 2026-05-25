import mongoose, { Schema, Document } from 'mongoose'

export interface ICard extends Document {
  userId: mongoose.Types.ObjectId
  number: string
  last4: string
  holderName: string
  expiry: string
  cvc: string
  network: 'visa' | 'mastercard'
  variant: 'dark' | 'cream'
  frozen: boolean
  monthlyLimit: number
  monthlySpent: number
  dailyLimit: number
  status: 'active' | 'frozen' | 'cancelled'
}

const CardSchema = new Schema<ICard>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  number: { type: String, required: true },
  last4: { type: String, required: true },
  holderName: { type: String, required: true },
  expiry: { type: String, required: true },
  cvc: { type: String, required: true },
  network: { type: String, enum: ['visa', 'mastercard'], default: 'visa' },
  variant: { type: String, enum: ['dark', 'cream'], default: 'dark' },
  frozen: { type: Boolean, default: false },
  monthlyLimit: { type: Number, default: 1000 },
  monthlySpent: { type: Number, default: 0 },
  dailyLimit: { type: Number, default: 200 },
  status: { type: String, enum: ['active', 'frozen', 'cancelled'], default: 'active' },
}, { timestamps: true })

export const CardModel = mongoose.models.Card || mongoose.model<ICard>('Card', CardSchema)
