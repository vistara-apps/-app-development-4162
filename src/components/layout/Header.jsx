import React from 'react'
import { Menu, Bell, Settings, User } from 'lucide-react'
import { Button } from '../ui/Button'

export function Header({ onMenuClick, sidebarOpen }) {
  return (
    <header className="bg-white border-b border-border h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 relative z-30">
      <div className="flex items-center space-x-4">
        <Button
          variant="outline"
          size="sm"
          onClick={onMenuClick}
          className="lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Button>
        
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">OL</span>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-text-primary">OpsLens</h1>
            <p className="text-xs text-text-secondary">AI-First Operations for Engineering Teams</p>
          </div>
        </div>
      </div>
      
      <div className="flex items-center space-x-2">
        <Button variant="outline" size="sm">
          <Bell className="h-4 w-4" />
          <span className="ml-2 hidden sm:inline">Alerts</span>
        </Button>
        
        <Button variant="outline" size="sm">
          <Settings className="h-4 w-4" />
          <span className="ml-2 hidden sm:inline">Settings</span>
        </Button>
        
        <Button variant="outline" size="sm">
          <User className="h-4 w-4" />
          <span className="ml-2 hidden sm:inline">Profile</span>
        </Button>
      </div>
    </header>
  )
}