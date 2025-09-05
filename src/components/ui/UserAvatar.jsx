import React from 'react'
import { clsx } from 'clsx'

export default function UserAvatar({ 
  name, 
  image, 
  size = 'md',
  variant = 'initials',
  className 
}) {
  const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl'
  }

  const getInitials = (name) => {
    if (!name) return '?'
    return name
      .split(' ')
      .map(word => word[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  if (variant === 'image' && image) {
    return (
      <img
        src={image}
        alt={name}
        className={clsx(
          'rounded-full object-cover border-2 border-gray-200',
          sizeClasses[size],
          className
        )}
      />
    )
  }

  return (
    <div
      className={clsx(
        'rounded-full bg-primary text-white font-medium flex items-center justify-center',
        sizeClasses[size],
        className
      )}
    >
      {getInitials(name)}
    </div>
  )
}