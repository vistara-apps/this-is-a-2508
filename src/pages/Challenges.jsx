import React, { useState } from 'react'
import { 
  Plus, 
  Trophy, 
  Target, 
  Users,
  Calendar,
  CheckCircle,
  Clock
} from 'lucide-react'
import { useDashboard } from '../contexts/DashboardContext'
import ChallengeCard from '../components/ui/ChallengeCard'
import StatCard from '../components/ui/StatCard'

export default function Challenges() {
  const { dashboardData, loading, createChallenge } = useDashboard()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newChallenge, setNewChallenge] = useState({
    name: '',
    description: '',
    rewardType: 'badge',
    rewardValue: '',
    criteria: {}
  })

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-32 bg-gray-200 rounded-lg"></div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-48 bg-gray-200 rounded-lg"></div>
          ))}
        </div>
      </div>
    )
  }

  const { challenges, userChallenges } = dashboardData

  // Challenge statistics
  const totalChallenges = challenges.length
  const activeChallenges = challenges.filter(c => c.isActive).length
  const completedChallenges = userChallenges.filter(uc => uc.status === 'completed').length
  const avgCompletionRate = userChallenges.length > 0 
    ? Math.round((completedChallenges / userChallenges.length) * 100)
    : 0

  // Group challenges by status
  const activeChallengesList = challenges.filter(c => c.isActive)
  const completedChallengesList = challenges.filter(c => 
    userChallenges.some(uc => uc.challengeId === c.challengeId && uc.status === 'completed')
  )

  const handleCreateChallenge = (e) => {
    e.preventDefault()
    createChallenge(newChallenge)
    setNewChallenge({
      name: '',
      description: '',
      rewardType: 'badge',
      rewardValue: '',
      criteria: {}
    })
    setShowCreateForm(false)
  }

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-5xl font-bold text-textPrimary">Challenges</h1>
          <p className="text-base leading-7 text-textSecondary mt-2">
            Create and manage gamified experiences to boost user engagement
          </p>
        </div>
        
        <button
          onClick={() => setShowCreateForm(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors mt-4 sm:mt-0"
        >
          <Plus className="w-4 h-4" />
          <span>Create Challenge</span>
        </button>
      </div>

      {/* Challenge Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Challenges"
          value={totalChallenges}
          icon={Trophy}
        />
        <StatCard
          title="Active Challenges"
          value={activeChallenges}
          icon={Target}
        />
        <StatCard
          title="Completed"
          value={completedChallenges}
          change="+23%"
          trend="up"
          icon={CheckCircle}
        />
        <StatCard
          title="Completion Rate"
          value={`${avgCompletionRate}%`}
          change="+5%"
          trend="up"
          icon={Users}
        />
      </div>

      {/* Create Challenge Form */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-surface rounded-lg p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl font-semibold text-textPrimary mb-4">Create New Challenge</h2>
            
            <form onSubmit={handleCreateChallenge} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Challenge Name
                </label>
                <input
                  type="text"
                  value={newChallenge.name}
                  onChange={(e) => setNewChallenge(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Description
                </label>
                <textarea
                  value={newChallenge.description}
                  onChange={(e) => setNewChallenge(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  rows="3"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Reward Type
                </label>
                <select
                  value={newChallenge.rewardType}
                  onChange={(e) => setNewChallenge(prev => ({ ...prev, rewardType: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="badge">Badge</option>
                  <option value="points">Points</option>
                  <option value="feature_unlock">Feature Unlock</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-1">
                  Reward Value
                </label>
                <input
                  type="text"
                  value={newChallenge.rewardValue}
                  onChange={(e) => setNewChallenge(prev => ({ ...prev, rewardValue: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="e.g., Master Badge, 500 points"
                  required
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 bg-primary text-white py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors"
                >
                  Create Challenge
                </button>
                <button
                  type="button"
                  onClick={() => setShowCreateForm(false)}
                  className="flex-1 bg-gray-100 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Active Challenges */}
      <div>
        <div className="flex items-center space-x-2 mb-6">
          <Target className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-semibold text-textPrimary">Active Challenges</h2>
          <span className="bg-primary/10 text-primary text-sm px-2 py-1 rounded-full">
            {activeChallenges}
          </span>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeChallengesList.map(challenge => {
            const userChallenge = userChallenges.find(uc => uc.challengeId === challenge.challengeId)
            return (
              <ChallengeCard
                key={challenge.challengeId}
                challenge={challenge}
                userChallenge={userChallenge}
                variant="active"
              />
            )
          })}
        </div>
      </div>

      {/* Completed Challenges */}
      {completedChallengesList.length > 0 && (
        <div>
          <div className="flex items-center space-x-2 mb-6">
            <CheckCircle className="w-5 h-5 text-green-500" />
            <h2 className="text-2xl font-semibold text-textPrimary">Completed Challenges</h2>
            <span className="bg-green-100 text-green-700 text-sm px-2 py-1 rounded-full">
              {completedChallenges}
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {completedChallengesList.map(challenge => {
              const userChallenge = userChallenges.find(uc => 
                uc.challengeId === challenge.challengeId && uc.status === 'completed'
              )
              return (
                <ChallengeCard
                  key={challenge.challengeId}
                  challenge={challenge}
                  userChallenge={userChallenge}
                  variant="completed"
                />
              )
            })}
          </div>
        </div>
      )}

      {/* Challenge Templates */}
      <div className="bg-surface rounded-lg border border-gray-200 shadow-card p-6">
        <h2 className="text-2xl font-semibold text-textPrimary mb-4">Challenge Templates</h2>
        <p className="text-sm text-textSecondary mb-6">
          Quick start templates for common engagement scenarios
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              name: 'Daily Engagement',
              description: 'Encourage daily platform usage',
              icon: Calendar
            },
            {
              name: 'Quality Sessions',
              description: 'Reward high-quality interactions',
              icon: Trophy
            },
            {
              name: 'Feature Explorer',
              description: 'Guide users through new features',
              icon: Target
            }
          ].map((template, index) => (
            <div
              key={index}
              className="p-4 border border-gray-200 rounded-lg hover:border-primary hover:bg-primary/5 transition-all cursor-pointer"
              onClick={() => {
                setNewChallenge({
                  name: template.name,
                  description: template.description,
                  rewardType: 'badge',
                  rewardValue: `${template.name} Badge`,
                  criteria: {}
                })
                setShowCreateForm(true)
              }}
            >
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-primary/10 rounded-lg">
                  <template.icon className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h3 className="font-medium text-textPrimary">{template.name}</h3>
                  <p className="text-sm text-textSecondary">{template.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}