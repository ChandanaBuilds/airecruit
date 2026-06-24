'use client'

import { useAuth } from '@/lib/auth-context'
import { DashboardSidebar } from '@/components/DashboardSidebar'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { MapPin, Briefcase, DollarSign, ArrowRight, Search } from 'lucide-react'

export default function BrowseJobsPage() {
  const { user } = useAuth()
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedLocation, setSelectedLocation] = useState('all')

  const jobs = [
    {
      id: 1,
      title: 'Senior Frontend Developer',
      company: 'TechCorp Inc',
      location: 'San Francisco, CA',
      salary: '$150k - $200k',
      description: 'We are looking for an experienced Frontend Developer to join our team...',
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
      description: 'Join our growing team as a Full Stack Engineer and help build amazing products...',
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
      description: 'We need a skilled React Developer to enhance our frontend infrastructure...',
      status: 'open',
      applications: 15,
      requirements: ['React', 'CSS', 'HTML'],
    },
    {
      id: 4,
      title: 'Backend Engineer',
      company: 'CloudSystems',
      location: 'Remote',
      salary: '$140k - $180k',
      description: 'Looking for a Backend Engineer with expertise in scalable systems...',
      status: 'open',
      applications: 10,
      requirements: ['Python', 'AWS', 'Microservices'],
    },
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
        <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/30 p-4 md:p-8">
          <div className="max-w-7xl mx-auto">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Browse Jobs
              </h1>
              <p className="text-muted-foreground">Find your perfect role from {filteredJobs.length} open positions</p>
            </div>

            {/* Filters */}
            <div className="mb-8 flex flex-col sm:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search by job title or company..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
                />
              </div>
              <select
                value={selectedLocation}
                onChange={e => setSelectedLocation(e.target.value)}
                className="px-4 py-2.5 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary transition-colors"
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
                  className="rounded-xl border border-border bg-card/50 backdrop-blur-sm p-6 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10 flex flex-col"
                >
                  {/* Job Header */}
                  <div className="mb-4">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-lg font-bold text-foreground mb-1">{job.title}</h3>
                        <p className="text-sm text-muted-foreground">{job.company}</p>
                      </div>
                      <span className={`text-xs px-3 py-1 rounded-full font-medium ${
                        job.status === 'open'
                          ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                          : 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
                      }`}>
                        {job.status}
                      </span>
                    </div>
                  </div>

                  {/* Job Details */}
                  <div className="space-y-3 mb-6 flex-1">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{job.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <DollarSign className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{job.salary}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Briefcase className="h-4 w-4 text-primary" />
                      <span className="text-muted-foreground">{job.applications} applications</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {job.description}
                  </p>

                  {/* Requirements */}
                  <div className="mb-6">
                    <p className="text-xs font-semibold text-foreground mb-2">Required Skills</p>
                    <div className="flex flex-wrap gap-2">
                      {job.requirements.slice(0, 3).map((req, idx) => (
                        <span key={idx} className="text-xs px-2.5 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                          {req}
                        </span>
                      ))}
                      {job.requirements.length > 3 && (
                        <span className="text-xs px-2.5 py-1 rounded-md bg-muted text-muted-foreground">
                          +{job.requirements.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Button */}
                  <Button
                    className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground font-semibold py-2.5 flex items-center justify-center gap-2"
                  >
                    Apply Now
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              ))}
            </div>

            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <Briefcase className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium text-foreground mb-2">No jobs found</p>
                <p className="text-muted-foreground">Try adjusting your search filters</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
