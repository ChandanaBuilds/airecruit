'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

export type UserRole = 'candidate' | 'recruiter'

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
}

interface AuthContextType {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, otp: string, role: UserRole) => void
  register: (name: string, email: string, role: UserRole) => Promise<void>
  verifyOtp: (email: string, otp: string) => void
  logout: () => void
  updateUser: (user: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)

  const login = (email: string, _otp: string, role: UserRole) => {
    const mockUser: User = {
      id: `user-${Date.now()}`,
      name: email.split('@')[0],
      email,
      role,
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=6366f1&color=fff`,
    }
    setUser(mockUser)
  }

  const register = async (name: string, email: string, role: UserRole) => {
    // Demo registration - just validates and prepares for OTP
    return Promise.resolve()
  }

  const verifyOtp = (email: string, _otp: string) => {
    const mockUser: User = {
      id: `user-${Date.now()}`,
      name: email.split('@')[0],
      email,
      role: 'candidate',
      avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(email)}&background=6366f1&color=fff`,
    }
    setUser(mockUser)
  }

  const logout = () => {
    setUser(null)
  }

  const updateUser = (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates })
    }
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, verifyOtp, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
