import React, { useState } from 'react'
import { DollarSign, TrendingUp, TrendingDown, AlertCircle } from 'lucide-react'
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card'
import { CostGraph } from '../widgets/CostGraph'
import { DashboardWidget } from '../widgets/DashboardWidget'
import { useApp } from '../../context/AppContext'

export function CostMonitoring() {
  const { state } = useApp()
  const [timeRange, setTimeRange] = useState('30d')
  
  // Calculate cost metrics
  const totalCost = state.costData.reduce((sum, item) => sum + item.amount, 0)
  const avgDailyCost = totalCost / state.costData.length
  const lastWeekCost = state.costData.slice(-7).reduce((sum, item) => sum + item.amount, 0)
  const previousWeekCost = state.costData.slice(-14, -7).reduce((sum, item) => sum + item.amount, 0)
  const weeklyChange = ((lastWeekCost - previousWeekCost) / previousWeekCost * 100).toFixed(1)
  
  // Detect anomalies
  const threshold = avgDailyCost * 1.2
  const anomalies = state.costData.filter(item => item.amount > threshold)
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Cost Monitoring</h1>
        <p className="text-text-secondary mt-2">
          AI-powered cloud cost anomaly detection and optimization insights
        </p>
      </div>
      
      {/* Cost Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardWidget
          title="Total Monthly Cost"
          value={`$${(totalCost / 1000).toFixed(0)}k`}
          change="Current billing period"
          icon={DollarSign}
          status="neutral"
        />
        
        <DashboardWidget
          title="Daily Average"
          value={`$${avgDailyCost.toLocaleString()}`}
          change="Per day this month"
          icon={TrendingUp}
          status="neutral"
        />
        
        <DashboardWidget
          title="Weekly Change"
          value={`${weeklyChange > 0 ? '+' : ''}${weeklyChange}%`}
          change="vs previous week"
          icon={weeklyChange > 0 ? TrendingUp : TrendingDown}
          status={Math.abs(weeklyChange) > 10 ? "negative" : "positive"}
        />
        
        <DashboardWidget
          title="Cost Anomalies"
          value={anomalies.length}
          change="Detected this month"
          icon={AlertCircle}
          status={anomalies.length > 0 ? "negative" : "positive"}
        />
      </div>
      
      {/* Cost Trend Chart */}
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>Cost Trend Analysis</span>
            </CardTitle>
            <div className="flex space-x-2">
              {['7d', '30d', '90d'].map(range => (
                <button
                  key={range}
                  onClick={() => setTimeRange(range)}
                  className={`px-3 py-1 text-sm rounded ${
                    timeRange === range
                      ? 'bg-primary text-white'
                      : 'bg-surface text-text-secondary hover:bg-border'
                  }`}
                >
                  {range}
                </button>
              ))}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <CostGraph data={state.costData} title="Daily Cloud Spend" />
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Cost Anomalies */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertCircle className="h-5 w-5" />
              <span>Cost Anomalies Detected</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {anomalies.length > 0 ? (
                anomalies.map((anomaly, index) => (
                  <div key={index} className="p-4 bg-danger/10 rounded-lg border-l-4 border-danger">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-medium text-text-primary">
                          Unusual Spend Detected
                        </h4>
                        <p className="text-sm text-text-secondary mt-1">
                          Cost spike on {anomaly.date.toLocaleDateString()}: ${anomaly.amount.toLocaleString()}
                        </p>
                        <p className="text-xs text-danger mt-2">
                          {(((anomaly.amount - avgDailyCost) / avgDailyCost) * 100).toFixed(0)}% above average
                        </p>
                      </div>
                      <AlertCircle className="h-5 w-5 text-danger" />
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-text-secondary">No cost anomalies detected 🎉</p>
                  <p className="text-sm text-text-secondary mt-1">Your spending is within normal patterns</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
        
        {/* AI Insights */}
        <Card>
          <CardHeader>
            <CardTitle>🤖 AI Cost Optimization</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-success/10 rounded-lg">
                <h4 className="font-medium text-text-primary mb-2">Right-sizing Opportunity</h4>
                <p className="text-sm text-text-secondary">
                  3 EC2 instances are under-utilized. Potential savings: $2,400/month by downsizing.
                </p>
              </div>
              
              <div className="p-4 bg-warning/10 rounded-lg">
                <h4 className="font-medium text-text-primary mb-2">Reserved Instance Recommendation</h4>
                <p className="text-sm text-text-secondary">
                  Convert 5 on-demand instances to reserved. Estimated savings: $1,800/month.
                </p>
              </div>
              
              <div className="p-4 bg-accent/10 rounded-lg">
                <h4 className="font-medium text-text-primary mb-2">Storage Optimization</h4>
                <p className="text-sm text-text-secondary">
                  Unused EBS volumes detected. Clean up could save $300/month in storage costs.
                </p>
              </div>
              
              <div className="p-4 bg-primary/10 rounded-lg">
                <h4 className="font-medium text-text-primary mb-2">Automated Scaling</h4>
                <p className="text-sm text-text-secondary">
                  Auto-scaling rules optimized. Projected 15% cost reduction during off-peak hours.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}