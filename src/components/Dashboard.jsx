import React from 'react'
import { TrendingDown, AlertCircle, PlayCircle, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react'
import Card from './ui/Card'
import AlertBanner from './ui/AlertBanner'

const Dashboard = () => {
  const stats = [
    {
      title: 'Monthly Savings',
      value: '$12,450',
      change: '+23%',
      trend: 'up',
      icon: TrendingDown,
      color: 'text-green-600'
    },
    {
      title: 'Active Incidents',
      value: '3',
      change: '-45%',
      trend: 'down',
      icon: AlertCircle,
      color: 'text-orange-600'
    },
    {
      title: 'Automated Actions',
      value: '47',
      change: '+12%',
      trend: 'up',
      icon: PlayCircle,
      color: 'text-blue-600'
    },
    {
      title: 'Cost Efficiency',
      value: '94%',
      change: '+8%',
      trend: 'up',
      icon: Target,
      color: 'text-purple-600'
    }
  ]

  const recentRecommendations = [
    {
      id: 1,
      title: 'Rightsize EC2 instances',
      description: 'i3.large instances showing low CPU utilization',
      savings: '$2,340',
      priority: 'high',
      status: 'pending'
    },
    {
      id: 2,
      title: 'Optimize S3 storage class',
      description: 'Move infrequently accessed data to IA storage',
      savings: '$890',
      priority: 'medium',
      status: 'pending'
    },
    {
      id: 3,
      title: 'Reserved Instance optimization',
      description: 'Purchase RIs for consistent workloads',
      savings: '$4,200',
      priority: 'high',
      status: 'implemented'
    }
  ]

  const recentIncidents = [
    {
      id: 1,
      title: 'RDS CPU spike detected',
      severity: 'medium',
      status: 'investigating',
      time: '15 min ago'
    },
    {
      id: 2,
      title: 'Lambda timeout threshold exceeded',
      severity: 'low',
      status: 'resolved',
      time: '2 hours ago'
    },
    {
      id: 3,
      title: 'ELB health check failures',
      severity: 'high',
      status: 'resolved',
      time: '5 hours ago'
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Dashboard</h1>
          <p className="text-text/60 mt-1">Monitor your cloud infrastructure and optimize costs</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary/90 transition-colors">
            Connect AWS Account
          </button>
        </div>
      </div>

      {/* Alert Banner */}
      <AlertBanner 
        type="info"
        title="Welcome to CloudGuard AI"
        message="You're saving an average of $12,450 per month with our recommendations. Great job!"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon
          return (
            <Card key={index} className="card-hover">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-text/60">{stat.title}</p>
                  <p className="text-2xl font-bold text-text mt-1">{stat.value}</p>
                  <div className="flex items-center mt-2">
                    {stat.trend === 'up' ? (
                      <ArrowUpRight className="w-4 h-4 text-green-600" />
                    ) : (
                      <ArrowDownRight className="w-4 h-4 text-red-600" />
                    )}
                    <span className={`text-sm ml-1 ${
                      stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg bg-gray-50 ${stat.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Recommendations */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text">Cost Optimization Recommendations</h3>
            <button className="text-primary hover:text-primary/80 text-sm">View All</button>
          </div>
          <div className="space-y-3">
            {recentRecommendations.map((rec) => (
              <div key={rec.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium text-text">{rec.title}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      rec.priority === 'high' 
                        ? 'bg-red-100 text-red-700' 
                        : 'bg-yellow-100 text-yellow-700'
                    }`}>
                      {rec.priority}
                    </span>
                  </div>
                  <p className="text-sm text-text/60 mt-1">{rec.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-green-600">{rec.savings}</p>
                  <p className="text-xs text-text/60">potential savings</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Recent Incidents */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text">Recent Incidents</h3>
            <button className="text-primary hover:text-primary/80 text-sm">View All</button>
          </div>
          <div className="space-y-3">
            {recentIncidents.map((incident) => (
              <div key={incident.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-md">
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h4 className="font-medium text-text">{incident.title}</h4>
                    <span className={`px-2 py-1 text-xs rounded-full ${
                      incident.severity === 'high' 
                        ? 'bg-red-100 text-red-700'
                        : incident.severity === 'medium'
                        ? 'bg-yellow-100 text-yellow-700'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {incident.severity}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`px-2 py-1 text-xs rounded ${
                      incident.status === 'resolved'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {incident.status}
                    </span>
                    <span className="text-xs text-text/60">{incident.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Dashboard