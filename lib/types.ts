// User and Authentication Types
export type UserRole = 'candidate' | 'recruiter'

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  avatar?: string
  phone?: string
  bio?: string
  skills?: string[]
  experience?: string
  education?: string
  companyName?: string
  position?: string
  profileCompleted: boolean
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  token: string
  user: User
}

export interface LoginRequest {
  email: string
  role: UserRole
}

export interface OTPVerificationRequest {
  email: string
  otp: string
}

export interface RegisterRequest {
  name: string
  email: string
  role: UserRole
}

export interface ProfileUpdateRequest {
  name?: string
  phone?: string
  bio?: string
  avatar?: string
  skills?: string[]
  experience?: string
  education?: string
  companyName?: string
  position?: string
}

// Job Types
export interface Job {
  id: string
  title: string
  description: string
  company?: string
  location: string
  salary?: string
  jobType: 'full-time' | 'part-time' | 'contract' | 'temporary'
  experience?: string
  skills: string[]
  postedBy: string
  createdAt: string
  updatedAt: string
}

export interface JobApplication {
  id: string
  jobId: string
  candidateId: string
  status: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'accepted'
  appliedAt: string
  resumeUrl?: string
}

export interface Interview {
  id: string
  applicationId: string
  candidateId: string
  jobId: string
  scheduledAt: string
  endAt: string
  type: 'phone' | 'video' | 'in-person'
  status: 'scheduled' | 'completed' | 'cancelled' | 'no-show'
  feedback?: string
  createdAt: string
  updatedAt: string
}

// API Error Response
export interface ApiErrorResponse {
  error: string
  message: string
  statusCode: number
}

// Session/Token
export interface Session {
  token: string
  user: User
  expiresAt: number
}
