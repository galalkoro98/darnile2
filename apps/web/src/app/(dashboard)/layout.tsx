import { redirect } from 'next/navigation'
import { getSession } from '@/lib/auth'
import { connectDB } from '@/lib/db'
import { UserModel } from '@/lib/models/User'
import DashboardLayout from '@/components/layout/DashboardLayout'
import { ReactNode } from 'react'

export default async function Layout({ children }: { children: ReactNode }) {
  const session = await getSession()
  if (!session) {
    redirect('/login')
  }

  await connectDB()
  const user = await UserModel.findById(session.userId).lean()

  type UserPlain = { name: string; phone: string; language?: 'en' | 'ar' }
  const typedUser = user as unknown as UserPlain | null

  return (
    <DashboardLayout
      user={typedUser ? { name: typedUser.name, phone: typedUser.phone } : undefined}
      lang={typedUser?.language || 'en'}
    >
      {children}
    </DashboardLayout>
  )
}
