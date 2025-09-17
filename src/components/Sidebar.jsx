import React from 'react'
import { 
  LayoutDashboard, 
  DollarSign, 
  AlertTriangle, 
  PlayCircle, 
  PieChart,
  ChevronRight 
} from 'lucide-react'

const Sidebar = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'cost-optimization', label: 'Cost Optimization', icon: DollarSign },
    { id: 'incident-tracking', label: 'Incident Tracking', icon: AlertTriangle },
    { id: 'runbook-automation', label: 'Runbook Automation', icon: PlayCircle },
    { id: 'budget-management', label: 'Budget Management', icon: PieChart },
  ]

  return (
    <>
      {/* Mobile sidebar backdrop */}
      <div className="lg:hidden fixed inset-0 z-40 bg-black/20" />
      
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-50 w-64 bg-surface border-r border-border transform -translate-x-full lg:translate-x-0 transition-transform duration-200 ease-in-out">
        <div className="flex flex-col h-full pt-20">
          <nav className="flex-1 px-4 pb-4 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon
              const isActive = activeTab === item.id
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors group ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-text/70 hover:text-text hover:bg-bg'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3 flex-shrink-0" />
                  <span className="flex-1 text-left">{item.label}</span>
                  {isActive && <ChevronRight className="w-4 h-4" />}
                </button>
              )
            })}
          </nav>
          
          <div className="p-4 border-t border-border">
            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg p-3 border border-blue-200">
              <p className="text-xs font-medium text-blue-800">Pro Tip</p>
              <p className="text-xs text-blue-700 mt-1">
                Enable auto-remediation for 24/7 cost optimization
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar