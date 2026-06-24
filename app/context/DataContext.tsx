'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react'

export interface Job {
  id: string
  title: string
  company: string
  location: string
  salary: string
  description: string
  requirements: string[]
  applications: number
  status: 'open' | 'closed'
  postedDate: string
}

export interface Candidate {
  id: string
  name: string
  email: string
  phone: string
  resume?: string
  skills: string[]
  experience: string
  applications: number
  match: number
}

export interface Application {
  id: string
  jobId: string
  candidateId: string
  status: 'applied' | 'reviewing' | 'interview' | 'rejected' | 'offered'
  appliedDate: string
  matchScore: number
}

export interface Interview {
  id: string
  applicationId: string
  candidateId: string
  jobId: string
  date: string
  time: string
  interviewer: string
  status: 'scheduled' | 'completed' | 'cancelled'
  feedback?: string
  rating?: number
}

interface DataContextType {
  jobs: Job[]
  candidates: Candidate[]
  applications: Application[]
  interviews: Interview[]
  addJob: (job: Omit<Job, 'id'>) => void
  updateJob: (id: string, updates: Partial<Job>) => void
  deleteJob: (id: string) => void
  addCandidate: (candidate: Omit<Candidate, 'id'>) => void
  applyForJob: (candidateId: string, jobId: string) => void
  scheduleInterview: (interview: Omit<Interview, 'id'>) => void
  updateInterview: (id: string, updates: Partial<Interview>) => void
}

const DataContext = createContext<DataContextType | undefined>(undefined)

const mockJobs: Job[] = [
  {
    id: 'job-1',
    title: 'Senior React Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    salary: '$150K - $180K',
    description: 'Looking for an experienced React developer to join our growing team.',
    requirements: ['React', 'TypeScript', '5+ years experience', 'Node.js'],
    applications: 24,
    status: 'open',
    postedDate: '2024-06-01',
  },
  {
    id: 'job-2',
    title: 'Product Designer',
    company: 'DesignStudio',
    location: 'New York, NY',
    salary: '$120K - $150K',
    description: 'Creative product designer needed for innovative SaaS products.',
    requirements: ['Figma', 'UI/UX Design', 'Prototyping', 'User Research'],
    applications: 18,
    status: 'open',
    postedDate: '2024-06-05',
  },
  {
    id: 'job-3',
    title: 'DevOps Engineer',
    company: 'CloudServices',
    location: 'Remote',
    salary: '$130K - $160K',
    description: 'DevOps expert to manage our infrastructure and deployment pipelines.',
    requirements: ['Kubernetes', 'Docker', 'AWS', 'CI/CD', 'Terraform'],
    applications: 12,
    status: 'open',
    postedDate: '2024-06-08',
  },
]

const mockCandidates: Candidate[] = [
  {
    id: 'cand-1',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    phone: '+1 (555) 123-4567',
    resume: 'Senior developer with 7 years of experience...',
    skills: ['React', 'TypeScript', 'Node.js', 'AWS', 'PostgreSQL'],
    experience: '7+ years',
    applications: 5,
    match: 92,
  },
  {
    id: 'cand-2',
    name: 'Alex Chen',
    email: 'alex@example.com',
    phone: '+1 (555) 234-5678',
    resume: 'Full-stack developer with modern tech stack...',
    skills: ['React', 'Next.js', 'Python', 'MongoDB', 'GraphQL'],
    experience: '5+ years',
    applications: 3,
    match: 85,
  },
  {
    id: 'cand-3',
    name: 'Emma Davis',
    email: 'emma@example.com',
    phone: '+1 (555) 345-6789',
    resume: 'Product designer focused on user experience...',
    skills: ['Figma', 'Prototyping', 'User Research', 'Design Systems'],
    experience: '4+ years',
    applications: 2,
    match: 88,
  },
]

const mockApplications: Application[] = [
  {
    id: 'app-1',
    jobId: 'job-1',
    candidateId: 'cand-1',
    status: 'interview',
    appliedDate: '2024-06-10',
    matchScore: 92,
  },
  {
    id: 'app-2',
    jobId: 'job-1',
    candidateId: 'cand-2',
    status: 'reviewing',
    appliedDate: '2024-06-11',
    matchScore: 85,
  },
  {
    id: 'app-3',
    jobId: 'job-2',
    candidateId: 'cand-3',
    status: 'interview',
    appliedDate: '2024-06-12',
    matchScore: 88,
  },
]

export function DataProvider({ children }: { children: ReactNode }) {
  const [jobs, setJobs] = useState<Job[]>(mockJobs)
  const [candidates, setCandidates] = useState<Candidate[]>(mockCandidates)
  const [applications, setApplications] = useState<Application[]>(mockApplications)
  const [interviews, setInterviews] = useState<Interview[]>([
    {
      id: 'int-1',
      applicationId: 'app-1',
      candidateId: 'cand-1',
      jobId: 'job-1',
      date: '2024-06-20',
      time: '10:00 AM',
      interviewer: 'John Smith',
      status: 'scheduled',
    },
  ])

  const addJob = (job: Omit<Job, 'id'>) => {
    setJobs([...jobs, { ...job, id: `job-${Date.now()}` }])
  }

  const updateJob = (id: string, updates: Partial<Job>) => {
    setJobs(jobs.map(job => (job.id === id ? { ...job, ...updates } : job)))
  }

  const deleteJob = (id: string) => {
    setJobs(jobs.filter(job => job.id !== id))
  }

  const addCandidate = (candidate: Omit<Candidate, 'id'>) => {
    setCandidates([...candidates, { ...candidate, id: `cand-${Date.now()}` }])
  }

  const applyForJob = (candidateId: string, jobId: string) => {
    const application: Application = {
      id: `app-${Date.now()}`,
      jobId,
      candidateId,
      status: 'applied',
      appliedDate: new Date().toISOString().split('T')[0],
      matchScore: Math.floor(Math.random() * 40) + 60,
    }
    setApplications([...applications, application])
  }

  const scheduleInterview = (interview: Omit<Interview, 'id'>) => {
    setInterviews([...interviews, { ...interview, id: `int-${Date.now()}` }])
  }

  const updateInterview = (id: string, updates: Partial<Interview>) => {
    setInterviews(interviews.map(int => (int.id === id ? { ...int, ...updates } : int)))
  }

  return (
    <DataContext.Provider
      value={{ jobs, candidates, applications, interviews, addJob, updateJob, deleteJob, addCandidate, applyForJob, scheduleInterview, updateInterview }}
    >
      {children}
    </DataContext.Provider>
  )
}

export function useData() {
  const context = useContext(DataContext)
  if (!context) {
    throw new Error('useData must be used within DataProvider')
  }
  return context
}
