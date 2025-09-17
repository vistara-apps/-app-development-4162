import React, { useState } from 'react'
import { FileText, CheckCircle } from 'lucide-react'
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'

export function RunbookViewer({ runbook }) {
  const [completedSteps, setCompletedSteps] = useState(new Set())
  
  const toggleStep = (index) => {
    const newCompleted = new Set(completedSteps)
    if (newCompleted.has(index)) {
      newCompleted.delete(index)
    } else {
      newCompleted.add(index)
    }
    setCompletedSteps(newCompleted)
  }
  
  return (
    <Card>
      <CardHeader>
        <div className="flex items-center space-x-2">
          <FileText className="h-5 w-5 text-primary" />
          <CardTitle>{runbook.title}</CardTitle>
        </div>
        <p className="text-sm text-text-secondary mt-1">{runbook.description}</p>
        <p className="text-xs text-text-secondary mt-2">
          <span className="font-medium">Trigger:</span> {runbook.trigger_conditions}
        </p>
      </CardHeader>
      
      <CardContent>
        <div className="space-y-3">
          <h4 className="text-sm font-medium text-text-primary">Troubleshooting Steps:</h4>
          <ol className="space-y-2">
            {runbook.steps.map((step, index) => (
              <li key={index} className="flex items-start space-x-3">
                <button
                  onClick={() => toggleStep(index)}
                  className={`mt-1 h-5 w-5 rounded border-2 flex items-center justify-center transition-colors ${
                    completedSteps.has(index)
                      ? 'bg-success border-success'
                      : 'border-border hover:border-primary'
                  }`}
                >
                  {completedSteps.has(index) && (
                    <CheckCircle className="h-3 w-3 text-white" />
                  )}
                </button>
                <div className="flex-1">
                  <span className="text-sm font-medium text-text-secondary mr-2">
                    {index + 1}.
                  </span>
                  <span className={`text-sm ${
                    completedSteps.has(index) 
                      ? 'text-text-secondary line-through' 
                      : 'text-text-primary'
                  }`}>
                    {step}
                  </span>
                </div>
              </li>
            ))}
          </ol>
          
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex justify-between items-center">
              <span className="text-sm text-text-secondary">
                Progress: {completedSteps.size}/{runbook.steps.length} steps completed
              </span>
              <Button 
                size="sm" 
                variant={completedSteps.size === runbook.steps.length ? 'primary' : 'outline'}
              >
                {completedSteps.size === runbook.steps.length ? 'Mark Complete' : 'In Progress'}
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}