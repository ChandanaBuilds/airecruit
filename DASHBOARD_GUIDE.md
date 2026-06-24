# RecruitAI Dashboard - Complete Visual Guide

## System Flow

```
┌─────────────────────────────────────────────────────────────────┐
│                    RecruitAI Login Page                         │
│                   /auth/login or /register                      │
└─────────────────────────────────────────────────────────────────┘
                              │
                ┌─────────────┴─────────────┐
                │                           │
                ▼                           ▼
        ┌──────────────────┐      ┌──────────────────┐
        │ Candidate Role   │      │ Recruiter Role   │
        │ (Find a Job)     │      │ (Hire Talent)    │
        └──────────────────┘      └──────────────────┘
                │                           │
                │ Email + OTP               │ Email + OTP
                │                           │
                ▼                           ▼
        ┌─────────────────────────────────────────┐
        │  Session Created + Role Saved           │
        └─────────────────────────────────────────┘
                │
        ┌───────┴───────┐
        │               │
        ▼               ▼
   /candidate    /recruiter
```

---

## Candidate Dashboard (`/candidate`)

### URL: `http://localhost:3000/candidate`

```
┌─────────────────────────────────────────────────────────────────────┐
│                      CANDIDATE DASHBOARD                            │
├────────┬────────────────────────────────────────────────────────────┤
│ SIDEBAR│ HEADER: Welcome, Demo User!                               │
│        │ demo@candidate.com                  [Logout Button]        │
│ 📊     │ ┌─────────────────────────────────────────────────────────┐
│Dashbrd │ │ TAB BUTTONS: [Overview] [Jobs] [Applications] [Interv..] │
│ 🔍     │ └─────────────────────────────────────────────────────────┘
│Jobs    │                                                             │
│        │ ╔════════════════════════════════════════════════════════╗│
│ 📄     │ ║ OVERVIEW TAB - Currently Shown                         ║│
│Applic..│ ╠════════════════════════════════════════════════════════╣│
│        │ │                                                        │ │
│ 📅     │ │  ┌─────────────┐  ┌─────────────┐                    │ │
│Intrview│ │  │Applications│  │ Interviews  │  ┌─────────────┐   │ │
│        │ │  │      8      │  │      3      │  │ Pending     │   │ │
│ 👤     │ │  │            │  │            │  │ Reviews  2  │   │ │
│Profile │ │  └─────────────┘  └─────────────┘  └─────────────┘   │ │
│        │ │                                                        │ │
│        │ │  ┌─────────────────────────────────────────────────┐  │ │
│        │ │  │   Average Match: 87%                           │  │ │
│        │ │  └─────────────────────────────────────────────────┘  │ │
│        │ │                                                        │ │
│        │ ├────────────────────────────────────────────────────────┤│
│        │ │ RECENT APPLICATIONS TABLE:                            ││
│        │ ├────────────────────────────────────────────────────────┤│
│        │ │Company│Position          │Status │Match│Applied      ││
│        │ ├──────┼──────────────────┼───────┼─────┼─────────────┤│
│        │ │TechC │Senior Frontend   │Review │92%  │2024-01-10  ││
│        │ │Startup│Full Stack Eng   │Applied│85%  │2024-01-08  ││
│        │ │Enter │React Developer   │Interview 78% │2024-01-05 ││
│        │ └────────────────────────────────────────────────────────┘│
│        │                                                             │
│        └─────────────────────────────────────────────────────────────┘
└────────┴─────────────────────────────────────────────────────────────┘
```

