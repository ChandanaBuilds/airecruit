'use client'

import { AppLayoutContent } from '@/app/app-layout'
import { useData } from '@/app/context/DataContext'
import { Button } from '@/components/ui/button'
import { Calendar, Clock, User, Video, Download } from 'lucide-react'

function InterviewsContent() {
  const { interviews, updateInterview } = useData()

  const scheduled = interviews.filter(i => i.status === 'scheduled')
  const completed = interviews.filter(i => i.status === 'completed')

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/30 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          Interviews
        </h1>

        {/* Scheduled */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Calendar className="h-5 w-5 text-primary" />
            Scheduled Interviews ({scheduled.length})
          </h2>

          {scheduled.length > 0 ? (
            <div className="space-y-4">
              {scheduled.map(interview => (
                <div key={interview.id} className="rounded-xl border border-border bg-card/50 p-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground mb-4">Senior React Developer</h3>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3 text-sm">
                          <Calendar className="h-4 w-4 text-primary" />
                          <span>{interview.date}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <Clock className="h-4 w-4 text-primary" />
                          <span>{interview.time}</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm">
                          <User className="h-4 w-4 text-primary" />
                          <span>{interview.interviewer}</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col justify-between">
                      <div className="rounded-lg bg-gradient-to-br from-primary/10 to-secondary/10 p-4 border border-primary/20">
                        <p className="text-xs text-muted-foreground mb-2">Interview Type</p>
                        <p className="font-semibold text-primary">Technical Interview</p>
                      </div>
                      <div className="flex gap-2">
                        <Button className="flex-1 bg-primary text-primary-foreground gap-2" size="sm">
                          <Video className="h-4 w-4" />
                          Join Call
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-card/50 p-8 text-center">
              <Calendar className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No scheduled interviews</p>
            </div>
          )}
        </div>

        {/* Completed */}
        <div>
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500" />
            Completed Interviews ({completed.length})
          </h2>

          {completed.length > 0 ? (
            <div className="space-y-4">
              {completed.map(interview => (
                <div key={interview.id} className="rounded-xl border border-border bg-card/50 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-semibold">Senior React Developer</h3>
                      <p className="text-sm text-muted-foreground">Completed on {interview.date}</p>
                    </div>
                    {interview.rating && (
                      <div className="text-right">
                        <p className="text-sm font-semibold">Rating</p>
                        <p className="text-2xl font-bold text-primary">{interview.rating}/5</p>
                      </div>
                    )}
                  </div>
                  {interview.feedback && (
                    <div className="p-4 rounded-lg bg-background/50 border border-border/50 mb-4">
                      <p className="text-xs font-semibold text-muted-foreground mb-2">Feedback</p>
                      <p className="text-sm">{interview.feedback}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="rounded-lg border border-border bg-card/50 p-8 text-center">
              <CheckCircle className="h-12 w-12 mx-auto mb-3 text-muted-foreground opacity-50" />
              <p className="text-muted-foreground">No completed interviews</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

import { CheckCircle } from 'lucide-react'

export default function Interviews() {
  return (
    <AppLayoutContent>
      <InterviewsContent />
    </AppLayoutContent>
  )
}
