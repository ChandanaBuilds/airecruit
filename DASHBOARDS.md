# RecruitAI Dashboards Guide

## Overview

RecruitAI includes fully functional, role-based dashboards for both Candidates and Recruiters. All dashboards are backend-ready and can be easily connected to your API.

---

## Candidate Dashboards

### 1. Candidate Dashboard (`/candidate`)
**Main overview page for job seekers**

Features:
- Welcome greeting with personalized user name
- Key Statistics Cards:
  - Total Applications (8)
  - Scheduled Interviews (3)
  - Pending Reviews (2)
  - Average Match Score (87%)
- Recent Applications section showing:
  - Job position and company
  - Application date
  - Match score
  - Application status (Reviewing, Applied, Rejected)
- Upcoming Interviews section with:
  - Interview details
  - Date and time
  - Company name
- Quick navigation to view all applications and interviews

**Navigation:**
- Left sidebar for quick access to all candidate features
- Responsive mobile menu
- Logout button

---

### 2. Browse Jobs (`/candidate/jobs`)
**Job search and discovery page**

Features:
- Search functionality by job title or company
- Location-based filtering
- Job grid display (2 columns on desktop, 1 on mobile)
- For each job listing:
  - Job title and company
  - Location (with icon)
  - Salary range
  - Number of applicants
  - Job description preview
  - Required skills tags
  - Status badge (Open/Closed)
  - Apply Now button
- Responsive design

**Search Filters:**
- Text search across job titles and companies
- Location dropdown filter
- Real-time filtering

---

### 3. My Applications (`/candidate/applications`)
**Track all job applications**

Shows:
- List of all submitted applications
- Application status tracking
- Company and position details
- Application date
- Match scores
- Quick status view

---

### 4. Interviews (`/candidate/interviews`)
**Manage scheduled interviews**

Displays:
- Upcoming scheduled interviews
- Past completed interviews
- Interview details:
  - Company name
  - Position title
  - Date and time
  - Interview status
- Calendar view for scheduling

---

### 5. Profile (`/profile`)
**Personal profile management**

Features:
- Edit personal information
- Upload/manage resume
- Add skills and experience
- Update contact information
- View profile completion status

---

## Recruiter Dashboards

### 1. Recruiter Dashboard (`/recruiter`)
**Main overview for hiring managers**

Features:
- Welcome header with dashboard title
- "Post New Job" quick action button
- Key Statistics Cards:
  - Active Job Postings (5)
  - Total Candidates in Database (156)
  - Total Applications Received (42)
  - Pending Reviews (8)
- Active Job Postings section showing:
  - Job title
  - Date posted
  - Number of applicants
  - Status (Active/Closed)
  - Quick view button
- Top Candidates section displaying:
  - Candidate name
  - Target position
  - Match score (%)
  - Current status (Reviewing, Interviewing, Applied)
- View All links for complete lists

**Navigation:**
- Left sidebar with recruiter-specific options
- Quick access to post jobs, view listings, browse candidates
- Responsive mobile menu

---

### 2. Job Listings (`/recruiter/jobs`)
**Manage and view all posted jobs**

Features:
- List of all job postings
- For each job:
  - Job title and company
  - Date posted
  - Number of active applicants
  - Status indicator
  - View/Edit/Delete options
- Filter jobs by status
- Search functionality

---

### 3. Post New Job (`/recruiter/jobs/new`)
**Create and post new job openings**

Form Fields:
- Job title
- Job description
- Required skills
- Salary range
- Location
- Employment type (Full-time, Part-time, Contract)
- Experience level
- Number of positions

---

### 4. Browse Candidates (`/recruiter/candidates`)
**Search and view candidate pool**

Features:
- Candidate search by name, skills, experience
- Candidate profiles with:
  - Name and headline
  - Experience summary
  - Skills and qualifications
  - Match score to current job openings
  - Application status
- Bulk operations (Add to job, Send interview invite)
- Filtering by experience level, skills, location

---

### 5. Interviews (`/recruiter/interviews`)
**Schedule and manage interviews**

Features:
- Upcoming scheduled interviews
- Past completed interviews
- Interview details:
  - Candidate name
  - Position
  - Interview date/time
  - Interview format (Phone, Video, In-person)
  - Interviewer assigned
- Schedule new interviews
- Send interview invitations
- Record interview feedback

---

## Shared Features

### Authentication
All dashboards require authentication via:
- Email + OTP login
- Email + OTP registration
- Session management

### Navigation
- **Sidebar Navigation**: Always visible on desktop, collapsible on mobile
- **Active Route Highlighting**: Current page is highlighted in the sidebar
- **Logout Option**: Available in the sidebar footer
- **Mobile Responsive**: Hamburger menu on mobile devices

