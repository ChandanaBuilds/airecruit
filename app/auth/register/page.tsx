'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { UserRole } from '@/lib/types'
import { apiClient } from '@/lib/api-client'
import { saveSession } from '@/lib/auth-utils'

export default function RegisterPage() {
  const router = useRouter()
  const [step, setStep] = useState<'info' | 'verify'>('info')
  const [role, setRole] = useState<UserRole>('candidate')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [otp, setOtp] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleRequestOTP = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // Validate inputs
      if (!name.trim()) {
        setError('Please enter your name')
        setIsLoading(false)
        return
      }

      if (!email.includes('@')) {
        setError('Please enter a valid email')
        setIsLoading(false)
        return
      }

      // Real API call
      await apiClient.requestOTP({ name, email, role })
      setStep('verify')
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

      // Add role and name to user object
      const userWithDetails = {
        ...response.user,
        role: role,
        name: name,
        profileCompleted: true,
      }

      // Save session using the proper auth utils
      saveSession({
        token: response.token,
        user: userWithDetails,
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

  const handleResendOTP = async () => {
    setError('')
    setIsLoading(true)

    try {
      await apiClient.requestOTP({ name, email, role })
      setOtp('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to resend OTP')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Create Account</h1>
            <p className="text-gray-600">Join RecruitAI today</p>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {step === 'info' ? (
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

              {/* Full Name Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Full Name
                </label>
                <Input
                  type="text"
                  placeholder="John Doe"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  disabled={isLoading}
                  className="w-full"
                />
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
                disabled={isLoading || !name || !email}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium"
              >
                {isLoading ? 'Creating Account...' : 'Continue'}
              </Button>
            </form>
          ) : (
            <form onSubmit={handleVerifyOTP} className="space-y-4">
              {/* Email Display */}
              <div className="p-3 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">
                  Verification code sent to{' '}
                  <span className="font-medium text-gray-900">{email}</span>
                </p>
              </div>

              {/* OTP Input */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Enter Verification Code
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
                <p className="text-xs text-gray-500 mt-2">Demo OTP: any 6 digits (e.g., 123456)</p>
              </div>

              {/* Verify Button */}
              <Button
                type="submit"
                disabled={isLoading || otp.length !== 6}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium"
              >
                {isLoading ? 'Verifying...' : 'Verify & Create Account'}
              </Button>

              {/* Resend Button */}
              <Button
                type="button"
                onClick={handleResendOTP}
                disabled={isLoading}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-medium"
              >
                Resend Code
              </Button>

              {/* Back Button */}
              <Button
                type="button"
                onClick={() => {
                  setStep('info')
                  setOtp('')
                }}
                className="w-full border border-gray-300 hover:bg-gray-50 text-gray-700 py-2 rounded-lg font-medium"
              >
                Back
              </Button>
            </form>
          )}

          {/* Footer */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/auth/login" className="text-blue-600 hover:text-blue-700 font-medium">
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
