import React from 'react'
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart
} from 'recharts'

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-surface p-3 rounded-lg border border-gray-200 shadow-card">
        <p className="text-sm font-medium text-textPrimary">{label}</p>
        {payload.map((pld, index) => (
          <p key={index} className="text-sm" style={{ color: pld.color }}>
            {pld.name}: {pld.value}
          </p>
        ))}
      </div>
    )
  }
  return null
}

export default function Chart({ 
  data, 
  variant = 'line', 
  height = 300,
  dataKey,
  xAxisKey = 'date',
  color = '#6366f1'
}) {
  const commonProps = {
    width: '100%',
    height,
    data,
    margin: { top: 5, right: 30, left: 20, bottom: 5 }
  }

  const axisProps = {
    fontSize: 12,
    tickLine: false,
    axisLine: false
  }

  switch (variant) {
    case 'bar':
      return (
        <ResponsiveContainer {...commonProps}>
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey={xAxisKey} 
              {...axisProps}
              tick={{ fill: '#64748b' }}
            />
            <YAxis 
              {...axisProps}
              tick={{ fill: '#64748b' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      )

    case 'area':
      return (
        <ResponsiveContainer {...commonProps}>
          <AreaChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey={xAxisKey} 
              {...axisProps}
              tick={{ fill: '#64748b' }}
            />
            <YAxis 
              {...axisProps}
              tick={{ fill: '#64748b' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              fill={color}
              fillOpacity={0.1}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      )

    default: // line
      return (
        <ResponsiveContainer {...commonProps}>
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis 
              dataKey={xAxisKey} 
              {...axisProps}
              tick={{ fill: '#64748b' }}
            />
            <YAxis 
              {...axisProps}
              tick={{ fill: '#64748b' }}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line 
              type="monotone" 
              dataKey={dataKey} 
              stroke={color} 
              strokeWidth={2}
              dot={{ fill: color, strokeWidth: 2, r: 4 }}
              activeDot={{ r: 6, stroke: color, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      )
  }
}