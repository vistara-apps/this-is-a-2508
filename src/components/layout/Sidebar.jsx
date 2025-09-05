import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  BarChart3, 
  Home, 
  Trophy, 
  Settings,
  Zap
} from 'lucide-react'
import { clsx } from 'clsx'

const navigation = [
  { name: 'Dashboard', href: '/', icon: Home },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Challenges', href: '/challenges', icon: Trophy },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <div className="w-64 bg-surface shadow-card border-r border-gray-200">
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center px-6 py-4 border-b border-gray-200">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-primary rounded-lg">
              <Zap className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-textPrimary">VibeScore</h1>
              <p className="text-sm text-textSecondary">Engagement Analytics</p>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                clsx(
                  'group flex items-center px-3 py-2 text-sm font-medium rounded-lg transition-all duration-150',
                  isActive
                    ? 'bg-primary text-white shadow-lg'
                    : 'text-textSecondary hover:text-textPrimary hover:bg-gray-50'
                )
              }
            >
              <item.icon
                className="mr-3 h-5 w-5 flex-shrink-0"
                aria-hidden="true"
              />
              {item.name}
            </NavLink>
          ))}
        </nav>

        {/* Bottom section */}
        <div className="p-4 border-t border-gray-200">
          <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-lg text-white">
            <h3 className="text-sm font-semibold">Upgrade to Pro</h3>
            <p className="text-xs opacity-90 mt-1">
              Unlock advanced analytics and unlimited challenges
            </p>
            <button className="mt-3 w-full bg-white/20 hover:bg-white/30 text-white text-xs font-medium py-2 px-3 rounded-md transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}