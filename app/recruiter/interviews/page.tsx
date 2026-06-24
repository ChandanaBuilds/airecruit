'use client'

import { AppLayoutContent } from '@/app/app-layout'
import { useData } from '@/app/context/DataContext'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, User, MessageSquare, CheckCircle, X } from 'lucide-react'

function InterviewsContent() {
  const { interviews, updateInterview } = useData()

  const scheduled = interviews.filter(i => i.status === 'scheduled')
  const completed = interviews.filter(i => i.status === 'completed')

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/30 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Interview Management
        </h1>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="rounded-lg border border-border bg-card/50 p-4">
            <p className="text-sm text-muted-foreground">Scheduled</p>
            <p className="text-2xl font-bold mt-1">{scheduled.length}</p>
          </div>
          <div className="rounded-lg border border-border bg-card/50 p-4">
            <p className="text-sm text-muted-foreground">Completed</p>
            <p className="text-2xl font-bold mt-1">{completed.length}</p>
          </div>
          <div className="rounded-lg border border-border bg-card/50 p-4">
            <p className="text-sm text-muted-foreground">Total</p>
            <p className="text-2xl font-bold mt-1">{interviews.length}</p>
          </div>
        </div>

        {/* Scheduled Interviews */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Scheduled Interviews</h2>
          <div className="space-y-4">
            {scheduled.map(interview => (
              <div key={interview.id} className="rounded-xl border border-border bg-card/50 p-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Candidate</p>
                    <p className="font-semibold">Senior React Developer</p>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span>{interview.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Clock className="h-4 w-4 text-primary" />
                      <span>{interview.time}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Interviewer</p>
                    <p className="font-semibold">{interview.interviewer}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" className="gap-2">
                    <MessageSquare className="h-4 w-4" />
                    Send Reminder
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => updateInterview(interview.id, { status: 'cancelled' })}
                  >
                    <X className="h-4 w-4 mr-1" />
                    Cancel
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Completed Interviews */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Completed Interviews</h2>
          <div className="space-y-4">
            {completed.map(interview => (
              <div key={interview.id} className="rounded-xl border border-border bg-card/50 p-6">
                <div className="flex items-start justify-between">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 flex-1">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Candidate</p>
                      <p className="font-semibold">Senior React Developer</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Date</p>
                      <p className="font-semibold">{interview.date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">Rating</p>
                      <p className="font-semibold">{interview.rating || '-'}/5</p>
                    </div>
                  </div>
                  <CheckCircle className="h-5 w-5 text-green-500" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Interviews() {
  return (
    <AppLayoutContent>
      <InterviewsContent />
    </AppLayoutContent>
  )
}
