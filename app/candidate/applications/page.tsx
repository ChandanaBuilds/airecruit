'use client'

import { AppLayoutContent } from '@/app/app-layout'
import { useData } from '@/app/context/DataContext'
import { Card } from '@/components/ui/card'
import { BarChart3, CheckCircle, Clock, XCircle, MessageSquare } from 'lucide-react'

function ApplicationsContent() {
  const { applications } = useData()

  const statusConfig = {
    applied: { label: 'Applied', icon: Clock, color: 'blue' },
    reviewing: { label: 'Reviewing', icon: MessageSquare, color: 'yellow' },
    interview: { label: 'Interview', icon: CheckCircle, color: 'green' },
    rejected: { label: 'Rejected', icon: XCircle, color: 'red' },
    offered: { label: 'Offered', icon: CheckCircle, color: 'emerald' },
  }

  const grouped = Object.entries(
    applications.reduce((acc, app) => {
      if (!acc[app.status]) acc[app.status] = []
      acc[app.status].push(app)
      return acc
    }, {} as Record<string, typeof applications>)
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/30 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          My Applications
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {Object.entries(statusConfig).map(([status, config]) => {
            const count = applications.filter(a => a.status === status).length
            const Icon = config.icon
            const colorMap = {
              blue: 'from-blue-500 to-cyan-500',
              yellow: 'from-yellow-500 to-orange-500',
              green: 'from-green-500 to-emerald-500',
              red: 'from-red-500 to-pink-500',
              emerald: 'from-emerald-500 to-teal-500',
            }
            return (
              <div key={status} className="rounded-lg border border-border bg-card/50 p-4">
                <div className={`p-2.5 rounded-lg bg-gradient-to-br ${colorMap[config.color as keyof typeof colorMap]} text-white w-fit mb-3`}>
                  <Icon className="h-5 w-5" />
                </div>
                <p className="text-2xl font-bold">{count}</p>
                <p className="text-xs text-muted-foreground mt-1">{config.label}</p>
              </div>
            )
          })}
        </div>

        <div className="space-y-6">
          {grouped.map(([status, apps]) => {
            const config = statusConfig[status as keyof typeof statusConfig]
            return (
              <div key={status} className="rounded-xl border border-border bg-card/50 p-6">
                <h2 className="text-lg font-semibold mb-4 capitalize">{config.label} ({apps.length})</h2>
                <div className="space-y-3">
                  {apps.map(app => (
                    <div key={app.id} className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50 hover:border-primary/30 transition-colors">
                      <div className="flex-1">
                        <p className="font-medium">Senior React Developer</p>
                        <p className="text-xs text-muted-foreground">Applied {app.appliedDate}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-primary">{app.matchScore}%</p>
                        <p className="text-xs text-muted-foreground">Match Score</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default function Applications() {
  return (
    <AppLayoutContent>
      <ApplicationsContent />
    </AppLayoutContent>
  )
}
