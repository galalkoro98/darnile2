const API_BASE = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000'

async function fetchWithAuth(path: string, options: RequestInit = {}): Promise<Response> {
  const url = `${API_BASE}${path}`
  return fetch(url, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  })
}

export async function login(phone: string, password: string) {
  const res = await fetchWithAuth('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ phone, password }),
  })
  return res.json()
}

export async function register(data: { name: string; phone: string; email?: string; password: string }) {
  const res = await fetchWithAuth('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify(data),
  })
  return res.json()
}

export async function getMe() {
  const res = await fetchWithAuth('/api/auth/me')
  return res.json()
}

export async function logout() {
  const res = await fetchWithAuth('/api/auth/logout', { method: 'POST' })
  return res.json()
}

export async function getWallet() {
  const res = await fetchWithAuth('/api/wallet')
  return res.json()
}

export async function getCard() {
  const res = await fetchWithAuth('/api/card')
  return res.json()
}

export async function getTransactions(params?: { limit?: number; offset?: number; kind?: string }) {
  const qs = new URLSearchParams()
  if (params?.limit) qs.set('limit', String(params.limit))
  if (params?.offset) qs.set('offset', String(params.offset))
  if (params?.kind) qs.set('kind', params.kind)
  const res = await fetchWithAuth(`/api/transactions?${qs}`)
  return res.json()
}

export async function topup(amountUsd: number, paymentMethod: string) {
  const res = await fetchWithAuth('/api/wallet/topup', {
    method: 'POST',
    body: JSON.stringify({ amountUsd, paymentMethod }),
  })
  return res.json()
}

export async function transfer(toPhone: string, amountUsd: number, note?: string) {
  const res = await fetchWithAuth('/api/transfer', {
    method: 'POST',
    body: JSON.stringify({ toPhone, amountUsd, note }),
  })
  return res.json()
}

export async function freezeCard() {
  const res = await fetchWithAuth('/api/card', {
    method: 'PATCH',
    body: JSON.stringify({ action: 'freeze' }),
  })
  return res.json()
}

export async function unfreezeCard() {
  const res = await fetchWithAuth('/api/card', {
    method: 'PATCH',
    body: JSON.stringify({ action: 'unfreeze' }),
  })
  return res.json()
}

export async function revealCard() {
  const res = await fetchWithAuth('/api/card', {
    method: 'PATCH',
    body: JSON.stringify({ action: 'reveal' }),
  })
  return res.json()
}
