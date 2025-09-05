import React from 'react'
import { 
  Users, 
  Activity, 
  TrendingUp, 
  Clock,
  Zap,
  Award
} from 'lucide-react'
import { useDashboard } from '../contexts/DashboardContext'
import StatCard from '../components/ui/StatCard'
import Chart from '../components/ui/Chart'
import ChallengeCard from '../components/ui/ChallengeCard'
import UserAvatar from '../components/ui/UserAvatar'
import { format } from 'date-fns'

export default function Dashboard() {
  const { dashboardData, loading } = useDashboard()

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-96 bg-gray-200 rounded-lg"></div>
          <div className="h-96 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    )
  }

  const { analytics, challenges, userChallenges, users, sessions } = dashboardData

  // Recent activity - last 7 days of trend data
  const recentTrendData = analytics.trendData
    .slice(-7)
    .map(item => ({
      ...item,
      date: format(new Date(item.date), 'MMM dd')
    }))

  // Active challenges with user progress
  const activeChallenges = challenges
    .filter(c => c.isActive)
    .slice(0, 3)
    .map(challenge => {
      const userChallenge = userChallenges.find(uc => uc.challengeId === challenge.challengeId)
      return { challenge, userChallenge }
    })

  // Top performers
  const topUsers = users
    .map(user => {
      const userSessions = sessions.filter(s => s.userId === user.userId)
      const avgVibeScore = userSessions.length > 0 
        ? userSessions.reduce((sum, s) => sum + s.vibeScore, 0) / userSessions.length
        : 0
      return { ...user, avgVibeScore, sessionCount: userSessions.length }
    })
    .sort((a, b) => b.avgVibeScore - a.avgVibeScore)
    .slice(0, 5)

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-5xl font-bold text-textPrimary">Dashboard</h1>
        <p className="text-base leading-7 text-textSecondary mt-2">
          Monitor engagement trends and user performance at a glance
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Users"
          value={analytics.totalUsers.toLocaleString()}
          change="+12%"
          trend="up"
          icon={Users}
          variant="trended"
        />
        <StatCard
          title="Avg Vibe Score"
          value={analytics.averageVibeScore}
          change="+5.3"
          trend="up"
          icon={Zap}
          variant="trended"
        />
        <StatCard
          title="Total Sessions"
          value={analytics.totalSessions.toLocaleString()}
          change="+18%"
          trend="up"
          icon={Activity}
          variant="trended"
        />
        <StatCard
          title="Avg Session Time"
          value={`${Math.round(analytics.averageSessionDuration / 60)}m`}
          change="+2.1m"
          trend="up"
          icon={Clock}
          variant="trended"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Vibe Score Trend */}
        <div className="bg-surface rounded-lg border border-gray-200 shadow-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-textPrimary">Vibe Score Trend</h2>
              <p className="text-sm text-textSecondary">Average engagement over the last 7 days</p>
            </div>
            <div className="p-2 bg-primary/10 rounded-lg">
              <TrendingUp className="w-5 h-5 text-primary" />
            </div>
          </div>
          <Chart
            data={recentTrendData}
            variant="area"
            dataKey="averageVibeScore"
            xAxisKey="date"
            color="hsl(263, 70%, 55%)"
            height={250}
          />
        </div>

        {/* Session Volume */}
        <div className="bg-surface rounded-lg border border-gray-200 shadow-card p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-semibold text-textPrimary">Session Volume</h2>
              <p className="text-sm text-textSecondary">Daily session count</p>
            </div>
            <div className="p-2 bg-accent/10 rounded-lg">
              <Activity className="w-5 h-5 text-accent" />
            </div>
          </div>
          <Chart
            data={recentTrendData}
            variant="bar"
            dataKey="sessions"
            xAxisKey="date"
            color="hsl(13, 80%, 50%)"
            height={250}
          />
        </div>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Challenges */}
        <div className="lg:col-span-2">
          <div className="bg-surface rounded-lg border border-gray-200 shadow-card p-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-semibold text-textPrimary">Active Challenges</h2>
                <p className="text-sm text-textSecondary">Current gamification opportunities</p>
              </div>
              <Award className="w-5 h-5 text-primary" />
            </div>
            <div className="space-y-4">
              {activeChallenges.map(({ challenge, userChallenge }) => (
                <ChallengeCard
                  key={challenge.challengeId}
                  challenge={challenge}
                  userChallenge={userChallenge}
                  variant={userChallenge?.status === 'completed' ? 'completed' : 'active'}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Top Performers */}
        <div className="bg-surface rounded-lg border border-gray-200 shadow-card p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-textPrimary">Top Performers</h2>
            <p className="text-sm text-textSecondary">Highest vibe scores this week</p>
          </div>
          <div className="space-y-4">
            {topUsers.map((user, index) => (
              <div key={user.userId} className="flex items-center space-x-3">
                <div className="flex-shrink-0">
                  <div className="relative">
                    <UserAvatar name={user.name} size="sm" />
                    <div className={`absolute -top-1 -right-1 w-4 h-4 rounded-full text-xs font-bold flex items-center justify-center ${
                      index === 0 ? 'bg-yellow-400 text-yellow-900' :
                      index === 1 ? 'bg-gray-300 text-gray-700' :
                      index === 2 ? 'bg-orange-400 text-orange-900' :
                      'bg-blue-100 text-blue-700'
                    }`}>
                      {index + 1}
                    </div>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-textPrimary truncate">
                    {user.name}
                  </p>
                  <p className="text-xs text-textSecondary">
                    {user.sessionCount} sessions
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-primary">
                    {Math.round(user.avgVibeScore)}
                  </p>
                  <p className="text-xs text-textSecondary">avg score</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}