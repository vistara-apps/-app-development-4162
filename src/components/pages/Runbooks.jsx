import React, { useState } from 'react'
import { FileText, Plus, Search, BookOpen } from 'lucide-react'
import { Card, CardHeader, CardContent, CardTitle } from '../ui/Card'
import { Button } from '../ui/Button'
import { RunbookViewer } from '../widgets/RunbookViewer'
import { useApp } from '../../context/AppContext'

export function Runbooks() {
  const { state, dispatch } = useApp()
  const [selectedRunbook, setSelectedRunbook] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [showCreateForm, setShowCreateForm] = useState(false)
  
  const filteredRunbooks = state.runbooks.filter(runbook =>
    runbook.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    runbook.description.toLowerCase().includes(searchTerm.toLowerCase())
  )
  
  const handleCreateRunbook = (e) => {
    e.preventDefault()
    const formData = new FormData(e.target)
    const newRunbook = {
      runbook_id: `rb-${Date.now()}`,
      title: formData.get('title'),
      description: formData.get('description'),
      trigger_conditions: formData.get('trigger_conditions'),
      steps: formData.get('steps').split('\n').filter(step => step.trim())
    }
    
    dispatch({ type: 'ADD_RUNBOOK', payload: newRunbook })
    setShowCreateForm(false)
    e.target.reset()
  }
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-4xl font-bold text-text-primary">Runbooks</h1>
          <p className="text-text-secondary mt-2">
            AI-powered runbooks with context-aware troubleshooting steps
          </p>
        </div>
        <Button onClick={() => setShowCreateForm(true)}>
          <Plus className="h-4 w-4 mr-2" />
          Create Runbook
        </Button>
      </div>
      
      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-text-secondary" />
            <input
              type="text"
              placeholder="Search runbooks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
        </CardContent>
      </Card>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Runbooks List */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-text-primary">Available Runbooks</h2>
          
          {filteredRunbooks.map(runbook => (
            <Card 
              key={runbook.runbook_id}
              className={`cursor-pointer transition-all ${
                selectedRunbook?.runbook_id === runbook.runbook_id
                  ? 'ring-2 ring-primary border-primary'
                  : 'hover:shadow-md'
              }`}
              onClick={() => setSelectedRunbook(runbook)}
            >
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <FileText className="h-5 w-5 text-primary mt-1" />
                  <div className="flex-1">
                    <h3 className="font-medium text-text-primary">{runbook.title}</h3>
                    <p className="text-sm text-text-secondary mt-1">{runbook.description}</p>
                    <p className="text-xs text-text-secondary mt-2">
                      <span className="font-medium">Trigger:</span> {runbook.trigger_conditions}
                    </p>
                    <div className="mt-2">
                      <span className="text-xs bg-surface px-2 py-1 rounded">
                        {runbook.steps.length} steps
                      </span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
          
          {filteredRunbooks.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <BookOpen className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">No runbooks found</h3>
                <p className="text-text-secondary">
                  {searchTerm ? 'Try adjusting your search criteria' : 'Create your first runbook to get started'}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
        
        {/* Selected Runbook Viewer */}
        <div>
          {selectedRunbook ? (
            <RunbookViewer runbook={selectedRunbook} />
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <FileText className="h-12 w-12 text-text-secondary mx-auto mb-4" />
                <h3 className="text-lg font-medium text-text-primary mb-2">Select a runbook</h3>
                <p className="text-text-secondary">
                  Choose a runbook from the list to view detailed troubleshooting steps
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
      
      {/* Create Runbook Modal */}
      {showCreateForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <CardHeader>
              <CardTitle>Create New Runbook</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateRunbook} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Title
                  </label>
                  <input
                    name="title"
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Enter runbook title"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Description
                  </label>
                  <textarea
                    name="description"
                    required
                    rows="3"
                    className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Describe what this runbook covers"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Trigger Conditions
                  </label>
                  <input
                    name="trigger_conditions"
                    type="text"
                    required
                    className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g., error_rate > 5% for 10 minutes"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-1">
                    Steps (one per line)
                  </label>
                  <textarea
                    name="steps"
                    required
                    rows="6"
                    className="w-full px-3 py-2 border border-border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Check system status&#10;Review error logs&#10;Restart affected services&#10;Verify resolution"
                  />
                </div>
                
                <div className="flex justify-end space-x-3">
                  <Button 
                    type="button" 
                    variant="outline" 
                    onClick={() => setShowCreateForm(false)}
                  >
                    Cancel
                  </Button>
                  <Button type="submit">
                    Create Runbook
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}