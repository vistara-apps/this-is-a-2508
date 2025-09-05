import React from 'react'
import { Bell, Search, User } from 'lucide-react'
import UserAvatar from '../ui/UserAvatar'

export default function Header() {
  return (
    <header className="bg-surface border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex-1 max-w-md">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-4 h-4" />
            <input
              type="text"
              placeholder="Search analytics, users, challenges..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg bg-gray-50 text-sm placeholder-textSecondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          {/* Notifications */}
          <button className="relative p-2 text-textSecondary hover:text-textPrimary transition-colors">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
          </button>

          {/* User Menu */}
          <div className="flex items-center space-x-3">
            <UserAvatar 
              name="Admin User"
              size="sm"
            />
            <div className="hidden sm:block">
              <p className="text-sm font-medium text-textPrimary">Admin User</p>
              <p className="text-xs text-textSecondary">admin@vibescore.com</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}