import React from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { format } from 'date-fns'

export function CostGraph({ data, title }) {
  const formattedData = data.map(point => ({
    ...point,
    date: format(point.date, 'MMM dd'),
    amount: point.amount
  }))

  // Detect anomalies (simple threshold-based)
  const avgCost = data.reduce((sum, item) => sum + item.amount, 0) / data.length
  const threshold = avgCost * 1.2 // 20% above average is considered anomaly

  return (
    <div className="h-64">
      <h4 className="text-sm font-medium text-text-secondary mb-3">{title}</h4>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={formattedData}>
          <defs>
            <linearGradient id="costGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0891b2" stopOpacity={0.8}/>
              <stop offset="95%" stopColor="#0891b2" stopOpacity={0.1}/>
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis 
            dataKey="date" 
            stroke="#6b7280"
            fontSize={12}
          />
          <YAxis 
            stroke="#6b7280"
            fontSize={12}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          />
          <Tooltip 
            formatter={(value) => [`$${value.toLocaleString()}`, 'Cost']}
            labelFormatter={(label) => `Date: ${label}`}
          />
          <Area 
            type="monotone" 
            dataKey="amount" 
            stroke="#0891b2"
            fillOpacity={1}
            fill="url(#costGradient)"
            strokeWidth={2}
          />
        </AreaChart>
      </ResponsiveContainer>
      
      <div className="mt-2 text-xs text-text-secondary">
        <p>Anomaly threshold: ${threshold.toLocaleString()} (20% above average)</p>
      </div>
    </div>
  )
}