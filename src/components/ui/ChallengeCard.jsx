import React from 'react'
import { Trophy, Clock, CheckCircle, Target } from 'lucide-react'
import { clsx } from 'clsx'

export default function ChallengeCard({ 
  challenge, 
  userChallenge,
  variant = 'active',
  onClick 
}) {
  const isCompleted = variant === 'completed' || userChallenge?.status === 'completed'
  const progress = userChallenge?.progress || 0

  const getRewardIcon = (rewardType) => {
    switch (rewardType) {
      case 'badge':
        return Trophy
      case 'points':
        return Target
      case 'feature_unlock':
        return CheckCircle
      default:
        return Trophy
    }
  }

  const RewardIcon = getRewardIcon(challenge.rewardType)

  return (
    <div 
      className={clsx(
        'bg-surface rounded-lg border p-6 transition-all duration-200 cursor-pointer',
        isCompleted 
          ? 'border-green-200 bg-green-50/50' 
          : 'border-gray-200 hover:border-primary hover:shadow-card',
        onClick && 'hover:scale-[1.02]'
      )}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={clsx(
            'p-2 rounded-lg',
            isCompleted ? 'bg-green-100' : 'bg-primary/10'
          )}>
            <RewardIcon className={clsx(
              'w-5 h-5',
              isCompleted ? 'text-green-600' : 'text-primary'
            )} />
          </div>
          <div>
            <h3 className="font-semibold text-textPrimary">{challenge.name}</h3>
            <p className="text-sm text-textSecondary mt-1">
              {challenge.description}
            </p>
          </div>
        </div>
        
        {isCompleted && (
          <CheckCircle className="w-5 h-5 text-green-500" />
        )}
      </div>

      {/* Progress Bar */}
      {!isCompleted && userChallenge && (
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-textSecondary">Progress</span>
            <span className="text-sm font-medium text-textPrimary">
              {progress}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary h-2 rounded-full transition-all duration-300"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
        </div>
      )}

      {/* Reward */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <span className="text-sm text-textSecondary">Reward:</span>
          <span className="text-sm font-medium text-textPrimary">
            {challenge.rewardValue}
          </span>
        </div>
        
        {isCompleted && userChallenge?.completedAt && (
          <div className="flex items-center space-x-1 text-xs text-green-600">
            <Clock className="w-3 h-3" />
            <span>
              Completed {new Date(userChallenge.completedAt).toLocaleDateString()}
            </span>
          </div>
        )}
      </div>
    </div>
  )
}