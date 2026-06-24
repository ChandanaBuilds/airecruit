'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useAuth } from '@/lib/auth-context'
import { apiClient } from '@/lib/api-client'
import { UserRole } from '@/lib/types'

export default function OnboardingPage() {
  const router = useRouter()
  const { user, isLoading: authLoading, refreshUser } = useAuth()
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    phone: '',
    bio: '',
    avatar: '',
    skills: [] as string[],
    experience: '',
    education: '',
    companyName: '',
    position: '',
  })

  useEffect(() => {
    // Redirect to login if not authenticated
    if (!authLoading && !user) {
      router.push('/auth/login')
    }
    
    // Redirect to dashboard if profile is already completed
    if (!authLoading && user?.profileCompleted) {
      const dashboardPath = user.role === 'candidate' ? '/candidate' : '/recruiter'
      router.push(dashboardPath)
    }
  }, [user, authLoading, router])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSkillsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const skills = e.target.value.split(',').map((s) => s.trim())
    setFormData((prev) => ({ ...prev, skills }))
  }

  const handleNext = () => {
    setError('')
    if (step === 1) {
      if (!formData.phone) {
        setError('Please enter your phone number')
        return
      }
    } else if (step === 2 && user?.role === 'candidate') {
      if (!formData.bio) {
        setError('Please enter your bio')
        return
      }
    } else if (step === 2 && user?.role === 'recruiter') {
      if (!formData.companyName) {
        setError('Please enter your company name')
        return
      }
    }
    setStep(step + 1)
  }

  const handleBack = () => {
    if (step > 1) setStep(step - 1)
  }

  const handleComplete = async () => {
    setError('')
    setIsLoading(true)

    try {
      const updateData: Record<string, any> = {
        phone: formData.phone,
      }

      if (user?.role === 'candidate') {
        updateData.bio = formData.bio
        updateData.skills = formData.skills.filter((s) => s)
        updateData.experience = formData.experience
        updateData.education = formData.education
      } else if (user?.role === 'recruiter') {
        updateData.companyName = formData.companyName
        updateData.position = formData.position
        updateData.bio = formData.bio
      }

      const updatedUser = await apiClient.completeProfile(updateData)
      refreshUser(updatedUser)
      router.push('/dashboard')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to complete profile')
    } finally {
      setIsLoading(false)
    }
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  const maxSteps = user.role === 'candidate' ? 4 : 3
  const progress = (step / maxSteps) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">Complete Your Profile</h1>
            <p className="text-sm text-gray-600">
              Step {step} of {maxSteps}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-6">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Step 1: Contact Information */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone Number
                </label>
                <Input
                  type="tel"
                  name="phone"
                  placeholder="+1 (555) 000-0000"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Avatar URL (Optional)
                </label>
                <Input
                  type="url"
                  name="avatar"
                  placeholder="https://example.com/avatar.jpg"
                  value={formData.avatar}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {/* Step 2: Role-Specific Information */}
          {step === 2 && (
            <div className="space-y-4">
              {user.role === 'candidate' ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Bio
                    </label>
                    <Textarea
                      name="bio"
                      placeholder="Tell us about yourself..."
                      value={formData.bio}
                      onChange={handleInputChange}
                      className="w-full"
                      rows={4}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Skills (comma-separated)
                    </label>
                    <Input
                      type="text"
                      placeholder="React, Node.js, TypeScript..."
                      value={formData.skills.join(', ')}
                      onChange={handleSkillsChange}
                      className="w-full"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Company Name
                    </label>
                    <Input
                      type="text"
                      name="companyName"
                      placeholder="Your Company"
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Position
                    </label>
                    <Input
                      type="text"
                      name="position"
                      placeholder="HR Manager"
                      value={formData.position}
                      onChange={handleInputChange}
                      className="w-full"
                    />
                  </div>
                </>
              )}
            </div>
          )}

          {/* Step 3: Additional Information */}
          {step === 3 && user.role === 'candidate' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Experience (Years)
                </label>
                <Input
                  type="text"
                  name="experience"
                  placeholder="e.g., 3 years in web development"
                  value={formData.experience}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Education
                </label>
                <Input
                  type="text"
                  name="education"
                  placeholder="e.g., Bachelor in Computer Science"
                  value={formData.education}
                  onChange={handleInputChange}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {/* Step 3 (Recruiter) / Step 4 (Candidate): Bio */}
          {((step === 3 && user.role === 'recruiter') || (step === 4 && user.role === 'candidate')) && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  {user.role === 'recruiter' ? 'Company Bio' : 'Additional Bio'}
                </label>
                <Textarea
                  name="bio"
                  placeholder="Tell us more about yourself or your company..."
                  value={formData.bio}
                  onChange={handleInputChange}
                  className="w-full"
                  rows={4}
                />
              </div>
            </div>
          )}

          {/* Buttons */}
          <div className="flex gap-3 mt-6">
            {step > 1 && (
              <Button
                onClick={handleBack}
                disabled={isLoading}
                className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-900 py-2 rounded-lg font-medium"
              >
                Back
              </Button>
            )}
            {step < maxSteps ? (
              <Button
                onClick={handleNext}
                disabled={isLoading}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium"
              >
                Next
              </Button>
            ) : (
              <Button
                onClick={handleComplete}
                disabled={isLoading}
                className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium"
              >
                {isLoading ? 'Completing...' : 'Complete Setup'}
              </Button>
            )}
          </div>

          {/* Skip Option */}
          <div className="text-center mt-4">
            <button
              onClick={() => router.push('/dashboard')}
              disabled={isLoading}
              className="text-sm text-gray-600 hover:text-gray-700 font-medium"
            >
              Skip for now
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
