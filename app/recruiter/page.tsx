'use client'

import { useAuth } from '@/lib/auth-context'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardSidebar } from '@/components/DashboardSidebar'
import { Button } from '@/components/ui/button'
import { TrendingUp, Users, Briefcase, CheckCircle, LogOut, Plus, Eye, Edit2 } from 'lucide-react'

export default function RecruiterDashboard() {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'candidates' | 'interviews'>('overview')

  useEffect(() => {
    if (!isLoading && !user) {
      router.push('/auth/login')
    }
  }, [user, isLoading, router])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  // Mock data for demo
  const stats = [
    { label: 'Active Jobs', value: 12, icon: Briefcase, color: 'from-blue-500 to-cyan-500' },
    { label: 'Total Candidates', value: 145, icon: Users, color: 'from-purple-500 to-pink-500' },
    { label: 'Pending Reviews', value: 8, icon: CheckCircle, color: 'from-orange-500 to-red-500' },
    { label: 'Interviews This Week', value: 6, icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
  ]

  const jobs = [
    { id: 1, title: 'Senior Frontend Developer', status: 'active', applications: 24, posted: '2024-01-05' },
    { id: 2, title: 'Full Stack Engineer', status: 'active', applications: 18, posted: '2024-01-08' },
    { id: 3, title: 'React Developer', status: 'active', applications: 31, posted: '2024-01-02' },
    { id: 4, title: 'Backend Engineer', status: 'active', applications: 15, posted: '2024-01-10' },
  ]

  const topCandidates = [
    { id: 1, name: 'John Doe', position: 'Senior Frontend Developer', matchScore: 95, status: 'reviewing' },
    { id: 2, name: 'Sarah Smith', position: 'Full Stack Engineer', matchScore: 88, status: 'interview_scheduled' },
    { id: 3, name: 'Mike Johnson', position: 'React Developer', matchScore: 92, status: 'shortlisted' },
    { id: 4, name: 'Emily Wilson', position: 'Backend Engineer', matchScore: 85, status: 'reviewing' },
  ]

  const interviews = [
    { id: 1, candidate: 'John Doe', position: 'Senior Frontend Developer', date: '2024-01-20', time: '10:00 AM', status: 'upcoming' },
    { id: 2, candidate: 'Sarah Smith', position: 'Full Stack Engineer', date: '2024-01-18', time: '2:00 PM', status: 'upcoming' },
    { id: 3, candidate: 'Mike Johnson', position: 'React Developer', date: '2024-01-12', time: '3:00 PM', status: 'completed' },
  ]

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar role="recruiter" />

      <main className="flex-1 md:mt-0 mt-16">
        <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/30">
          {/* Header */}
          <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-16 md:top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Welcome, {user?.name || 'Recruiter'}!</h1>
                  <p className="text-muted-foreground mt-1">{user?.email}</p>
                </div>
                <div className="flex gap-2 items-center">
                  <Button
                    onClick={() => router.push('/recruiter/jobs/new')}
                    className="bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold flex items-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Post Job
                  </Button>
                  <Button
                    onClick={() => {
                      logout()
                      router.push('/auth/login')
                    }}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    Logout
                  </Button>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-0">
                {(['overview', 'jobs', 'candidates', 'interviews'] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg font-medium transition-all whitespace-nowrap ${
                      activeTab === tab
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 md:px-8 py-8">
            {/* Overview Tab */}
            {activeTab === 'overview' && (
              <div className="space-y-8">
                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  {stats.map((stat, idx) => {
                    const Icon = stat.icon
                    return (
                      <div
                        key={idx}
                        className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 hover:border-primary/30 transition-all"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                          <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color} text-white`}>
                            <Icon className="h-5 w-5" />
                          </div>
                        </div>
                        <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                      </div>
                    )
                  })}
                </div>

                {/* Recent Jobs */}
                <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-foreground">Your Active Jobs</h2>
                    <Button
                      onClick={() => router.push('/recruiter/jobs/new')}
                      className="bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold flex items-center gap-2"
                    >
                      <Plus className="h-4 w-4" />
                      New Job
                    </Button>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Job Title</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Applications</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Posted</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {jobs.map((job) => (
                          <tr key={job.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                            <td className="py-4 px-4 text-foreground font-medium">{job.title}</td>
                            <td className="py-4 px-4 text-foreground">{job.applications}</td>
                            <td className="py-4 px-4 text-muted-foreground">{job.posted}</td>
                            <td className="py-4 px-4">
                              <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                {job.status}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex gap-2">
                                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                  <Eye className="h-4 w-4 text-muted-foreground" />
                                </button>
                                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                  <Edit2 className="h-4 w-4 text-muted-foreground" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Top Candidates */}
                <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Top Candidates</h2>
                  <div className="space-y-4">
                    {topCandidates.map(candidate => (
                      <div key={candidate.id} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors flex items-between justify-between">
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">{candidate.name}</h3>
                          <p className="text-sm text-muted-foreground">{candidate.position}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <div className="text-sm font-semibold text-foreground">{candidate.matchScore}% Match</div>
                            <span className="text-xs px-3 py-1 rounded-full font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                              {candidate.status.replace(/_/g, ' ')}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Jobs Tab */}
            {activeTab === 'jobs' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-foreground">Job Listings</h2>
                  <Button
                    onClick={() => router.push('/recruiter/jobs/new')}
                    className="bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold flex items-center gap-2"
                  >
                    <Plus className="h-4 w-4" />
                    Post New Job
                  </Button>
                </div>

                <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Job Title</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Applications</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Posted</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {jobs.map((job) => (
                          <tr key={job.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                            <td className="py-4 px-4 text-foreground font-medium">{job.title}</td>
                            <td className="py-4 px-4 text-foreground">{job.applications}</td>
                            <td className="py-4 px-4 text-muted-foreground">{job.posted}</td>
                            <td className="py-4 px-4">
                              <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                {job.status}
                              </span>
                            </td>
                            <td className="py-4 px-4">
                              <div className="flex gap-2">
                                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                  <Eye className="h-4 w-4 text-muted-foreground" />
                                </button>
                                <button className="p-2 hover:bg-muted rounded-lg transition-colors">
                                  <Edit2 className="h-4 w-4 text-muted-foreground" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Candidates Tab */}
            {activeTab === 'candidates' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Browse Candidates</h2>
                <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6">
                  <div className="space-y-4">
                    {topCandidates.map(candidate => (
                      <div key={candidate.id} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                        <div className="flex items-between justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{candidate.name}</h3>
                            <p className="text-sm text-muted-foreground">{candidate.position}</p>
                            <p className="text-xs text-muted-foreground mt-2">Match Score: {candidate.matchScore}%</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="text-xs px-3 py-1 rounded-full font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                              {candidate.status.replace(/_/g, ' ')}
                            </span>
                            <Button size="sm" className="bg-gradient-to-r from-primary to-secondary text-primary-foreground">
                              View Profile
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Interviews Tab */}
            {activeTab === 'interviews' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Scheduled Interviews</h2>
                <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6">
                  <div className="space-y-4">
                    {interviews.map(interview => (
                      <div key={interview.id} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                        <div className="flex items-between justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{interview.candidate}</h3>
                            <p className="text-sm text-muted-foreground">{interview.position}</p>
                            {interview.status === 'upcoming' && (
                              <p className="text-sm text-primary mt-2">📅 {interview.date} at {interview.time}</p>
                            )}
                            {interview.status === 'completed' && (
                              <p className="text-sm text-green-600 dark:text-green-400 mt-2">✓ Completed</p>
                            )}
                          </div>
                          <div className="text-right">
                            <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                              interview.status === 'upcoming' 
                                ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            }`}>
                              {interview.status}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
