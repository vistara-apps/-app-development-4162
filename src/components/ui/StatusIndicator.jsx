import React from 'react'

export function StatusIndicator({ status, size = 'md' }) {
  const colors = {
    healthy: 'bg-success',
    warning: 'bg-warning', 
    critical: 'bg-danger',
    offline: 'bg-gray-400'
  }
  
  const sizes = {
    sm: 'w-2 h-2',
    md: 'w-3 h-3',
    lg: 'w-4 h-4'
  }
  
  return (
    <div className={`${sizes[size]} ${colors[status]} rounded-full`} />
  )
}