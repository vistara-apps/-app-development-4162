import React, { useState } from 'react'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { Dashboard } from './components/pages/Dashboard'
import { Services } from './components/pages/Services'
import { Alerts } from './components/pages/Alerts'
import { Runbooks } from './components/pages/Runbooks'
import { CostMonitoring } from './components/pages/CostMonitoring'
import { AppProvider } from './context/AppContext'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [sidebarOpen, setSidebarOpen] = useState(false)

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />
      case 'services':
        return <Services />
      case 'alerts':
        return <Alerts />
      case 'runbooks':
        return <Runbooks />
      case 'cost':
        return <CostMonitoring />
      default:
        return <Dashboard />
    }
  }

  return (
    <AppProvider>
      <div className="min-h-screen bg-bg">
        <Header 
          onMenuClick={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
        />
        
        <div className="flex">
          <Sidebar 
            isOpen={sidebarOpen}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
            onClose={() => setSidebarOpen(false)}
          />
          
          <main className={`flex-1 transition-all duration-250 ease-cubic-bezier(0.22, 0.61, 0.36, 1) ${
            sidebarOpen ? 'md:ml-64' : ''
          }`}>
            <div className="p-4 sm:p-6 lg:p-8">
              <div className="max-w-7xl mx-auto">
                {renderPage()}
              </div>
            </div>
          </main>
        </div>
      </div>
    </AppProvider>
  )
}

export default App