### Tab 2: Jobs Browser
```
[Overview] [Jobs] ◄─ Currently on this tab
           
┌──────────────────────────────────────────────────────────┐
│ BROWSE JOBS                                              │
├──────────────────────────────────────────────────────────┤
│ Search: [Search by title or company...] [Filter Location] │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────────┐  ┌─────────────────────┐       │
│  │Senior Frontend Dev  │  │Full Stack Engineer  │       │
│  │TechCorp Inc         │  │StartupXYZ           │       │
│  │San Francisco, CA    │  │Remote               │       │
│  │$150k - $200k        │  │$130k - $170k        │       │
│  │                     │  │                     │       │
│  │React, TS, Next.js   │  │JS, Node, PostgreSQL │       │
│  │[Apply Now →]        │  │[Apply Now →]        │       │
│  └─────────────────────┘  └─────────────────────┘       │
│                                                           │
│  ┌─────────────────────┐                                 │
│  │React Developer      │                                 │
│  │Enterprise Corp      │                                 │
│  │New York, NY         │                                 │
│  │$120k - $160k        │                                 │
│  │[Apply Now →]        │                                 │
│  └─────────────────────┘                                 │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

### Tab 3: Applications
```
[Overview] [Jobs] [Applications] ◄─ Currently on this tab

┌──────────────────────────────────────────────────────────┐
│ MY APPLICATIONS                                          │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Senior Frontend Developer - TechCorp Inc            │ │
│  │ Applied: 2024-01-10  │  Status: REVIEWING  92% Match│ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Full Stack Engineer - StartupXYZ                    │ │
│  │ Applied: 2024-01-08  │  Status: APPLIED  85% Match │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ React Developer - Enterprise Corp                  │ │
│  │ Applied: 2024-01-05  │  Status: INTERVIEW SCHEDULED │ │
│  │                       78% Match                     │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

### Tab 4: Interviews
```
[Overview] [Jobs] [Applications] [Interviews] ◄─ Currently

┌──────────────────────────────────────────────────────────┐
│ MY INTERVIEWS                                            │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Senior Frontend Developer - TechCorp Inc            │ │
│  │ 📅 2024-01-20 at 10:00 AM  [UPCOMING]              │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Full Stack Engineer - StartupXYZ                    │ │
│  │ 📅 2024-01-18 at 2:00 PM   [UPCOMING]              │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ React Developer - Enterprise Corp                  │ │
│  │ ✓ Completed on 2024-01-12 at 3:00 PM              │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

### Tab 5: Profile
```
[Overview] [Jobs] [Applications] [Interviews] [Profile] ◄──

┌──────────────────────────────────────────────────────────┐
│ MY PROFILE                                               │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  Full Name:        Demo User                             │
│  Email:            demo@candidate.com                    │
│  Role:             Candidate                             │
│  Member Since:     January 15, 2024                      │
│                                                           │
│  ┌────────────────────────────────────────────────────┐ │
│  │ [Edit Profile Button]                              │ │
│  └────────────────────────────────────────────────────┘ │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

---

## Recruiter Dashboard (`/recruiter`)

### URL: `http://localhost:3000/recruiter`

