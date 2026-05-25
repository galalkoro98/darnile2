import mongoose, { Schema, Document } from 'mongoose'

export interface IOTP extends Document {
  phone: string
  code: string
  expiresAt: Date
  used: boolean
}

const OTPSchema = new Schema<IOTP>({
  phone: { type: String, required: true },
  code: { type: String, required: true },
  expiresAt: { type: Date, required: true },
  used: { type: Boolean, default: false },
})

OTPSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 })

export const OTPModel = mongoose.models.OTP || mongoose.model<IOTP>('OTP', OTPSchema)
