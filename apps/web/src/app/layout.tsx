import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'DarNile — Sudanese Hard-Currency Fintech',
  description: 'The secure digital wallet and virtual card for Sudanese hard-currency transactions.',
  keywords: ['Sudan', 'fintech', 'digital wallet', 'virtual card', 'USD', 'hard currency'],
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
