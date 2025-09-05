import React, { useState } from 'react'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Activity,
  Filter,
  Calendar,
  Download
} from 'lucide-react'
import { useDashboard } from '../contexts/DashboardContext'
import StatCard from '../components/ui/StatCard'
import Chart from '../components/ui/Chart'
import { format, subDays } from 'date-fns'

export default function Analytics() {
  const { dashboardData, loading } = useDashboard()
  const [timeRange, setTimeRange] = useState('30d')
  const [selectedMetric, setSelectedMetric] = useState('vibeScore')

  if (loading) {
    return (
      <div className="animate-pulse space-y-6">
        <div className="h-32 bg-gray-200 rounded-lg"></div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="h-96 bg-gray-200 rounded-lg"></div>
          <div className="h-96 bg-gray-200 rounded-lg"></div>
          <div className="h-96 bg-gray-200 rounded-lg"></div>
        </div>
      </div>
    )
  }

  const { analytics, sessions } = dashboardData

  // Process data based on time range
  const getDateRange = (range) => {
    const days = range === '7d' ? 7 : range === '30d' ? 30 : 90
    return subDays(new Date(), days)
  }

  const filteredData = analytics.trendData
    .filter(item => new Date(item.date) >= getDateRange(timeRange))
    .map(item => ({
      ...item,
      date: format(new Date(item.date), 'MMM dd')
    }))

  // Device breakdown
  const deviceData = sessions.reduce((acc, session) => {
    const device = session.metadata.device
    acc[device] = (acc[device] || 0) + 1
    return acc
  }, {})

  const deviceChartData = Object.entries(deviceData).map(([device, count]) => ({
    device: device.charAt(0).toUpperCase() + device.slice(1),
    sessions: count
  }))

  // Vibe score distribution
  const vibeScoreRanges = sessions.reduce((acc, session) => {
    const score = session.vibeScore
    if (score >= 90) acc['90-100'] = (acc['90-100'] || 0) + 1
    else if (score >= 80) acc['80-89'] = (acc['80-89'] || 0) + 1
    else if (score >= 70) acc['70-79'] = (acc['70-79'] || 0) + 1
    else if (score >= 60) acc['60-69'] = (acc['60-69'] || 0) + 1
    else acc['<60'] = (acc['<60'] || 0) + 1
    return acc
  }, {})

  const vibeScoreData = Object.entries(vibeScoreRanges).map(([range, count]) => ({
    range,
    count
  }))

  const metricOptions = [
    { value: 'vibeScore', label: 'Vibe Score', key: 'averageVibeScore' },
    { value: 'sessions', label: 'Sessions', key: 'sessions' },
    { value: 'duration', label: 'Duration', key: 'averageDuration' }
  ]

  const currentMetric = metricOptions.find(m => m.value === selectedMetric)

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-5xl font-bold text-textPrimary">Analytics</h1>
          <p className="text-base leading-7 text-textSecondary mt-2">
            Deep dive into user engagement patterns and trends
          </p>
        </div>
        
        <div className="flex items-center space-x-4 mt-4 sm:mt-0">
          {/* Time Range Filter */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>

          {/* Export Button */}
          <button className="flex items-center space-x-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Peak Vibe Score"
          value="94"
          change="+8%"
          trend="up"
          icon={TrendingUp}
        />
        <StatCard
          title="Engagement Rate"
          value="87%"
          change="+12%"
          trend="up"
          icon={Activity}
        />
        <StatCard
          title="Active Users"
          value="1,247"
          change="+5%"
          trend="up"
          icon={Users}
        />
        <StatCard
          title="Avg Session Quality"
          value="8.4/10"
          change="+0.3"
          trend="up"
          icon={BarChart3}
        />
      </div>

      {/* Main Chart */}
      <div className="bg-surface rounded-lg border border-gray-200 shadow-card p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
          <div>
            <h2 className="text-2xl font-semibold text-textPrimary">
              {currentMetric.label} Trends
            </h2>
            <p className="text-sm text-textSecondary">
              Track {currentMetric.label.toLowerCase()} performance over time
            </p>
          </div>
          
          <select
            value={selectedMetric}
            onChange={(e) => setSelectedMetric(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary mt-4 sm:mt-0"
          >
            {metricOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
        
        <Chart
          data={filteredData}
          variant="line"
          dataKey={currentMetric.key}
          xAxisKey="date"
          color="hsl(263, 70%, 55%)"
          height={400}
        />
      </div>

      {/* Secondary Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Device Breakdown */}
        <div className="bg-surface rounded-lg border border-gray-200 shadow-card p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-textPrimary">Device Usage</h2>
            <p className="text-sm text-textSecondary">Session distribution by device type</p>
          </div>
          <Chart
            data={deviceChartData}
            variant="bar"
            dataKey="sessions"
            xAxisKey="device"
            color="hsl(13, 80%, 50%)"
            height={300}
          />
        </div>

        {/* Vibe Score Distribution */}
        <div className="bg-surface rounded-lg border border-gray-200 shadow-card p-6">
          <div className="mb-6">
            <h2 className="text-2xl font-semibold text-textPrimary">Score Distribution</h2>
            <p className="text-sm text-textSecondary">Vibe score ranges across all sessions</p>
          </div>
          <Chart
            data={vibeScoreData}
            variant="bar"
            dataKey="count"
            xAxisKey="range"
            color="hsl(263, 70%, 55%)"
            height={300}
          />
        </div>
      </div>

      {/* Detailed Insights */}
      <div className="bg-surface rounded-lg border border-gray-200 shadow-card p-6">
        <h2 className="text-2xl font-semibold text-textPrimary mb-4">Key Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
            <h3 className="font-semibold text-blue-900 mb-2">Peak Performance</h3>
            <p className="text-sm text-blue-700">
              Highest engagement typically occurs between 2-4 PM, with an average vibe score of 89.
            </p>
          </div>
          <div className="p-4 bg-green-50 rounded-lg border border-green-200">
            <h3 className="font-semibold text-green-900 mb-2">Growth Trend</h3>
            <p className="text-sm text-green-700">
              User engagement has increased by 18% over the past month, indicating strong product-market fit.
            </p>
          </div>
          <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
            <h3 className="font-semibold text-purple-900 mb-2">Device Preference</h3>
            <p className="text-sm text-purple-700">
              Desktop users show 23% higher engagement scores compared to mobile users on average.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}