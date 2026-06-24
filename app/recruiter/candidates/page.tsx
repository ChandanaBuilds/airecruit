'use client'

import { AppLayoutContent } from '@/app/app-layout'
import { useData } from '@/app/context/DataContext'
import { Button } from '@/components/ui/button'
import { Star, Mail, Phone, Briefcase } from 'lucide-react'
import { useState } from 'react'

function CandidatesContent() {
  const { candidates } = useData()
  const [sortBy, setSortBy] = useState<'match' | 'name'>('match')

  const sorted = [...candidates].sort((a, b) => {
    if (sortBy === 'match') return b.match - a.match
    return a.name.localeCompare(b.name)
  })

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/30 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            Candidates
          </h1>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value as any)}
            className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="match">Sort by Match</option>
            <option value="name">Sort by Name</option>
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sorted.map(candidate => (
            <div key={candidate.id} className="rounded-xl border border-border bg-card/50 p-6 hover:border-primary/30 transition-all">
              <div className="mb-4">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-foreground">{candidate.name}</h3>
                    <p className="text-xs text-muted-foreground">{candidate.experience}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-primary">{candidate.match}%</p>
                    <p className="text-xs text-muted-foreground">Match</p>
                  </div>
                </div>
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <a href={`mailto:${candidate.email}`} className="text-primary hover:underline">
                    {candidate.email}
                  </a>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span className="text-foreground">{candidate.phone}</span>
                </div>
              </div>

              <div className="mb-4">
                <p className="text-xs font-semibold text-muted-foreground mb-2">Skills</p>
                <div className="flex flex-wrap gap-1.5">
                  {candidate.skills.slice(0, 3).map((skill, idx) => (
                    <span key={idx} className="text-xs px-2 py-1 rounded-md bg-primary/10 text-primary border border-primary/20">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" className="flex-1 bg-primary text-primary-foreground">
                  <Star className="h-4 w-4 mr-1" />
                  Save
                </Button>
                <Button size="sm" variant="outline" className="flex-1">
                  View
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Candidates() {
  return (
    <AppLayoutContent>
      <CandidatesContent />
    </AppLayoutContent>
  )
}
