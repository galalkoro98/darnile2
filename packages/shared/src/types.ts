export interface User {
  _id: string
  phone: string
  email?: string
  name: string
  nameAr?: string
  kycStatus: 'pending' | 'id_uploaded' | 'selfie_done' | 'verified' | 'rejected'
  language: 'en' | 'ar'
  createdAt: string
}

export interface Wallet {
  userId: string
  balanceUsd: number
  sdgRate: number
}

export interface VirtualCard {
  userId: string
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

export interface Transaction {
  _id: string
  userId: string
  kind: 'card' | 'topup' | 'send' | 'receive'
  merchant: string
  country: string
  amountUsd: number
  status: 'completed' | 'pending' | 'failed'
  category: 'gaming' | 'topup' | 'subscription' | 'p2p' | 'shopping' | 'other'
  createdAt: string
}

export interface ApiResponse<T> {
  data?: T
  error?: string
}
