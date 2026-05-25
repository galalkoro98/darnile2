export function generateMockCard(holderName: string): {
  number: string
  last4: string
  expiry: string
  cvc: string
} {
  const number =
    '4242' +
    Math.random().toString().slice(2, 6) +
    Math.random().toString().slice(2, 6) +
    Math.random().toString().slice(2, 6)
  return {
    number,
    last4: number.slice(-4),
    expiry: '04/29',
    cvc: String(Math.floor(100 + Math.random() * 900)),
  }
}

export const SDG_RATE = 2680

export function formatUsd(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export function maskCardNumber(number: string): string {
  return '••••  ••••  ••••  ' + number.slice(-4)
}
