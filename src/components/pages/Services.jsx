import React from 'react'
import { Server, Activity, Users, Clock } from 'lucide-react'
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card'
import { StatusIndicator } from '../ui/StatusIndicator'
import { MetricChart } from '../widgets/MetricChart'
import { useApp } from '../../context/AppContext'

export function Services() {
  const { state, dispatch } = useApp()
  
  const handleServiceSelect = (service) => {
    dispatch({ type: 'SELECT_SERVICE', payload: service })
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-text-primary">Services</h1>
        <p className="text-text-secondary mt-2">
          Monitor and manage all your services and their health status
        </p>
      </div>
      
      {/* Services Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {state.services.map(service => (
          <Card 
            key={service.service_id}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleServiceSelect(service)}
          >
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <Server className="h-6 w-6 text-primary" />
                  <div>
                    <CardTitle className="text-lg">{service.name}</CardTitle>
                    <p className="text-sm text-text-secondary">{service.owner_team}</p>
                  </div>
                </div>
                <StatusIndicator status={service.status} size="lg" />
              </div>
            </CardHeader>
            
            <CardContent>
              <p className="text-sm text-text-secondary mb-4">
                {service.description}
              </p>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Uptime</span>
                  <span className="text-sm font-medium text-text-primary">
                    {service.uptime}%
                  </span>
                </div>
                
                <div className="flex justify-between items-center">
                  <span className="text-sm text-text-secondary">Status</span>
                  <span className={`text-sm font-medium capitalize ${
                    service.status === 'healthy' ? 'text-success' :
                    service.status === 'warning' ? 'text-warning' :
                    'text-danger'
                  }`}>
                    {service.status}
                  </span>
                </div>
                
                <div className="w-full bg-border rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full ${
                      service.status === 'healthy' ? 'bg-success' :
                      service.status === 'warning' ? 'bg-warning' :
                      'bg-danger'
                    }`}
                    style={{ width: `${service.uptime}%` }}
                  />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {/* Selected Service Details */}
      {state.selectedService && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Activity className="h-5 w-5" />
              <span>{state.selectedService.name} - Detailed Metrics</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <MetricChart
                data={state.metrics[state.selectedService.service_id]?.cpu || []}
                title="CPU Utilization"
                color="#1e40af"
              />
              <MetricChart
                data={state.metrics[state.selectedService.service_id]?.memory || []}
                title="Memory Usage"
                color="#059669"
              />
            </div>
            
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex items-center space-x-3 p-4 bg-surface rounded-lg">
                <Clock className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm text-text-secondary">Avg Response Time</p>
                  <p className="text-lg font-semibold text-text-primary">245ms</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-surface rounded-lg">
                <Activity className="h-8 w-8 text-success" />
                <div>
                  <p className="text-sm text-text-secondary">Requests/min</p>
                  <p className="text-lg font-semibold text-text-primary">1,249</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3 p-4 bg-surface rounded-lg">
                <Users className="h-8 w-8 text-accent" />
                <div>
                  <p className="text-sm text-text-secondary">Active Users</p>
                  <p className="text-lg font-semibold text-text-primary">342</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}