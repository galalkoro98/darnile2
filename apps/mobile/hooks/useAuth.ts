import { createContext, useContext, useState, useEffect, ReactNode, createElement } from 'react'
import AsyncStorage from '@react-native-async-storage/async-storage'
import * as api from '../services/api'

interface User {
  _id: string
  name: string
  phone: string
  email?: string
  kycStatus: string
  language: string
  balanceUsd: number
}

interface AuthContextType {
  user: User | null
  loading: boolean
  login: (phone: string, password: string) => Promise<boolean>
  register: (data: { name: string; phone: string; email?: string; password: string }) => Promise<boolean>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  login: async () => false,
  register: async () => false,
  logout: async () => {},
  refreshUser: async () => {},
})

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = async () => {
    try {
      const data = await api.getMe()
      if (data.data) {
        setUser(data.data)
        await AsyncStorage.setItem('darnile_user', JSON.stringify(data.data))
      } else {
        setUser(null)
        await AsyncStorage.removeItem('darnile_user')
      }
    } catch {
      setUser(null)
    }
  }

  useEffect(() => {
    const init = async () => {
      try {
        const cached = await AsyncStorage.getItem('darnile_user')
        if (cached) setUser(JSON.parse(cached))
        await refreshUser()
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    init()
  }, [])

  const login = async (phone: string, password: string): Promise<boolean> => {
    try {
      const data = await api.login(phone, password)
      if (data.data) {
        setUser(data.data)
        await AsyncStorage.setItem('darnile_user', JSON.stringify(data.data))
        return true
      }
      return false
    } catch {
      return false
    }
  }

  const register = async (formData: { name: string; phone: string; email?: string; password: string }): Promise<boolean> => {
    try {
      const data = await api.register(formData)
      if (data.data) {
        setUser(data.data)
        await AsyncStorage.setItem('darnile_user', JSON.stringify(data.data))
        return true
      }
      return false
    } catch {
      return false
    }
  }

  const logoutFn = async () => {
    try {
      await api.logout()
    } finally {
      setUser(null)
      await AsyncStorage.removeItem('darnile_user')
    }
  }

  return createElement(AuthContext.Provider, {
    value: { user, loading, login, register, logout: logoutFn, refreshUser },
    children,
  })
}

export function useAuth() {
  return useContext(AuthContext)
}
