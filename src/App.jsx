import React, { useState } from 'react'
import Header from './components/Header'
import Sidebar from './components/Sidebar'
import Dashboard from './components/Dashboard'
import CostOptimization from './components/CostOptimization'
import IncidentTracking from './components/IncidentTracking'
import RunbookAutomation from './components/RunbookAutomation'
import BudgetManagement from './components/BudgetManagement'

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')

  const renderActiveComponent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />
      case 'cost-optimization':
        return <CostOptimization />
      case 'incident-tracking':
        return <IncidentTracking />
      case 'runbook-automation':
        return <RunbookAutomation />
      case 'budget-management':
        return <BudgetManagement />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      <div className="flex">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="flex-1 p-6 lg:p-8 ml-0 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            {renderActiveComponent()}
          </div>
        </main>
      </div>
    </div>
  )
}

export default App