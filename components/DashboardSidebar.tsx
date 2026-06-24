'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserRole } from '@/lib/types'
import { LogOut, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'

interface NavItem {
  name: string
  href: string
  icon: string
}

const candidateNav: NavItem[] = [
  { name: 'Dashboard', href: '/candidate', icon: '📊' },
  { name: 'Browse Jobs', href: '/candidate/jobs', icon: '🔍' },
  { name: 'My Applications', href: '/candidate/applications', icon: '📄' },
  { name: 'Interviews', href: '/candidate/interviews', icon: '📅' },
  { name: 'Profile', href: '/profile', icon: '👤' },
]

const recruiterNav: NavItem[] = [
  { name: 'Dashboard', href: '/recruiter', icon: '📊' },
  { name: 'Post Job', href: '/recruiter/jobs/new', icon: '✍️' },
  { name: 'Job Listings', href: '/recruiter/jobs', icon: '💼' },
  { name: 'Candidates', href: '/recruiter/candidates', icon: '👥' },
  { name: 'Interviews', href: '/recruiter/interviews', icon: '📅' },
]

interface DashboardSidebarProps {
  role?: UserRole
}

export function DashboardSidebar({ role = 'candidate' }: DashboardSidebarProps) {
  const pathname = usePathname()
  const { logout } = useAuth()
  const [isOpen, setIsOpen] = useState(false)

  const navItems = role === 'recruiter' ? recruiterNav : candidateNav

  const handleLogout = () => {
    logout()
  }

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="fixed top-0 left-0 right-0 z-40 bg-background border-b border-border md:hidden flex items-center justify-between px-4 py-3">
        <h1 className="text-xl font-bold text-primary">RecruitAI</h1>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-foreground hover:text-primary transition-colors"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-0 left-0 bottom-0 w-64 bg-card border-r border-border z-30 
          transform transition-transform duration-300 ease-in-out
          md:relative md:translate-x-0 md:top-auto md:z-auto md:h-auto
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
          md:pt-0 pt-16
        `}
      >
        <div className="flex flex-col h-full">
          {/* Logo - Desktop only */}
          <div className="hidden md:block px-6 py-6 border-b border-border">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              RecruitAI
            </h1>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-6 space-y-2">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`
                    flex items-center gap-3 px-4 py-3 rounded-lg transition-all
                    ${
                      isActive
                        ? 'bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold shadow-lg shadow-primary/20'
                        : 'text-foreground hover:bg-primary/10 hover:text-primary'
                    }
                  `}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span>{item.name}</span>
                </Link>
              )
            })}
          </nav>

          {/* Logout */}
          <div className="px-3 py-4 border-t border-border">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-destructive/10 hover:text-destructive transition-all"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
