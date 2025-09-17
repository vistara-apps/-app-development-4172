import React from 'react'
import { Cloud, Bell, Settings, User } from 'lucide-react'

const Header = () => {
  return (
    <header className="bg-surface border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                <Cloud className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-text">CloudGuard AI</h1>
                <p className="text-xs text-text/60 hidden sm:block">Proactive Cloud Optimization</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button className="p-2 text-text/60 hover:text-text hover:bg-bg rounded-md transition-colors">
              <Bell className="w-5 h-5" />
            </button>
            <button className="p-2 text-text/60 hover:text-text hover:bg-bg rounded-md transition-colors">
              <Settings className="w-5 h-5" />
            </button>
            <button className="flex items-center space-x-2 p-2 text-text/60 hover:text-text hover:bg-bg rounded-md transition-colors">
              <User className="w-5 h-5" />
              <span className="hidden sm:block text-sm">John Doe</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header