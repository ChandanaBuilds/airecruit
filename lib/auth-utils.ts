import { User, Session } from './types'

const SESSION_KEY = 'recruitai_session'
const TOKEN_KEY = 'recruitai_token'

export function saveSession(session: Session): void {
  if (typeof window !== 'undefined') {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session))
    localStorage.setItem(TOKEN_KEY, session.token)
  }
}

export function getSession(): Session | null {
  if (typeof window === 'undefined') return null

  const sessionStr = localStorage.getItem(SESSION_KEY)
  if (!sessionStr) return null

  try {
    const session = JSON.parse(sessionStr) as Session
    if (session.expiresAt && session.expiresAt < Date.now()) {
      clearSession()
      return null
    }
    return session
  } catch {
    clearSession()
    return null
  }
}

export function getToken(): string | null {
  if (typeof window === 'undefined') return null
  return localStorage.getItem(TOKEN_KEY)
}

export function clearSession(): void {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(SESSION_KEY)
    localStorage.removeItem(TOKEN_KEY)
  }
}

export function isAuthenticated(): boolean {
  const session = getSession()
  return !!session && !!session.token
}

export function getCurrentUser(): User | null {
  const session = getSession()
  return session?.user || null
}

export function getUserRole(): 'candidate' | 'recruiter' | null {
  const user = getCurrentUser()
  return user?.role || null
}
