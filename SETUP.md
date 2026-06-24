# RecruitAI - Setup Guide

## Project Structure

This Next.js project is fully organized and ready to integrate with your backend API.

### Directory Overview

```
app/
├── auth/                    # Authentication pages
│   ├── login/              # Login with OTP flow
│   └── register/           # Registration with OTP flow
├── onboarding/             # Profile setup flow (only appears after signup)
├── dashboard/              # Main dashboard (appears after login)
│   ├── layout.tsx          # Dashboard layout with sidebar
│   └── page.tsx            # Role-based dashboard (Candidate/Recruiter)
├── profile/                # User profile management page
├── candidate/              # Candidate-specific pages
├── recruiter/              # Recruiter-specific pages
└── layout.tsx              # Root layout with AuthProvider

lib/
├── types.ts                # TypeScript types for API models
├── api-client.ts           # API client ready for backend integration
├── auth-utils.ts           # Authentication utilities
├── auth-context.tsx        # React context for auth state
└── ...

components/
├── ui/                     # Reusable UI components
└── ...

middleware.ts              # Route protection middleware
```

## Features

### Authentication Flow
1. **Login**: Email + OTP verification
2. **Register**: Email + OTP verification + Profile Setup (Onboarding)
3. **Role-Based Access**: Separate dashboards for Candidate and Recruiter

### Key Pages
- `/auth/login` - Login page (public)
- `/auth/register` - Registration page (public)
- `/onboarding` - Profile setup (protected, new users only)
- `/dashboard` - Main dashboard (protected, role-based content)
- `/profile` - User profile editing (protected)
- `/candidate/*` - Candidate-specific pages (protected)
- `/recruiter/*` - Recruiter-specific pages (protected)

## Setup Instructions

### 1. Environment Variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

Update with your backend API URL:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000/api
```

### 2. Install Dependencies

```bash
npm install
# or
pnpm install
# or
yarn install
```

### 3. Run Development Server

```bash
npm run dev
# or
pnpm dev
# or
yarn dev
```

Visit `http://localhost:3000`

## Backend API Integration

The API client is pre-configured and ready to connect to your backend. All API methods are defined in `lib/api-client.ts`.

### Required API Endpoints

#### Authentication
- `POST /auth/request-otp` - Request OTP for login/register
  ```
  Request: { email: string, role?: string, name?: string }
  Response: { message: string }
  ```

- `POST /auth/verify-otp` - Verify OTP and get token
  ```
  Request: { email: string, otp: string }
  Response: { token: string, user: User }
  ```

- `POST /auth/logout` - Logout user
  ```
  Response: { message: string }
  ```

- `GET /auth/validate` - Validate token
  ```
  Response: User
  ```

#### Profile
- `GET /profile` - Get current user profile
- `PATCH /profile` - Update profile
- `POST /profile/complete` - Complete onboarding profile

#### Jobs
- `GET /jobs` - List all jobs (with filters)
- `GET /jobs/:id` - Get single job
- `POST /jobs` - Create job (Recruiter only)
- `PATCH /jobs/:id` - Update job (Recruiter only)
- `DELETE /jobs/:id` - Delete job (Recruiter only)

#### Applications
- `POST /applications` - Apply for job
- `GET /applications` - Get user applications
- `PATCH /applications/:id` - Update application status

#### Interviews
- `POST /interviews` - Schedule interview
- `GET /interviews` - Get user interviews
- `PATCH /interviews/:id` - Update interview

### API Client Usage

```typescript
import { apiClient } from '@/lib/api-client'

// Request OTP
await apiClient.requestOTP({ email: 'user@example.com', role: 'candidate' })

// Verify OTP
const response = await apiClient.verifyOTP({ email, otp })
// Token is automatically saved to localStorage

// Get profile
const user = await apiClient.getProfile()

// Update profile
await apiClient.updateProfile({ bio: 'Updated bio' })

// Get jobs
const jobs = await apiClient.getJobs({ location: 'New York' })

// Apply for job
await apiClient.applyForJob(jobId, resumeUrl)
```

## Authentication Flow

### Login
1. User enters email and selects role (Candidate/Recruiter)
2. System sends OTP to email
3. User enters OTP
4. System verifies OTP and returns token + user data
5. Token is saved to localStorage and cookies
6. User redirected to `/dashboard`

### Register
1. User enters name, email, and selects role
2. System sends OTP to email
3. User verifies OTP
4. User redirected to `/onboarding` for profile setup
5. User completes profile
6. User redirected to `/dashboard`

### Protected Routes

All routes except `/auth/login` and `/auth/register` require authentication. The middleware (`middleware.ts`) automatically:
- Checks for valid token
- Redirects unauthenticated users to login
- Redirects authenticated users away from login page

## Demo Mode

For testing without a backend, demo mode works with:
- Demo emails: `demo@candidate.com` or `demo@recruiter.com`
- Demo OTP: any 6 digits (e.g., `123456`)

## Authentication Context

Use the `useAuth` hook to access auth state:

```typescript
import { useAuth } from '@/lib/auth-context'

function MyComponent() {
  const { user, isAuthenticated, logout, refreshUser } = useAuth()

  if (!user) return <div>Not authenticated</div>

  return (
    <div>
      <p>Welcome, {user.name}</p>
      <button onClick={logout}>Logout</button>
    </div>
  )
}
```

## Session Management

Sessions are managed via:
- **localStorage**: Stores user data and token (session key)
- **Cookies**: `authToken` cookie for middleware validation
- **Auto-expiry**: Sessions expire after 24 hours

## Type Safety

All API responses and requests are fully typed in `lib/types.ts`. Models include:
- `User` - User profile
- `Job` - Job listing
- `JobApplication` - Job application
- `Interview` - Interview schedule
- `AuthResponse` - Auth response with token and user

## Styling

The project uses Tailwind CSS with a custom color system. Colors are defined in `globals.css` as CSS variables that can be customized.

## Next Steps

1. **Connect Backend**: Update `NEXT_PUBLIC_API_URL` to your backend
2. **Implement API**: Create backend endpoints matching the API specification
3. **Test Auth Flow**: Test login, register, and profile setup
4. **Build Feature Pages**: Add `/candidate/jobs`, `/recruiter/jobs`, etc.
5. **Deploy**: Deploy to Vercel or your hosting platform

## Deployment

### Vercel (Recommended)

```bash
vercel deploy
```

### Docker

```bash
docker build -t recruitai .
docker run -p 3000:3000 recruitai
```

### Environment Variables for Production

```env
NEXT_PUBLIC_API_URL=https://api.yourdomain.com/api
```

## Support

For issues or questions, refer to:
- Next.js Docs: https://nextjs.org/docs
- React Docs: https://react.dev
- TypeScript Docs: https://www.typescriptlang.org/docs
