'use client'

import { Sidebar } from '@/components/Sidebar'
import { useAuth } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'

export function AppLayoutContent({ children }: { children: React.ReactNode }) {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push('/')
    }
  }, [user, router])

  if (!user) {
    return <div className="h-screen flex items-center justify-center">Loading...</div>
  }

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar />
      <main className="flex-1 mt-16 md:mt-0">
        {children}
      </main>
    </div>
  )
}
