import React, { useState } from 'react'
import { AlertTriangle, Filter, Search } from 'lucide-react'
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'
import { AlertNotification } from '../widgets/AlertNotification'
import { useApp } from '../../context/AppContext'

export function Alerts() {
  const { state } = useApp()
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  
  const filteredAlerts = state.alerts.filter(alert => {
    const matchesFilter = filter === 'all' || alert.status === filter
    const matchesSearch = alert.description.toLowerCase().includes(searchTerm.toLowerCase())
    return matchesFilter && matchesSearch
  })
  
  const alertCounts = {
    all: state.alerts.length,
    active: state.alerts.filter(a => a.status === 'active').length,
    acknowledged: state.alerts.filter(a => a.status === 'acknowledged').length,
    resolved: state.alerts.filter(a => a.status === 'resolved').length
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Alerts</h1>
        <p className="text-text-secondary mt-2">
          Intelligent alerting with AI-powered noise reduction and prioritization
        </p>
      </div>
      
      {/* Alert Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-r from-primary/10 to-primary/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Total Alerts</p>
                <p className="text-2xl font-bold text-text-primary">{alertCounts.all}</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-danger/10 to-danger/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Active</p>
                <p className="text-2xl font-bold text-danger">{alertCounts.active}</p>
              </div>
              <div className="h-3 w-3 bg-danger rounded-full animate-pulse-slow" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-warning/10 to-warning/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Acknowledged</p>
                <p className="text-2xl font-bold text-warning">{alertCounts.acknowledged}</p>
              </div>
              <div className="h-3 w-3 bg-warning rounded-full" />
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-r from-success/10 to-success/5">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-text-secondary">Resolved</p>
                <p className="text-2xl font-bold text-success">{alertCounts.resolved}</p>
              </div>
              <div className="h-3 w-3 bg-success rounded-full" />
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
                <input
                  type="text"
                  placeholder="Search alerts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
            </div>
            
            <div className="flex space-x-2">
              {['all', 'active', 'acknowledged', 'resolved'].map(status => (
                <Button
                  key={status}
                  variant={filter === status ? 'primary' : 'outline'}
                  size="sm"
                  onClick={() => setFilter(status)}
                  className="capitalize"
                >
                  <Filter className="h-4 w-4 mr-1" />
                  {status} ({alertCounts[status]})
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.length > 0 ? (
          filteredAlerts.map(alert => (
            <AlertNotification key={alert.alert_id} alert={alert} />
          ))
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <AlertTriangle className="h-12 w-12 text-text-secondary mx-auto mb-4" />
              <h3 className="text-lg font-medium text-text-primary mb-2">No alerts found</h3>
              <p className="text-text-secondary">
                {searchTerm ? 'Try adjusting your search criteria' : 'All systems are running smoothly! 🎉'}
              </p>
            </CardContent>
          </Card>
        )}
      </div>
      
      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle>🤖 Intelligent Alert Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="p-4 bg-accent/10 rounded-lg">
              <h4 className="font-medium text-text-primary mb-2">Pattern Detection</h4>
              <p className="text-sm text-text-secondary">
                AI detected correlation between payment processor errors and database connection timeouts. 
                Suggested action: Check database connection pool configuration.
              </p>
            </div>
            
            <div className="p-4 bg-primary/10 rounded-lg">
              <h4 className="font-medium text-text-primary mb-2">Noise Reduction</h4>
              <p className="text-sm text-text-secondary">
                47 low-priority alerts were automatically filtered out in the last hour. 
                Only critical and actionable alerts are shown above.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}