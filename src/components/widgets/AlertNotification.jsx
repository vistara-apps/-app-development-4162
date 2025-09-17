import React from 'react'
import { AlertTriangle, CheckCircle, Clock, User } from 'lucide-react'
import { formatDistanceToNow } from 'date-fns'
import { Card, CardContent } from '../ui/Card'
import { Button } from '../ui/Button'
import { useApp } from '../../context/AppContext'

export function AlertNotification({ alert }) {
  const { dispatch } = useApp()
  
  const severityColors = {
    critical: 'text-danger border-danger bg-danger/5',
    warning: 'text-warning border-warning bg-warning/5',
    info: 'text-accent border-accent bg-accent/5'
  }
  
  const statusIcons = {
    active: AlertTriangle,
    acknowledged: Clock,
    resolved: CheckCircle
  }
  
  const StatusIcon = statusIcons[alert.status]
  
  const handleStatusChange = (newStatus) => {
    dispatch({
      type: 'UPDATE_ALERT_STATUS',
      payload: { id: alert.alert_id, status: newStatus }
    })
  }
  
  return (
    <Card className={`border-l-4 ${severityColors[alert.severity]}`}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-3">
            <StatusIcon className={`h-5 w-5 mt-0.5 ${severityColors[alert.severity].split(' ')[0]}`} />
            <div className="flex-1">
              <h4 className="text-sm font-medium text-text-primary">{alert.description}</h4>
              <div className="mt-1 text-xs text-text-secondary space-y-1">
                <p>Severity: <span className="capitalize">{alert.severity}</span></p>
                <p>Time: {formatDistanceToNow(alert.timestamp, { addSuffix: true })}</p>
                {alert.assigned_user && (
                  <p className="flex items-center">
                    <User className="h-3 w-3 mr-1" />
                    {alert.assigned_user}
                  </p>
                )}
              </div>
            </div>
          </div>
          
          <div className="flex space-x-2">
            {alert.status === 'active' && (
              <Button 
                size="sm" 
                variant="outline"
                onClick={() => handleStatusChange('acknowledged')}
              >
                Acknowledge
              </Button>
            )}
            {alert.status !== 'resolved' && (
              <Button 
                size="sm" 
                variant="primary"
                onClick={() => handleStatusChange('resolved')}
              >
                Resolve
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}