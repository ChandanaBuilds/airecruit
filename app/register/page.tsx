'use client'

import { useAuth } from '@/app/context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Mail, User, Lock, ArrowRight, ArrowLeft } from 'lucide-react'
import Link from 'next/link'

function RegisterPageContent() {
  const { user, register, verifyOtp } = useAuth()
  const router = useRouter()
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<'candidate' | 'recruiter'>('candidate')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'details' | 'otp'>('details')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (user) {
      router.push(`/${user.role}`)
    }
  }, [user, router])

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!fullName.trim()) {
      setError('Please enter your full name')
      return
    }

    if (!email.trim()) {
      setError('Please enter your email')
      return
    }

    setLoading(true)
    try {
      await register(fullName, email, role)
      setStep('otp')
    } catch (err) {
      setError('Failed to register. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!otp) {
      setError('Please enter the OTP')
      return
    }

    // Demo mode: accept any OTP
    verifyOtp(email, otp)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-background via-card to-background flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Hero section */}
        <div className="mb-12 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            RecruitAI
          </h1>
          <p className="text-lg text-muted-foreground">AI-Powered Recruitment Platform</p>
        </div>

        {/* Register card */}
        <div className="rounded-2xl border border-border bg-card p-8 shadow-lg backdrop-blur-sm">
          {step === 'details' ? (
            <>
              <h2 className="text-2xl font-bold mb-2">Create Account</h2>
              <p className="text-muted-foreground mb-6">Join us to find your next opportunity</p>

              <form onSubmit={handleRegister} className="space-y-6">
                {/* Role Selection */}
                <div>
                  <label className="block text-sm font-medium mb-3">I want to...</label>
                  <div className="space-y-2">
                    <label className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:bg-muted transition-colors" style={{borderColor: role === 'candidate' ? 'var(--primary)' : 'var(--border)'}}>
                      <input
                        type="radio"
                        value="candidate"
                        checked={role === 'candidate'}
                        onChange={e => setRole(e.target.value as 'candidate' | 'recruiter')}
                        className="w-4 h-4"
                      />
                      <div>
                        <p className="font-medium">Find a Job</p>
                        <p className="text-xs text-muted-foreground">Browse and apply for opportunities</p>
                      </div>
                    </label>

                    <label className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:bg-muted transition-colors" style={{borderColor: role === 'recruiter' ? 'var(--primary)' : 'var(--border)'}}>
                      <input
                        type="radio"
                        value="recruiter"
                        checked={role === 'recruiter'}
                        onChange={e => setRole(e.target.value as 'candidate' | 'recruiter')}
                        className="w-4 h-4"
                      />
                      <div>
                        <p className="font-medium">Hire Talent</p>
                        <p className="text-xs text-muted-foreground">Post jobs and find the right candidate</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-sm font-medium mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={e => setFullName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium mb-2">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="your@email.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                    />
                  </div>
                </div>

                {error && <p className="text-sm text-destructive">{error}</p>}

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5 flex items-center justify-center gap-2"
                >
                  {loading ? 'Creating Account...' : (
                    <>
                      Continue <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </Button>

                {/* Terms */}
                <p className="text-xs text-muted-foreground text-center">
                  By creating an account, you agree to our<br />
                  <Link href="#" className="text-primary hover:underline">Terms of Service</Link> and{' '}
                  <Link href="#" className="text-primary hover:underline">Privacy Policy</Link>
                </p>
              </form>

              {/* Login Link */}
              <p className="text-center text-sm text-muted-foreground mt-6">
                Already have an account?{' '}
                <Link href="/" className="text-primary hover:underline font-medium">
                  Sign in
                </Link>
              </p>
            </>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-2">Verify Email</h2>
              <p className="text-muted-foreground mb-6">We sent an OTP to {email}</p>

              <form onSubmit={handleVerifyOtp} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">One-Time Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
                    <input
                      type="text"
                      value={otp}
                      onChange={e => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                      placeholder="000000"
                      maxLength={6}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors text-center text-lg tracking-widest font-mono"
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">Demo OTP: 123456</p>
                </div>

                {error && <p className="text-sm text-destructive">{error}</p>}

                <Button
                  type="submit"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-2.5"
                >
                  Verify & Complete Registration
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    setStep('details')
                    setOtp('')
                    setError('')
                  }}
                  className="w-full px-4 py-2.5 rounded-lg border border-border bg-background hover:bg-muted text-foreground font-medium transition-colors flex items-center justify-center gap-2"
                >
                  <ArrowLeft className="h-4 w-4" /> Back
                </button>
              </form>
            </>
          )}
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-8">
          Need help? <Link href="#" className="text-primary hover:underline">Contact support</Link>
        </p>
      </div>
    </main>
  )
}

export default function RegisterPage() {
  return <RegisterPageContent />
}
