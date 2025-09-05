import { subDays, format, addDays } from 'date-fns'

export function generateMockData() {
  const users = generateUsers(150)
  const sessions = generateSessions(users, 30)
  const challenges = generateChallenges()
  const userChallenges = generateUserChallenges(users, challenges)
  const achievements = generateAchievements(users)

  return {
    users,
    sessions,
    challenges,
    userChallenges,
    achievements,
    analytics: calculateAnalytics(sessions, users)
  }
}

function generateUsers(count) {
  return Array.from({ length: count }, (_, i) => ({
    userId: `user_${i + 1}`,
    anonymousId: `anon_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: subDays(new Date(), Math.floor(Math.random() * 90)).toISOString(),
    updatedAt: new Date().toISOString(),
    name: `User ${i + 1}`,
    email: `user${i + 1}@example.com`,
    avatar: `https://ui-avatars.com/api/?name=User+${i + 1}&background=6366f1&color=fff`
  }))
}

function generateSessions(users, days) {
  const sessions = []
  const now = new Date()

  for (let day = 0; day < days; day++) {
    const date = subDays(now, day)
    const sessionsPerDay = Math.floor(Math.random() * 20) + 10

    for (let session = 0; session < sessionsPerDay; session++) {
      const user = users[Math.floor(Math.random() * users.length)]
      const duration = Math.floor(Math.random() * 1800) + 120 // 2-32 minutes
      const events = Math.floor(Math.random() * 50) + 5
      const startTime = new Date(date.getTime() + Math.random() * 24 * 60 * 60 * 1000)
      const endTime = new Date(startTime.getTime() + duration * 1000)

      // Calculate vibe score based on engagement metrics
      const baseScore = Math.random() * 40 + 50
      const durationScore = Math.min(duration / 300, 2) * 10 // Up to 20 points for 5+ min sessions
      const eventScore = Math.min(events / 20, 2) * 15 // Up to 30 points for 20+ events
      const vibeScore = Math.min(100, Math.round(baseScore + durationScore + eventScore))

      sessions.push({
        sessionId: `session_${day}_${session}`,
        userId: user.userId,
        startTime: startTime.toISOString(),
        endTime: endTime.toISOString(),
        duration,
        vibeScore,
        events,
        metadata: {
          device: Math.random() > 0.5 ? 'desktop' : 'mobile',
          browser: ['Chrome', 'Firefox', 'Safari', 'Edge'][Math.floor(Math.random() * 4)],
          country: ['US', 'UK', 'CA', 'AU', 'DE'][Math.floor(Math.random() * 5)]
        }
      })
    }
  }

  return sessions
}

function generateChallenges() {
  return [
    {
      challengeId: 'challenge_1',
      name: 'Engagement Master',
      description: 'Achieve a vibe score of 80+ for 3 consecutive sessions',
      criteria: { vibeScore: 80, consecutive: 3 },
      rewardType: 'badge',
      rewardValue: 'Engagement Master Badge',
      isActive: true
    },
    {
      challengeId: 'challenge_2',
      name: 'Activity Champion',
      description: 'Complete 50+ events in a single session',
      criteria: { eventsPerSession: 50 },
      rewardType: 'points',
      rewardValue: 500,
      isActive: true
    },
    {
      challengeId: 'challenge_3',
      name: 'Time Warrior',
      description: 'Spend 30+ minutes in a single session',
      criteria: { sessionDuration: 1800 },
      rewardType: 'feature_unlock',
      rewardValue: 'Advanced Analytics Access',
      isActive: true
    },
    {
      challengeId: 'challenge_4',
      name: 'Consistency King',
      description: 'Maintain daily activity for 7 days straight',
      criteria: { dailyStreak: 7 },
      rewardType: 'badge',
      rewardValue: 'Consistency Crown',
      isActive: true
    }
  ]
}

function generateUserChallenges(users, challenges) {
  const userChallenges = []
  
  users.forEach(user => {
    challenges.forEach(challenge => {
      if (Math.random() > 0.3) { // 70% of users participate in challenges
        const progress = Math.floor(Math.random() * 120) // Some completed, some in progress
        const status = progress >= 100 ? 'completed' : 'active'
        
        userChallenges.push({
          userChallengeId: `uc_${user.userId}_${challenge.challengeId}`,
          userId: user.userId,
          challengeId: challenge.challengeId,
          progress: Math.min(100, progress),
          status,
          completedAt: status === 'completed' 
            ? subDays(new Date(), Math.floor(Math.random() * 30)).toISOString() 
            : null
        })
      }
    })
  })

  return userChallenges
}

function generateAchievements(users) {
  const achievements = []
  const achievementTypes = [
    'First Session Complete',
    'Week Warrior',
    'Engagement Expert',
    'Activity Master',
    'Consistency Champion'
  ]

  users.forEach(user => {
    const numAchievements = Math.floor(Math.random() * 3) + 1
    for (let i = 0; i < numAchievements; i++) {
      const achievementType = achievementTypes[Math.floor(Math.random() * achievementTypes.length)]
      achievements.push({
        achievementId: `achievement_${user.userId}_${i}`,
        userId: user.userId,
        name: achievementType,
        description: `Earned ${achievementType} achievement`,
        awardedAt: subDays(new Date(), Math.floor(Math.random() * 60)).toISOString()
      })
    }
  })

  return achievements
}

function calculateAnalytics(sessions, users) {
  const totalSessions = sessions.length
  const averageVibeScore = sessions.reduce((sum, s) => sum + s.vibeScore, 0) / totalSessions
  const averageSessionDuration = sessions.reduce((sum, s) => sum + s.duration, 0) / totalSessions
  
  // Group sessions by day for trend analysis
  const dailyData = sessions.reduce((acc, session) => {
    const date = format(new Date(session.startTime), 'yyyy-MM-dd')
    if (!acc[date]) {
      acc[date] = { date, sessions: 0, totalVibeScore: 0, totalDuration: 0 }
    }
    acc[date].sessions++
    acc[date].totalVibeScore += session.vibeScore
    acc[date].totalDuration += session.duration
    return acc
  }, {})

  const trendData = Object.values(dailyData)
    .map(day => ({
      date: day.date,
      averageVibeScore: Math.round(day.totalVibeScore / day.sessions),
      sessions: day.sessions,
      averageDuration: Math.round(day.totalDuration / day.sessions)
    }))
    .sort((a, b) => new Date(a.date) - new Date(b.date))

  return {
    totalUsers: users.length,
    totalSessions,
    averageVibeScore: Math.round(averageVibeScore),
    averageSessionDuration: Math.round(averageSessionDuration),
    trendData
  }
}