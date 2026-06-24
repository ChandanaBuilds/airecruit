'use client'

import { useAuth } from '@/lib/auth-context'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { DashboardSidebar } from '@/components/DashboardSidebar'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { TrendingUp, FileText, Briefcase, CheckCircle, LogOut, MapPin, DollarSign, ArrowRight, Search } from 'lucide-react'

export default function CandidateDashboard() {
  const { user, isLoading, logout } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState<'overview' | 'jobs' | 'applications' | 'interviews' | 'profile'>('overview')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('all')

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
    { label: 'Applications', value: 8, icon: Briefcase, color: 'from-blue-500 to-cyan-500' },
    { label: 'Interviews', value: 3, icon: CheckCircle, color: 'from-purple-500 to-pink-500' },
    { label: 'Pending Reviews', value: 2, icon: FileText, color: 'from-orange-500 to-red-500' },
    { label: 'Average Match', value: '87%', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
  ]

  const jobs = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc',
      location: 'San Francisco, CA',
      salary: '$150k - $200k',
      description: 'We are looking for an experienced Frontend Developer...',
      status: 'open',
      applications: 12,
      requirements: ['React', 'TypeScript', 'Next.js'],
    },
    {
      id: 2,
      title: 'Full Stack Engineer',
      company: 'StartupXYZ',
      location: 'Remote',
      salary: '$130k - $170k',
      description: 'Join our growing team as a Full Stack Engineer...',
      status: 'open',
      applications: 8,
      requirements: ['JavaScript', 'Node.js', 'PostgreSQL'],
    },
    {
      id: 3,
      title: 'React Developer',
      company: 'Enterprise Corp',
      location: 'New York, NY',
      salary: '$120k - $160k',
      description: 'We need a skilled React Developer...',
      status: 'open',
      applications: 15,
      requirements: ['React', 'CSS', 'HTML'],
    },
  ]

  const applications = [
    { id: 1, company: 'TechCorp Inc', position: 'Senior Frontend Developer', status: 'reviewing', appliedAt: '2024-01-10', matchScore: 92 },
    { id: 2, company: 'StartupXYZ', position: 'Full Stack Engineer', status: 'applied', appliedAt: '2024-01-08', matchScore: 85 },
    { id: 3, company: 'Enterprise Corp', position: 'React Developer', status: 'interview_scheduled', appliedAt: '2024-01-05', matchScore: 78 },
  ]

  const interviews = [
    { id: 1, company: 'TechCorp Inc', position: 'Senior Frontend Developer', date: '2024-01-20', time: '10:00 AM', status: 'upcoming' },
    { id: 2, company: 'StartupXYZ', position: 'Full Stack Engineer', date: '2024-01-18', time: '2:00 PM', status: 'upcoming' },
    { id: 3, company: 'Enterprise Corp', position: 'React Developer', date: '2024-01-12', time: '3:00 PM', status: 'completed' },
  ]

  const filteredJobs = jobs.filter(job =>
    (job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase())) &&
    (selectedLocation === 'all' || job.location === selectedLocation)
  )

  const locations = ['all', ...new Set(jobs.map(j => j.location))]

  return (
    <div className="flex min-h-screen bg-background">
      <DashboardSidebar role="candidate" />

      <main className="flex-1 md:mt-0 mt-16">
        <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/30">
          {/* Header */}
          <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-16 md:top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 md:px-8 py-4">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-foreground">Welcome, {user?.name || 'Candidate'}!</h1>
                  <p className="text-muted-foreground mt-1">{user?.email}</p>
                </div>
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

              {/* Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-0">
                {(['overview', 'jobs', 'applications', 'interviews', 'profile'] as const).map((tab) => (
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

                {/* Recent Applications */}
                <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6">
                  <h2 className="text-2xl font-bold text-foreground mb-6">Recent Applications</h2>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b border-border">
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Company</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Position</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Status</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Match</th>
                          <th className="text-left py-3 px-4 font-semibold text-foreground">Applied</th>
                        </tr>
                      </thead>
                      <tbody>
                        {applications.map((app) => (
                          <tr key={app.id} className="border-b border-border hover:bg-muted/30 transition-colors">
                            <td className="py-4 px-4 text-foreground font-medium">{app.company}</td>
                            <td className="py-4 px-4 text-foreground">{app.position}</td>
                            <td className="py-4 px-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                                app.status === 'reviewing' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                app.status === 'interview_scheduled' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                              }`}>
                                {app.status.replace(/_/g, ' ')}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-foreground font-medium">{app.matchScore}%</td>
                            <td className="py-4 px-4 text-muted-foreground">{app.appliedAt}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Jobs Tab */}
            {activeTab === 'jobs' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">Browse Jobs</h2>
                
                {/* Filters */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
                    <input
                      type="text"
                      placeholder="Search by job title or company..."
                      value={searchTerm}
                      onChange={e => setSearchTerm(e.target.value)}
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                  <select
                    value={selectedLocation}
                    onChange={e => setSelectedLocation(e.target.value)}
                    className="px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                  >
                    {locations.map(loc => (
                      <option key={loc} value={loc}>
                        {loc === 'all' ? 'All Locations' : loc}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Jobs Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {filteredJobs.map(job => (
                    <div
                      key={job.id}
                      className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 hover:border-primary/30 transition-all"
                    >
                      <div className="mb-4">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-lg font-bold text-foreground">{job.title}</h3>
                            <p className="text-sm text-muted-foreground">{job.company}</p>
                          </div>
                          <span className="text-xs px-3 py-1 rounded-full font-medium bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                            {job.status}
                          </span>
                        </div>
                      </div>

                      <div className="space-y-3 mb-6">
                        <div className="flex items-center gap-2 text-sm">
                          <MapPin className="h-4 w-4 text-primary" />
                          <span className="text-muted-foreground">{job.location}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <DollarSign className="h-4 w-4 text-primary" />
                          <span className="text-muted-foreground">{job.salary}</span>
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

                      <div className="mb-6">
                        <p className="text-xs font-semibold text-foreground mb-2">Required Skills</p>
                        <div className="flex flex-wrap gap-2">
                          {job.requirements.map((req, idx) => (
                            <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                              {req}
                            </span>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold py-2.5 flex items-center justify-center gap-2">
                        Apply Now
                        <ArrowRight className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Applications Tab */}
            {activeTab === 'applications' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">My Applications</h2>
                <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6">
                  <div className="space-y-4">
                    {applications.map(app => (
                      <div key={app.id} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{app.position}</h3>
                            <p className="text-sm text-muted-foreground">{app.company}</p>
                            <p className="text-xs text-muted-foreground mt-2">Applied: {app.appliedAt}</p>
                          </div>
                          <div className="text-right">
                            <div className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                              {app.status.replace(/_/g, ' ')}
                            </div>
                            <p className="text-sm font-semibold text-foreground mt-2">{app.matchScore}% Match</p>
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
                <h2 className="text-2xl font-bold text-foreground">My Interviews</h2>
                <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6">
                  <div className="space-y-4">
                    {interviews.map(interview => (
                      <div key={interview.id} className="p-4 border border-border rounded-lg hover:bg-muted/30 transition-colors">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="font-semibold text-foreground">{interview.position}</h3>
                            <p className="text-sm text-muted-foreground">{interview.company}</p>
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

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <h2 className="text-2xl font-bold text-foreground">My Profile</h2>
                <div className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-8 max-w-2xl">
                  <div className="space-y-6">
                    <div>
                      <label className="text-sm font-semibold text-foreground">Full Name</label>
                      <p className="text-foreground mt-2">{user?.name}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground">Email</label>
                      <p className="text-foreground mt-2">{user?.email}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground">Role</label>
                      <p className="text-foreground mt-2 capitalize">{user?.role}</p>
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-foreground">Member Since</label>
                      <p className="text-foreground mt-2">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold py-2.5">
                      Edit Profile
                    </Button>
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
