'use client'

import { useAuth } from '@/app/context/AuthContext'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, Menu, X, Sun, Moon } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'

const navItems = {
  candidate: [
    { name: 'Dashboard', href: '/candidate', icon: '📊' },
    { name: 'Browse Jobs', href: '/candidate/jobs', icon: '🔍' },
    { name: 'My Applications', href: '/candidate/applications', icon: '📄' },
    { name: 'Interviews', href: '/candidate/interviews', icon: '📅' },
    { name: 'Profile', href: '/candidate/profile', icon: '👤' },
  ],
  recruiter: [
    { name: 'Dashboard', href: '/recruiter', icon: '📊' },
    { name: 'Post Job', href: '/recruiter/jobs/new', icon: '✍️' },
    { name: 'Job Listings', href: '/recruiter/jobs', icon: '💼' },
    { name: 'Candidates', href: '/recruiter/candidates', icon: '👥' },
    { name: 'Interviews', href: '/recruiter/interviews', icon: '📅' },
  ],
}

export function Sidebar() {
  const { user, logout } = useAuth()
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark')
    setIsDark(isDarkMode)
  }, [])

  const toggleDarkMode = () => {
    const htmlElement = document.documentElement
    htmlElement.classList.toggle('dark')
    setIsDark(!isDark)
  }

  if (!user) return null

  const items = navItems[user.role]

  return (
    <>
      {/* Mobile toggle */}
      <div className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between border-b border-border bg-card p-4 md:hidden">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-primary">RecruitAI</span>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={toggleDarkMode} className="rounded-lg p-2 hover:bg-muted transition-colors">
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="rounded-lg p-2 hover:bg-muted transition-colors">
            {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside
        className={`${isOpen ? 'translate-x-0' : '-translate-x-full'} fixed left-0 top-16 z-30 h-[calc(100vh-64px)] w-64 border-r border-border bg-card p-4 transition-transform md:static md:top-0 md:z-0 md:h-screen md:translate-x-0 md:p-6`}
      >
        {/* Desktop header */}
        <div className="mb-8 hidden md:flex items-center justify-between">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            RecruitAI
          </h1>
          <button onClick={toggleDarkMode} className="rounded-lg p-2 hover:bg-muted transition-colors">
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>

        {/* User info */}
        <div className="mb-8 hidden md:block rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 p-4">
          <img src={user.avatar} alt={user.name} className="h-12 w-12 rounded-full mb-2" />
          <p className="font-semibold text-sm">{user.name}</p>
          <p className="text-xs text-muted-foreground capitalize">{user.role}</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {items.map(item => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition-all ${
                pathname.startsWith(item.href)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-foreground hover:bg-muted'
              }`}
            >
              <span className="text-lg">{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <div className="absolute bottom-6 left-6 right-6 hidden md:block">
          <Button
            onClick={logout}
            variant="outline"
            className="w-full flex items-center gap-2"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {isOpen && <div className="fixed inset-0 top-16 z-20 bg-black/20 md:hidden" onClick={() => setIsOpen(false)} />}
    </>
  )
}
