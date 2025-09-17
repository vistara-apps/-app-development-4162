import React from 'react'
import { Card, CardContent } from '../ui/Card'

export function DashboardWidget({ title, value, change, icon: Icon, status = 'neutral' }) {
  const statusColors = {
    positive: 'text-success',
    negative: 'text-danger',
    neutral: 'text-text-secondary'
  }

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text-secondary">{title}</p>
            <p className="text-2xl font-bold text-text-primary">{value}</p>
            {change && (
              <p className={`text-sm ${statusColors[status]}`}>
                {change}
              </p>
            )}
          </div>
          {Icon && (
            <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <Icon className="h-6 w-6 text-primary" />
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}