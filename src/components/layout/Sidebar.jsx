import React from 'react'
import { 
  Home, 
  Server, 
  AlertTriangle, 
  FileText, 
  DollarSign, 
  X 
} from 'lucide-react'
import { Button } from '../ui/Button'

const navigationItems = [
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'services', label: 'Services', icon: Server },
  { id: 'alerts', label: 'Alerts', icon: AlertTriangle },
  { id: 'runbooks', label: 'Runbooks', icon: FileText },
  { id: 'cost', label: 'Cost Monitoring', icon: DollarSign }
]

export function Sidebar({ isOpen, currentPage, onPageChange, onClose }) {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <aside className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 bg-white border-r border-border 
        transform transition-transform duration-250 ease-cubic-bezier(0.22, 0.61, 0.36, 1) z-30
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:h-[calc(100vh-4rem)]
      `}>
        <div className="p-4">
          <div className="flex items-center justify-between mb-6 lg:hidden">
            <h2 className="text-lg font-semibold text-text-primary">Navigation</h2>
            <Button variant="outline" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
          
          <nav className="space-y-2">
            {navigationItems.map((item) => {
              const Icon = item.icon
              const isActive = currentPage === item.id
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id)
                    onClose()
                  }}
                  className={`
                    w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors
                    ${isActive 
                      ? 'bg-primary text-white' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface'
                    }
                  `}
                >
                  <Icon className="h-5 w-5 mr-3" />
                  {item.label}
                </button>
              )
            })}
          </nav>
        </div>
      </aside>
    </>
  )
}