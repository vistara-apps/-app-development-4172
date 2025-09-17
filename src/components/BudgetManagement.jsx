import React, { useState } from 'react'
import { PieChart, TrendingUp, AlertTriangle, Target, Calendar, Settings } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Progress from './ui/Progress'

const BudgetManagement = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('current')

  const budgets = [
    {
      name: 'Production Environment',
      current: 28500,
      limit: 35000,
      forecast: 32200,
      period: 'monthly',
      services: [
        { name: 'EC2', amount: 12000, percentage: 42 },
        { name: 'RDS', amount: 8500, percentage: 30 },
        { name: 'S3', amount: 4000, percentage: 14 },
        { name: 'CloudFront', amount: 2500, percentage: 9 },
        { name: 'Other', amount: 1500, percentage: 5 }
      ]
    },
    {
      name: 'Development Environment',
      current: 4200,
      limit: 6000,
      forecast: 5100,
      period: 'monthly',
      services: [
        { name: 'EC2', amount: 2100, percentage: 50 },
        { name: 'RDS', amount: 1260, percentage: 30 },
        { name: 'S3', amount: 420, percentage: 10 },
        { name: 'Lambda', amount: 294, percentage: 7 },
        { name: 'Other', amount: 126, percentage: 3 }
      ]
    },
    {
      name: 'Data Analytics',
      current: 15600,
      limit: 18000,
      forecast: 19200,
      period: 'monthly',
      services: [
        { name: 'Redshift', amount: 9360, percentage: 60 },
        { name: 'S3', amount: 3120, percentage: 20 },
        { name: 'Glue', amount: 1560, percentage: 10 },
        { name: 'EMR', amount: 1092, percentage: 7 },
        { name: 'Other', amount: 468, percentage: 3 }
      ]
    }
  ]

  const alerts = [
    {
      type: 'warning',
      title: 'Data Analytics budget forecast exceeded',
      message: 'Projected to exceed budget by $1,200 (6.7%) this month',
      budget: 'Data Analytics',
      threshold: 100
    },
    {
      type: 'info',
      title: 'Production environment on track',
      message: 'Current spending within normal range for this time of month',
      budget: 'Production Environment',
      threshold: 80
    },
    {
      type: 'success',
      title: 'Development environment under budget',
      message: 'Trending 15% under budget for this month',
      budget: 'Development Environment',
      threshold: 70
    }
  ]

  const historicalData = [
    { month: 'Jul', production: 33200, development: 4800, analytics: 16500 },
    { month: 'Aug', production: 31800, development: 4200, analytics: 17200 },
    { month: 'Sep', production: 29500, development: 3900, analytics: 15800 },
    { month: 'Oct', production: 32100, development: 4500, analytics: 18100 },
    { month: 'Nov', production: 30200, development: 4100, analytics: 16900 },
    { month: 'Dec', production: 28500, development: 4200, analytics: 15600 }
  ]

  const getTotalSpend = () => budgets.reduce((sum, budget) => sum + budget.current, 0)
  const getTotalBudget = () => budgets.reduce((sum, budget) => sum + budget.limit, 0)
  const getUtilizationPercentage = () => Math.round((getTotalSpend() / getTotalBudget()) * 100)

  const getBudgetStatus = (current, limit, forecast) => {
    const utilization = (current / limit) * 100
    const forecastUtilization = (forecast / limit) * 100
    
    if (forecastUtilization > 100) return 'danger'
    if (utilization > 80) return 'warning'
    return 'success'
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'danger': return 'text-red-600'
      case 'warning': return 'text-yellow-600'
      case 'success': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  const getProgressColor = (status) => {
    switch (status) {
      case 'danger': return 'bg-red-500'
      case 'warning': return 'bg-yellow-500'
      case 'success': return 'bg-green-500'
      default: return 'bg-gray-500'
    }
  }

  const getAlertColor = (type) => {
    switch (type) {
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      case 'success': return 'bg-green-50 border-green-200 text-green-800'
      case 'info': return 'bg-blue-50 border-blue-200 text-blue-800'
      default: return 'bg-gray-50 border-gray-200 text-gray-800'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Budget Management</h1>
          <p className="text-text/60 mt-1">Monitor spending and manage cost forecasts</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <Button variant="secondary">
            <Settings className="w-4 h-4 mr-2" />
            Configure Alerts
          </Button>
          <Button variant="primary">Create Budget</Button>
        </div>
      </div>

      {/* Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <PieChart className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Total Monthly Spend</p>
              <p className="text-2xl font-bold text-text">${getTotalSpend().toLocaleString()}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <Target className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Total Budget</p>
              <p className="text-2xl font-bold text-text">${getTotalBudget().toLocaleString()}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Budget Utilization</p>
              <p className="text-2xl font-bold text-text">{getUtilizationPercentage()}%</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Active Alerts</p>
              <p className="text-2xl font-bold text-text">{alerts.length}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Budget Alerts */}
      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Budget Alerts</h3>
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <div 
              key={index}
              className={`p-4 rounded-lg border ${getAlertColor(alert.type)}`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium">{alert.title}</h4>
                  <p className="text-sm mt-1">{alert.message}</p>
                  <p className="text-xs mt-2 opacity-75">Budget: {alert.budget}</p>
                </div>
                <Button variant="ghost" size="sm">
                  Dismiss
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Budget Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {budgets.map((budget, index) => {
          const status = getBudgetStatus(budget.current, budget.limit, budget.forecast)
          const utilization = (budget.current / budget.limit) * 100
          const forecastUtilization = (budget.forecast / budget.limit) * 100
          
          return (
            <Card key={index} className="card-hover">
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-text">{budget.name}</h3>
                  <span className={`text-sm font-medium ${getStatusColor(status)}`}>
                    {utilization.toFixed(1)}%
                  </span>
                </div>
                
                <div className="space-y-2">
                  <Progress 
                    value={utilization} 
                    className={`${getProgressColor(status)}`}
                  />
                  <div className="flex justify-between text-sm text-text/60">
                    <span>${budget.current.toLocaleString()} spent</span>
                    <span>${budget.limit.toLocaleString()} limit</span>
                  </div>
                </div>
              </div>
              
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-text/60">Forecast for month:</span>
                  <span className={`font-medium ${
                    forecastUtilization > 100 ? 'text-red-600' : 'text-text'
                  }`}>
                    ${budget.forecast.toLocaleString()}
                  </span>
                </div>
                {forecastUtilization > 100 && (
                  <p className="text-xs text-red-600 mt-1">
                    ⚠️ Forecast exceeds budget by ${(budget.forecast - budget.limit).toLocaleString()}
                  </p>
                )}
              </div>
              
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-text">Top Services:</h4>
                {budget.services.slice(0, 3).map((service, serviceIndex) => (
                  <div key={serviceIndex} className="flex items-center justify-between text-sm">
                    <span className="text-text/70">{service.name}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-text">${service.amount.toLocaleString()}</span>
                      <span className="text-text/60">({service.percentage}%)</span>
                    </div>
                  </div>
                ))}
                <Button variant="ghost" size="sm" className="w-full mt-2">
                  View Breakdown
                </Button>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Historical Trends */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text">Spending Trends</h3>
          <div className="flex items-center space-x-2">
            <Calendar className="w-4 h-4 text-text/60" />
            <select 
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="text-sm border border-border rounded px-2 py-1"
            >
              <option value="current">Last 6 Months</option>
              <option value="year">Last 12 Months</option>
              <option value="quarter">Last Quarter</option>
            </select>
          </div>
        </div>
        
        <div className="space-y-4">
          {historicalData.map((month, index) => (
            <div key={index} className="flex items-center space-x-4">
              <div className="w-12 text-sm text-text/60">{month.month}</div>
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-blue-500 rounded"></div>
                    <span className="text-sm text-text">Production</span>
                  </div>
                  <span className="text-sm font-medium">${month.production.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-green-500 rounded"></div>
                    <span className="text-sm text-text">Development</span>
                  </div>
                  <span className="text-sm font-medium">${month.development.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-3 h-3 bg-purple-500 rounded"></div>
                    <span className="text-sm text-text">Analytics</span>
                  </div>
                  <span className="text-sm font-medium">${month.analytics.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

export default BudgetManagement