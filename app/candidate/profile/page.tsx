'use client'

import { AppLayoutContent } from '@/app/app-layout'
import { useAuth } from '@/app/context/AuthContext'
import { Button } from '@/components/ui/button'
import { Upload, Edit2, CheckCircle } from 'lucide-react'

function ProfileContent() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-card/30 p-4 md:p-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          My Profile
        </h1>

        <div className="space-y-6">
          {/* Profile Picture & Basic Info */}
          <div className="rounded-xl border border-border bg-card/50 p-8">
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-6">
                <img src={user?.avatar} alt={user?.name} className="h-24 w-24 rounded-full border-4 border-primary" />
                <div>
                  <h2 className="text-2xl font-bold">{user?.name}</h2>
                  <p className="text-muted-foreground">{user?.email}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-green-600 dark:text-green-400">
                    <CheckCircle className="h-3 w-3" />
                    Profile Complete
                  </div>
                </div>
              </div>
              <Button variant="outline" size="sm" className="gap-2">
                <Edit2 className="h-4 w-4" />
                Edit
              </Button>
            </div>
          </div>

          {/* Resume Section */}
          <div className="rounded-xl border border-border bg-card/50 p-8">
            <h3 className="text-lg font-semibold mb-4">Resume</h3>
            <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors cursor-pointer">
              <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
              <p className="text-sm font-medium mb-1">Upload your resume</p>
              <p className="text-xs text-muted-foreground">PDF, DOC or DOCX • Max 5MB</p>
            </div>
          </div>

          {/* Skills */}
          <div className="rounded-xl border border-border bg-card/50 p-8">
            <h3 className="text-lg font-semibold mb-4">Skills</h3>
            <div className="flex flex-wrap gap-2">
              {['React', 'TypeScript', 'Node.js', 'AWS', 'PostgreSQL', 'GraphQL'].map(skill => (
                <span key={skill} className="px-4 py-2 rounded-lg bg-primary/10 text-primary border border-primary/20 text-sm font-medium">
                  {skill}
                </span>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4">Add Skills</Button>
          </div>

          {/* Experience */}
          <div className="rounded-xl border border-border bg-card/50 p-8">
            <h3 className="text-lg font-semibold mb-4">Experience</h3>
            <div className="space-y-4">
              <div className="pb-4 border-b border-border">
                <h4 className="font-semibold">Senior React Developer</h4>
                <p className="text-sm text-muted-foreground">TechCorp • 2022 - Present</p>
                <p className="text-sm mt-2">Building modern web applications with React and TypeScript</p>
              </div>
              <div className="pb-4 border-b border-border">
                <h4 className="font-semibold">Frontend Developer</h4>
                <p className="text-sm text-muted-foreground">StartupXYZ • 2020 - 2022</p>
                <p className="text-sm mt-2">Developed responsive UIs and optimized performance</p>
              </div>
            </div>
            <Button variant="outline" className="w-full mt-4">Add Experience</Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function Profile() {
  return (
    <AppLayoutContent>
      <ProfileContent />
    </AppLayoutContent>
  )
}
