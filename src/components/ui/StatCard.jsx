import React from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'
import { clsx } from 'clsx'

export default function StatCard({ 
  title, 
  value, 
  change, 
  trend = 'up',
  variant = 'default',
  icon: Icon,
  className
}) {
  const isPositive = trend === 'up'

  return (
    <div className={clsx(
      'bg-surface p-6 rounded-lg border border-gray-200 shadow-card',
      variant === 'trended' && 'hover:shadow-lg transition-shadow',
      className
    )}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-textSecondary uppercase tracking-wide">
            {title}
          </p>
          <p className="text-3xl font-bold text-textPrimary mt-2">
            {value}
          </p>
          
          {change && (
            <div className="flex items-center mt-2">
              {isPositive ? (
                <TrendingUp className="w-4 h-4 text-green-500 mr-1" />
              ) : (
                <TrendingDown className="w-4 h-4 text-red-500 mr-1" />
              )}
              <span className={clsx(
                'text-sm font-medium',
                isPositive ? 'text-green-500' : 'text-red-500'
              )}>
                {change}
              </span>
              <span className="text-textSecondary text-sm ml-1">vs last period</span>
            </div>
          )}
        </div>
        
        {Icon && (
          <div className="p-3 bg-primary/10 rounded-lg">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        )}
      </div>
    </div>
  )
}