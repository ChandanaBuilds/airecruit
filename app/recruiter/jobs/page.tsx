'use client'

import { AppLayoutContent } from '@/app/app-layout'
import { useData } from '@/app/context/DataContext'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { Briefcase, Edit, Trash2, Eye } from 'lucide-react'

function JobsListContent() {
  const { jobs, deleteJob } = useData()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/30 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Job Listings
          </h1>
          <Link href="/recruiter/jobs/new">
            <Button className="bg-gradient-to-r from-primary to-secondary">Post New Job</Button>
          </Link>
        </div>

        <div className="space-y-4">
          {jobs.map(job => (
            <div key={job.id} className="rounded-xl border border-border bg-card/50 p-6 hover:border-primary/30 transition-all">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                    <h3 className="text-lg font-bold text-foreground">{job.title}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${
                      job.status === 'open'
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400'
                    }`}>
                      {job.status}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground mb-3">{job.company} • {job.location}</p>
                  <p className="text-sm text-foreground mb-3 line-clamp-2">{job.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.requirements.slice(0, 4).map((req, idx) => (
                      <span key={idx} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                        {req}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-primary">{job.applications}</p>
                  <p className="text-xs text-muted-foreground mb-4">Applications</p>
                  <div className="flex flex-col gap-2">
                    <Link href={`/recruiter/jobs/${job.id}`}>
                      <Button size="sm" variant="outline" className="gap-2 w-full">
                        <Eye className="h-4 w-4" />
                        View
                      </Button>
                    </Link>
                    <Button size="sm" variant="outline" className="gap-2 w-full">
                      <Edit className="h-4 w-4" />
                      Edit
                    </Button>
                    <Button size="sm" variant="outline" className="gap-2 w-full text-destructive hover:text-destructive"
                      onClick={() => deleteJob(job.id)}>
                      <Trash2 className="h-4 w-4" />
                      Delete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function JobsList() {
  return (
    <AppLayoutContent>
      <JobsListContent />
    </AppLayoutContent>
  )
}
