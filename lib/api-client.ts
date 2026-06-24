import {
  AuthResponse,
  LoginRequest,
  OTPVerificationRequest,
  RegisterRequest,
  ProfileUpdateRequest,
  Job,
  JobApplication,
  Interview,
  User,
} from './types'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL
const DEMO_MODE = !API_BASE_URL // If no API URL, use demo mode

export class ApiClient {
  private baseUrl: string
  private token: string | null = null
  private demoMode: boolean

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl || API_BASE_URL || 'http://localhost:8000/api'
    this.demoMode = DEMO_MODE
    this.loadToken()
  }

  private loadToken(): void {
    if (typeof window !== 'undefined') {
      this.token = localStorage.getItem('authToken')
    }
  }

  setToken(token: string): void {
    this.token = token
    if (typeof window !== 'undefined') {
      localStorage.setItem('authToken', token)
    }
  }

  clearToken(): void {
    this.token = null
    if (typeof window !== 'undefined') {
      localStorage.removeItem('authToken')
    }
  }

  private generateMockToken(): string {
    return `mock_token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    // If demo mode, return mock data
    if (this.demoMode) {
      return this.mockRequest<T>(endpoint, options)
    }

    const headers: HeadersInit = {
      'Content-Type': 'application/json',
      ...options.headers,
    }

    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
    }

    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        ...options,
        headers,
      })

      if (!response.ok) {
        const error = await response.json().catch(() => ({
          error: 'Unknown error',
          message: response.statusText,
        }))
        throw new Error(error.message || response.statusText)
      }

      return response.json() as Promise<T>
    } catch (err) {
      // Fallback to demo mode if fetch fails
      console.warn('[API] Real API call failed, falling back to demo mode:', err)
      return this.mockRequest<T>(endpoint, options)
    }
  }

  private async mockRequest<T>(
    endpoint: string,
    _options: RequestInit = {}
  ): Promise<T> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 300))

    // Return mock data based on endpoint
    if (endpoint === '/auth/request-otp') {
      return { message: 'OTP sent to your email' } as T
    }

    if (endpoint === '/auth/verify-otp') {
      const mockToken = this.generateMockToken()
      this.setToken(mockToken)
      return {
        token: mockToken,
        user: {
          id: `user_${Date.now()}`,
          email: 'demo@candidate.com',
          name: 'Demo User',
          role: 'candidate' as any,
          profileCompleted: false,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        },
      } as T
    }

    if (endpoint === '/auth/validate') {
      return {
        id: `user_${Date.now()}`,
        email: 'demo@example.com',
        name: 'Demo User',
        role: 'candidate' as any,
        profileCompleted: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as T
    }

    if (endpoint === '/auth/logout') {
      return { message: 'Logged out successfully' } as T
    }

    if (endpoint === '/profile') {
      return {
        id: `user_${Date.now()}`,
        email: 'demo@example.com',
        name: 'Demo User',
        role: 'candidate' as any,
        profileCompleted: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as T
    }

    if (endpoint.includes('/profile/complete') || endpoint === '/profile') {
      return {
        id: `user_${Date.now()}`,
        email: 'demo@example.com',
        name: 'Demo User',
        role: 'candidate' as any,
        profileCompleted: true,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      } as T
    }

    if (endpoint === '/jobs' || endpoint.includes('/jobs')) {
      return [] as T
    }

    if (endpoint === '/applications' || endpoint.includes('/applications')) {
      return [] as T
    }

    if (endpoint === '/interviews' || endpoint.includes('/interviews')) {
      return [] as T
    }

    // Default mock response
    return { success: true } as T
  }

  // Auth Endpoints
  async requestOTP(request: LoginRequest | RegisterRequest): Promise<{ message: string }> {
    return this.request('/auth/request-otp', {
      method: 'POST',
      body: JSON.stringify(request),
    })
  }

  async verifyOTP(request: OTPVerificationRequest): Promise<AuthResponse> {
    const response = await this.request<AuthResponse>('/auth/verify-otp', {
      method: 'POST',
      body: JSON.stringify(request),
    })
    if (response.token) {
      this.setToken(response.token)
    }
    return response
  }

  async logout(): Promise<void> {
    try {
      await this.request('/auth/logout', { method: 'POST' })
    } finally {
      this.clearToken()
    }
  }

  async validateToken(): Promise<User> {
    return this.request('/auth/validate', { method: 'GET' })
  }

  // Profile Endpoints
  async getProfile(): Promise<User> {
    return this.request('/profile', { method: 'GET' })
  }

  async updateProfile(data: ProfileUpdateRequest): Promise<User> {
    return this.request('/profile', {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }

  async completeProfile(data: ProfileUpdateRequest): Promise<User> {
    return this.request('/profile/complete', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  // Job Endpoints
  async getJobs(filters?: {
    location?: string
    jobType?: string
    skills?: string[]
  }): Promise<Job[]> {
    const query = new URLSearchParams()
    if (filters?.location) query.append('location', filters.location)
    if (filters?.jobType) query.append('jobType', filters.jobType)
    if (filters?.skills) filters.skills.forEach(s => query.append('skills', s))

    return this.request(`/jobs?${query.toString()}`, { method: 'GET' })
  }

  async getJobById(id: string): Promise<Job> {
    return this.request(`/jobs/${id}`, { method: 'GET' })
  }

  async createJob(data: Omit<Job, 'id' | 'postedBy' | 'createdAt' | 'updatedAt'>): Promise<Job> {
    return this.request('/jobs', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateJob(id: string, data: Partial<Job>): Promise<Job> {
    return this.request(`/jobs/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }

  async deleteJob(id: string): Promise<void> {
    await this.request(`/jobs/${id}`, { method: 'DELETE' })
  }

  // Job Application Endpoints
  async applyForJob(jobId: string, resumeUrl?: string): Promise<JobApplication> {
    return this.request('/applications', {
      method: 'POST',
      body: JSON.stringify({ jobId, resumeUrl }),
    })
  }

  async getApplications(): Promise<JobApplication[]> {
    return this.request('/applications', { method: 'GET' })
  }

  async updateApplicationStatus(
    applicationId: string,
    status: JobApplication['status']
  ): Promise<JobApplication> {
    return this.request(`/applications/${applicationId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    })
  }

  // Interview Endpoints
  async scheduleInterview(data: Omit<Interview, 'id' | 'createdAt' | 'updatedAt'>): Promise<Interview> {
    return this.request('/interviews', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async getInterviews(): Promise<Interview[]> {
    return this.request('/interviews', { method: 'GET' })
  }

  async updateInterview(id: string, data: Partial<Interview>): Promise<Interview> {
    return this.request(`/interviews/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  }
}

export const apiClient = new ApiClient()
