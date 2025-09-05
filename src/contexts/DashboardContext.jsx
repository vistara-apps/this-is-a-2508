import React, { createContext, useContext, useState, useEffect } from 'react'
import { generateMockData } from '../utils/mockData'

const DashboardContext = createContext()

export function DashboardProvider({ children }) {
  const [dashboardData, setDashboardData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call with mock data
    const loadData = async () => {
      setLoading(true)
      await new Promise(resolve => setTimeout(resolve, 1000))
      const data = generateMockData()
      setDashboardData(data)
      setLoading(false)
    }

    loadData()
  }, [])

  const calculateVibeScore = async (sessionData) => {
    // Mock vibe score calculation (would use OpenAI API in production)
    const baseScore = Math.random() * 40 + 50 // 50-90
    const engagementMultiplier = sessionData.duration > 300 ? 1.1 : 0.9
    const activityMultiplier = sessionData.events > 10 ? 1.15 : 0.85
    
    return Math.min(100, Math.round(baseScore * engagementMultiplier * activityMultiplier))
  }

  const createChallenge = (challengeData) => {
    const newChallenge = {
      challengeId: Date.now().toString(),
      ...challengeData,
      isActive: true,
      createdAt: new Date().toISOString()
    }

    setDashboardData(prev => ({
      ...prev,
      challenges: [...prev.challenges, newChallenge]
    }))

    return newChallenge
  }

  const updateChallengeProgress = (userId, challengeId, progress) => {
    setDashboardData(prev => ({
      ...prev,
      userChallenges: prev.userChallenges.map(uc => 
        uc.userId === userId && uc.challengeId === challengeId
          ? { ...uc, progress, status: progress >= 100 ? 'completed' : 'active' }
          : uc
      )
    }))
  }

  const value = {
    dashboardData,
    loading,
    calculateVibeScore,
    createChallenge,
    updateChallengeProgress,
    setDashboardData
  }

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  )
}

export function useDashboard() {
  const context = useContext(DashboardContext)
  if (!context) {
    throw new Error('useDashboard must be used within a DashboardProvider')
  }
  return context
}