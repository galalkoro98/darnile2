import mongoose, { Schema, Document } from 'mongoose'

export interface IUser extends Document {
  phone: string
  email?: string
  passwordHash: string
  name: string
  nameAr?: string
  kycStatus: 'pending' | 'id_uploaded' | 'selfie_done' | 'verified' | 'rejected'
  language: 'en' | 'ar'
  balanceUsd: number
  createdAt: Date
}

const UserSchema = new Schema<IUser>({
  phone: { type: String, required: true, unique: true, trim: true },
  email: { type: String, sparse: true, trim: true, lowercase: true },
  passwordHash: { type: String, required: true },
  name: { type: String, required: true },
  nameAr: String,
  kycStatus: {
    type: String,
    enum: ['pending', 'id_uploaded', 'selfie_done', 'verified', 'rejected'],
    default: 'pending',
  },
  language: { type: String, enum: ['en', 'ar'], default: 'en' },
  balanceUsd: { type: Number, default: 0 },
}, { timestamps: true })

export const UserModel = mongoose.models.User || mongoose.model<IUser>('User', UserSchema)
