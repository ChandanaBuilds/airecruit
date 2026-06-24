'use client'

import { useAuth } from '@/lib/auth-context'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Briefcase, Users, FileText, Calendar } from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuth()

  if (user?.role === 'candidate') {
    return (
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-lg p-8 text-white">
          <h1 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h1>
          <p className="text-blue-100">
            {user.profileCompleted
              ? "You're all set! Start exploring job opportunities."
              : 'Complete your profile to get better job matches.'}
          </p>
          {!user.profileCompleted && (
            <Link href="/profile">
              <Button className="mt-4 bg-white text-blue-600 hover:bg-gray-100">
                Complete Profile
              </Button>
            </Link>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Applications</p>
                <p className="text-3xl font-bold text-gray-900">0</p>
              </div>
              <FileText size={32} className="text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Interviews</p>
                <p className="text-3xl font-bold text-gray-900">0</p>
              </div>
              <Calendar size={32} className="text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Saved Jobs</p>
                <p className="text-3xl font-bold text-gray-900">0</p>
              </div>
              <Briefcase size={32} className="text-purple-500" />
            </div>
          </div>

          <div className="bg-white rounded-lg p-6 shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Profile Views</p>
                <p className="text-3xl font-bold text-gray-900">0</p>
              </div>
              <Users size={32} className="text-orange-500" />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link href="/candidate/jobs">
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
              Browse Jobs
            </Button>
          </Link>
          <Link href="/candidate/applications">
            <Button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-3 rounded-lg">
              View Applications
            </Button>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-lg p-6 shadow">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h2>
          <p className="text-gray-600">No recent activity yet</p>
        </div>
      </div>
    )
  }

  // Recruiter Dashboard
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-lg p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Welcome back, {user?.name}!</h1>
        <p className="text-purple-100">Manage your jobs and find the perfect candidates.</p>
        <Link href="/recruiter/jobs/new">
          <Button className="mt-4 bg-white text-purple-600 hover:bg-gray-100">
            Post a New Job
          </Button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg p-6 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Jobs</p>
              <p className="text-3xl font-bold text-gray-900">0</p>
            </div>
            <Briefcase size={32} className="text-blue-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Applications</p>
              <p className="text-3xl font-bold text-gray-900">0</p>
            </div>
            <FileText size={32} className="text-green-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Interviews</p>
              <p className="text-3xl font-bold text-gray-900">0</p>
            </div>
            <Calendar size={32} className="text-orange-500" />
          </div>
        </div>

        <div className="bg-white rounded-lg p-6 shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Candidates Hired</p>
              <p className="text-3xl font-bold text-gray-900">0</p>
            </div>
            <Users size={32} className="text-purple-500" />
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/recruiter/jobs/new">
          <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-3 rounded-lg">
            Post Job
          </Button>
        </Link>
        <Link href="/recruiter/jobs">
          <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg">
            My Jobs
          </Button>
        </Link>
        <Link href="/recruiter/candidates">
          <Button className="w-full bg-gray-200 hover:bg-gray-300 text-gray-900 py-3 rounded-lg">
            Candidates
          </Button>
        </Link>
      </div>

      {/* Recent Jobs */}
      <div className="bg-white rounded-lg p-6 shadow">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Recent Jobs</h2>
        <p className="text-gray-600">No jobs posted yet</p>
      </div>
    </div>
  )
}
