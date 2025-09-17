import React from 'react'
import { 
  Server, 
  AlertTriangle, 
  DollarSign, 
  Clock,
  TrendingUp,
  Shield
} from 'lucide-react'
import { DashboardWidget } from '../widgets/DashboardWidget'
import { MetricChart } from '../widgets/MetricChart'
import { AlertNotification } from '../widgets/AlertNotification'
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card'
import { useApp } from '../../context/AppContext'

export function Dashboard() {
  const { state } = useApp()
  
  const activeAlerts = state.alerts.filter(alert => alert.status === 'active')
  const healthyServices = state.services.filter(service => service.status === 'healthy').length
  const totalServices = state.services.length
  const avgUptime = state.services.reduce((sum, service) => sum + service.uptime, 0) / totalServices
  
  const recentCost = state.costData[state.costData.length - 1]?.amount || 0
  const previousCost = state.costData[state.costData.length - 2]?.amount || 0
  const costChange = ((recentCost - previousCost) / previousCost * 100).toFixed(1)
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Dashboard</h1>
        <p className="text-text-secondary mt-2">
          Monitor your infrastructure health, alerts, and costs in real-time
        </p>
      </div>
      
      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <DashboardWidget
          title="System Health"
          value={`${healthyServices}/${totalServices}`}
          change={`${avgUptime.toFixed(1)}% uptime`}
          icon={Shield}
          status="positive"
        />
        
        <DashboardWidget
          title="Active Alerts"
          value={activeAlerts.length}
          change={activeAlerts.length > 0 ? "Requires attention" : "All clear"}
          icon={AlertTriangle}
          status={activeAlerts.length > 0 ? "negative" : "positive"}
        />
        
        <DashboardWidget
          title="Monthly Cost"
          value={`$${(recentCost / 1000).toFixed(0)}k`}
          change={`${costChange > 0 ? '+' : ''}${costChange}% from last period`}
          icon={DollarSign}
          status={Math.abs(costChange) > 10 ? "negative" : "neutral"}
        />
        
        <DashboardWidget
          title="Avg Response Time"
          value="245ms"
          change="-12% from last hour"
          icon={Clock}
          status="positive"
        />
      </div>
      
      {/* Charts and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* System Metrics */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="h-5 w-5" />
              <span>System Metrics - API Gateway</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <MetricChart
                data={state.metrics['svc-001']?.cpu || []}
                title="CPU Utilization"
                color="#1e40af"
              />
              <MetricChart
                data={state.metrics['svc-001']?.memory || []}
                title="Memory Usage"
                color="#059669"
              />
            </div>
          </CardContent>
        </Card>
        
        {/* Recent Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <AlertTriangle className="h-5 w-5" />
              <span>Recent Alerts</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {state.alerts.slice(0, 3).map(alert => (
                <AlertNotification key={alert.alert_id} alert={alert} />
              ))}
              {state.alerts.length === 0 && (
                <p className="text-text-secondary text-center py-8">
                  No recent alerts - system is healthy! 🎉
                </p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle>🤖 AI-Powered Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-accent/10 rounded-lg">
              <h4 className="font-medium text-text-primary mb-2">Anomaly Detection</h4>
              <p className="text-sm text-text-secondary">
                Payment Processor showing 12.5% error rate spike. Potential database connection issue detected.
              </p>
            </div>
            
            <div className="p-4 bg-warning/10 rounded-lg">
              <h4 className="font-medium text-text-primary mb-2">Cost Optimization</h4>
              <p className="text-sm text-text-secondary">
                Idle compute instances detected. Potential savings of $2,400/month by rightsizing.
              </p>
            </div>
            
            <div className="p-4 bg-success/10 rounded-lg">
              <h4 className="font-medium text-text-primary mb-2">Performance Prediction</h4>
              <p className="text-sm text-text-secondary">
                API Gateway traffic expected to increase 30% next week. Auto-scaling rules updated.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}