```
┌─────────────────────────────────────────────────────────────────────┐
│                    RECRUITER DASHBOARD                              │
├────────┬────────────────────────────────────────────────────────────┤
│ SIDEBAR│ HEADER: Welcome, Demo User!                               │
│        │ demo@recruiter.com     [+ Post Job] [Logout Button]       │
│ 📊     │ ┌─────────────────────────────────────────────────────────┐
│Dashbrd │ │ TAB BUTTONS: [Overview] [Jobs] [Candidates] [Interviews] │
│ 📌     │ └─────────────────────────────────────────────────────────┘
│Post Job│                                                             │
│        │ ╔════════════════════════════════════════════════════════╗│
│ 📂     │ ║ OVERVIEW TAB - Currently Shown                         ║│
│Jobs    │ ╠════════════════════════════════════════════════════════╣│
│        │ │                                                        │ │
│ 👥     │ │  ┌─────────────┐  ┌─────────────┐                    │ │
│Candidat│ │  │Active Jobs  │  │  Candidates │ ┌─────────────┐   │ │
│        │ │  │     12      │  │     145     │ │  Pending    │   │ │
│ 📅     │ │  │            │  │            │ │  Reviews 8  │   │ │
│Intrview│ │  └─────────────┘  └─────────────┘ └─────────────┘   │ │
│        │ │                                                        │ │
│        │ │  ┌─────────────────────────────────────────────────┐  │ │
│        │ │  │ Interviews This Week: 6                        │  │ │
│        │ │  └─────────────────────────────────────────────────┘  │ │
│        │ │                                                        │ │
│        │ ├────────────────────────────────────────────────────────┤│
│        │ │ YOUR ACTIVE JOBS:                    [+ New Job]      ││
│        │ ├────────────────────────────────────────────────────────┤│
│        │ │Title│Applications│Posted│Status│Action              ││
│        │ ├─────┼────────────┼───────┼──────┼──────────────────┤│
│        │ │Sr Frontend Dev │24│2024-01-05│active│[👁] [✎] ││
│        │ │Full Stack Eng  │18│2024-01-08│active│[👁] [✎] ││
│        │ │React Dev       │31│2024-01-02│active│[👁] [✎] ││
│        │ │Backend Engineer│15│2024-01-10│active│[👁] [✎] ││
│        │ └────────────────────────────────────────────────────────┘│
│        │                                                             │
│        │ ┌────────────────────────────────────────────────────────┐│
│        │ │ TOP CANDIDATES:                                        ││
│        │ ├────────────────────────────────────────────────────────┤│
│        │ │John Doe - Sr Frontend Developer      95% Match │Review││
│        │ │Sarah Smith - Full Stack Engineer     88% Match │Intrv ││
│        │ │Mike Johnson - React Developer        92% Match │Short ││
│        │ └────────────────────────────────────────────────────────┘│
│        │                                                             │
│        └─────────────────────────────────────────────────────────────┘
└────────┴─────────────────────────────────────────────────────────────┘
```

### Tab 2: Job Listings
```
[Overview] [Jobs] ◄─ Currently on this tab
[Candidates] [Interviews]

┌──────────────────────────────────────────────────────────┐
│ JOB LISTINGS                    [+ Post New Job]         │
├──────────────────────────────────────────────────────────┤
│                                                           │
│ Title │Applications│Posted│Status│Actions              │
├──────┼────────────┼───────┼──────┼──────────────────────┤
│Sr Frontend Dev │24│2024-01-05│active│[👁 View] [✎ Edit] │
│Full Stack Eng  │18│2024-01-08│active│[👁 View] [✎ Edit] │
│React Dev       │31│2024-01-02│active│[👁 View] [✎ Edit] │
│Backend Engineer│15│2024-01-10│active│[👁 View] [✎ Edit] │
│DevOps Engineer │9 │2024-01-09│active│[👁 View] [✎ Edit] │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

### Tab 3: Browse Candidates
```
[Overview] [Jobs] [Candidates] ◄─ Currently on this tab

┌──────────────────────────────────────────────────────────┐
│ BROWSE CANDIDATES                                        │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ John Doe                                            │ │
│  │ Senior Frontend Developer                          │ │
│  │ Match: 95%  │  Status: REVIEWING                   │ │
│  │ [View Profile]                                      │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Sarah Smith                                         │ │
│  │ Full Stack Engineer                                │ │
│  │ Match: 88%  │  Status: INTERVIEW SCHEDULED         │ │
│  │ [View Profile]                                      │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Mike Johnson                                        │ │
│  │ React Developer                                    │ │
│  │ Match: 92%  │  Status: SHORTLISTED                 │ │
│  │ [View Profile]                                      │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