### Design System
- **Color Scheme**: Blue/Purple gradient primary colors
- **Responsive Grid**: Adapts from 1 to 4 columns based on screen size
- **Card-based Layout**: Modern card design with hover effects
- **Icons**: Consistent emoji icons for easy recognition
- **Typography**: Clear hierarchy with gradient text for titles

### Status Badges
- **Blue**: Reviewing/In Process
- **Green**: Applied/Active/Open
- **Purple**: Interviewing
- **Red**: Rejected/Closed
- **Orange**: Pending/Warning

---

## Backend Integration

### Current State: Demo Mode
All dashboards currently use mock data for demonstration:
```typescript
// Mock data is defined in each page component
const stats = [...]
const jobs = [...]
const applications = [...]
```

### To Connect to Backend:

1. **Update API Client** (`lib/api-client.ts`)
   ```typescript
   // Replace mock responses with real API calls
   if (endpoint === '/jobs') {
     const response = await fetch(`${this.baseUrl}/jobs`, ...)
     return response.json()
   }
   ```

2. **Set API URL** in `.env.local`
   ```bash
   NEXT_PUBLIC_API_URL=https://your-api.com/api
   ```

3. **Update Dashboard Pages**
   - Replace mock data with API calls
   - Use `useEffect` for data fetching
   - Implement proper loading and error states

### Example: Connecting Jobs API
```typescript
// Before (Demo Mode)
const jobs = [
  { id: 1, title: 'Senior Frontend Developer', ... },
  ...
]

// After (Backend Connected)
const [jobs, setJobs] = useState([])
const [loading, setLoading] = useState(true)

useEffect(() => {
  const fetchJobs = async () => {
    try {
      const data = await apiClient.getJobs()
      setJobs(data)
    } catch (err) {
      console.error('Failed to fetch jobs:', err)
    } finally {
      setLoading(false)
    }
  }
  fetchJobs()
}, [])
```

---

## File Structure

```
app/
├── candidate/
│   ├── page.tsx              # Main candidate dashboard
│   ├── layout.tsx            # Candidate layout with auth protection
│   ├── jobs/
│   │   └── page.tsx          # Browse jobs page
│   ├── applications/
│   │   └── page.tsx          # My applications
│   ├── interviews/
│   │   └── page.tsx          # Candidate interviews
│   └── profile/
│       └── page.tsx          # Candidate profile
├── recruiter/
│   ├── page.tsx              # Main recruiter dashboard
│   ├── layout.tsx            # Recruiter layout with auth protection
│   ├── jobs/
│   │   ├── page.tsx          # Job listings
│   │   └── new/
│   │       └── page.tsx      # Post new job
│   ├── candidates/
│   │   └── page.tsx          # Browse candidates
│   └── interviews/
│       └── page.tsx          # Manage interviews
└── profile/
    └── page.tsx              # User profile management

components/
└── DashboardSidebar.tsx      # Shared sidebar component
```

---

## Features Ready for Backend

### Data Models
- User (with role: 'candidate' | 'recruiter')
- Job Posting
- Application
- Interview
- Candidate Profile

### API Endpoints Needed
```
GET /api/jobs                    # Get all jobs
GET /api/jobs/:id                # Get job details
POST /api/jobs                   # Create new job
PUT /api/jobs/:id                # Update job
DELETE /api/jobs/:id             # Delete job

GET /api/candidates              # Get all candidates
GET /api/candidates/:id          # Get candidate details
PUT /api/candidates/:id          # Update candidate

GET /api/applications            # Get user's applications
POST /api/applications           # Submit application
PUT /api/applications/:id        # Update application status

GET /api/interviews              # Get interviews
POST /api/interviews             # Schedule interview
PUT /api/interviews/:id          # Update interview

GET /api/profile                 # Get user profile
PUT /api/profile                 # Update user profile
```

---

## Testing

To test the dashboards:

1. **Login with Demo Credentials**
   - Navigate to `/auth/login`
   - Click "Demo Candidate" or "Demo Recruiter"
   - Enter any 6-digit OTP

2. **Navigate to Dashboards**
   - Candidate: `/candidate`
   - Recruiter: `/recruiter`

3. **Test Navigation**
   - Click sidebar items
   - Test mobile responsiveness
   - Test search and filters

---

## Customization

### Modify Mock Data
Edit the `jobs`, `stats`, and `applications` arrays in each page component.

### Change Styling
Update the Tailwind CSS classes in components:
- Color scheme: Change gradient colors (`from-primary to-secondary`)
- Spacing: Adjust `p-` and `m-` values
- Breakpoints: Modify responsive prefixes (`md:`, `lg:`)

### Add New Pages
1. Create new file in appropriate role folder
2. Import `DashboardSidebar`
3. Import `useAuth` for authentication
4. Wrap with `<div className="flex min-h-screen">` layout

