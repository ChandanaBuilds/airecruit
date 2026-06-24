'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { UserRole } from '@/lib/types'
import { apiClient } from '@/lib/api-client'
import { saveSession } from '@/lib/auth-utils'

export default function LoginPage() {
  const router = useRouter()
  const [step, setStep] = useState<'email' | 'otp'>('email')
  const [role, setRole] = useState<UserRole>('candidate')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [demoMode, setDemoMode] = useState(false)

  const handleRequestOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      if (!email.includes('@')) {
        setError('Please enter a valid email')
        setIsLoading(false)
        return
      }

      // Call API (will use demo mode if no backend)
      await apiClient.requestOTP({ email, role })
      setStep('otp')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send OTP')
    } finally {
      setIsLoading(false)
    }
  }

  const handleVerifyOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      if (otp.length !== 6) {
        setError('Please enter a 6-digit OTP')
        setIsLoading(false)
        return
      }

      const response = await apiClient.verifyOTP({ email, otp })

      // Add role to user object
      const userWithRole = {
        ...response.user,
        role: role,
        profileCompleted: true,
      }

      // Save session using the proper auth utils
      saveSession({
        token: response.token,
        user: userWithRole,
        expiresAt: Date.now() + 24 * 60 * 60 * 1000,
      })

      // Set cookie for middleware
      if (typeof window !== 'undefined') {
        document.cookie = `authToken=${response.token}; path=/; max-age=${24 * 60 * 60}`
      }

      // Redirect directly to dashboard based on role
      router.push(role === 'candidate' ? '/candidate' : '/recruiter')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Invalid OTP')
    } finally {
      setIsLoading(false)
    }
  }

  const handleDemoLogin = (selectedRole: UserRole) => {
    setRole(selectedRole)
    setEmail(selectedRole === 'candidate' ? 'demo@candidate.com' : 'demo@recruiter.com')
    setDemoMode(true)
    setOtp('')
    // Go directly to OTP step for demo
    setStep('otp')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">RecruitAI</h1>
            <p className="text-gray-600">Sign in to your account</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {step === 'email' ? (
            <form onSubmit={handleRequestOTP} className="space-y-4">
              {/* Role Selection */}
              <div className="grid grid-cols-2 gap-3">
                {(['candidate', 'recruiter'] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRole(r)}
                    className={`p-3 rounded-lg border-2 transition-all text-sm font-medium ${
                      role === r
                        ? 'border-blue-500 bg-blue-50 text-blue-700'
                        : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    {r === 'candidate' ? '🔍 Find a Job' : '👥 Hire Talent'}
                  </button>
                ))}
              </div>

              {/* Email Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={isLoading}
                  className="w-full"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isLoading || !email}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium"
              >
                {isLoading ? 'Sending OTP...' : 'Send OTP'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              {/* Email Display */}
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  Verify with <span className="font-medium text-gray-900">{email}</span>
                </p>
              </div>

              {/* OTP Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter OTP
                </label>
                <Input
                  type="text"
                  placeholder="000000"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  maxLength={6}
                  disabled={isLoading}
                  className="w-full text-center text-2xl tracking-widest"
                />
                {demoMode && (
                  <p className="text-xs text-gray-500 mt-2">Demo OTP: any 6 digits (e.g., 123456)</p>
                )}
              </div>

              {/* Verify Button */}
              <Button
                type="submit"
                disabled={isLoading || otp.length !== 6}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium"
              >
                {isLoading ? 'Verifying...' : 'Verify & Login'}
              </Button>

              {/* Back Button */}
              <Button
                type="button"
                onClick={() => {
                  setStep('email')
                  setOtp('')
                }}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-medium"
              >
                Back
              </Button>
            </form>
          )}

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-1 border-t border-gray-200"></div>
            <span className="px-3 text-sm text-gray-500">or</span>
            <div className="flex-1 border-t border-gray-200"></div>
          </div>

          {/* Demo Buttons */}
          <div className="space-y-2">
            <p className="text-xs text-gray-500 text-center mb-2">Quick Demo</p>
            <Button
              onClick={() => handleDemoLogin('candidate')}
              className="w-full bg-green-50 hover:bg-green-100 text-green-700 border border-green-200 py-2 rounded-lg font-medium text-sm"
            >
              Demo Candidate
            </Button>
            <Button
              onClick={() => handleDemoLogin('recruiter')}
              className="w-full bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-200 py-2 rounded-lg font-medium text-sm"
            >
              Demo Recruiter
            </Button>
          </div>

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Don&apos;t have an account?{' '}
              <Link href="/auth/register" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