### Tab 4: Scheduled Interviews
```
[Overview] [Jobs] [Candidates] [Interviews] ◄─ Currently

┌──────────────────────────────────────────────────────────┐
│ SCHEDULED INTERVIEWS                                     │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ John Doe - Senior Frontend Developer               │ │
│  │ 📅 2024-01-20 at 10:00 AM  [UPCOMING]             │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Sarah Smith - Full Stack Engineer                  │ │
│  │ 📅 2024-01-18 at 2:00 PM   [UPCOMING]             │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
│  ┌─────────────────────────────────────────────────────┐ │
│  │ Mike Johnson - React Developer                     │ │
│  │ ✓ Completed on 2024-01-12 at 3:00 PM             │ │
│  └─────────────────────────────────────────────────────┘ │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

---

## Quick Start Guide

### 1. Start Dev Server
```bash
cd /vercel/share/v0-project
pnpm dev
# Server runs on http://localhost:3000
```

### 2. Visit Login Page
```
http://localhost:3000/auth/login
```

### 3. Choose Your Role
- **🔍 Find a Job** → Candidate Dashboard
- **👥 Hire Talent** → Recruiter Dashboard

### 4. Demo Login (Easiest)
- Click **Demo Candidate** or **Demo Recruiter**
- Or manually enter: email: `test@example.com`, any 6-digit OTP

### 5. Explore Tabs
- Switch between tabs using the tab buttons
- All data is demo data
- Try search and filter features

### 6. Logout
- Click **Logout** button in top-right
- Returns to login page

---

## Key Features Checklist

### Candidate Features
- ✅ View job opportunities (3 sample jobs)
- ✅ Browse applications (3 applications with statuses)
- ✅ Track interviews (3 interviews scheduled)
- ✅ View profile information
- ✅ Search and filter jobs by title/location
- ✅ Apply to jobs (UI ready)
- ✅ See match scores
- ✅ Responsive mobile design
- ✅ Logout functionality

### Recruiter Features
- ✅ View job postings (4 active jobs)
- ✅ Browse candidate pool (4 top candidates)
- ✅ Schedule interviews (3 interviews)
- ✅ Track applications (24+ per job)
- ✅ Post new jobs (UI ready)
- ✅ View candidate details
- ✅ See match scores
- ✅ Responsive mobile design
- ✅ Logout functionality

---

## Data Examples

### Candidate Stats
- Applications: 8
- Interviews: 3
- Pending Reviews: 2
- Average Match Score: 87%

### Recruiter Stats
- Active Jobs: 12
- Total Candidates: 145
- Pending Reviews: 8
- Interviews This Week: 6

### Sample Jobs
1. Senior Frontend Developer - $150k-$200k
2. Full Stack Engineer - $130k-$170k
3. React Developer - $120k-$160k
4. Backend Engineer - $140k-$180k

### Sample Applications
- TechCorp Inc - Senior Frontend Developer (92% Match)
- StartupXYZ - Full Stack Engineer (85% Match)
- Enterprise Corp - React Developer (78% Match)

### Sample Interviews
- 2024-01-20 10:00 AM - John Doe (Upcoming)
- 2024-01-18 2:00 PM - Sarah Smith (Upcoming)
- 2024-01-12 3:00 PM - Mike Johnson (Completed)

---

## Color Scheme

- **Primary**: Blue/Purple Gradient
- **Success**: Green
- **Warning**: Yellow
- **Error**: Red
- **Neutral**: Gray

---

## Dashboard Technology Stack

- **Framework**: Next.js 16 (App Router)
- **UI Library**: shadcn/ui
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context
- **Authentication**: Session Storage + Cookies

---

## Next Steps

1. **Connect Backend**: Replace demo data with API calls
2. **User Management**: Implement real authentication
3. **Job Management**: Add job creation and editing
4. **Application Tracking**: Implement application workflow
5. **Interview Scheduling**: Connect calendar integration
6. **Notifications**: Add email and in-app notifications
7. **Search**: Implement full-text search
8. **Reporting**: Add analytics and reports

---

**Status**: ✅ Complete Demo Dashboard
**Version**: 1.0
**Last Updated**: January 2024
