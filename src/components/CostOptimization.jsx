import React, { useState } from 'react'
import { DollarSign, TrendingDown, Server, Database, HardDrive, Filter, Search } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const CostOptimization = () => {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const recommendations = [
    {
      id: 1,
      title: 'Rightsize EC2 Instances',
      description: 'Your i3.large instances are showing consistently low CPU utilization (avg 15%). Consider downsizing to i3.medium.',
      resourceType: 'EC2',
      currentCost: '$2,340',
      potentialSavings: '$1,170',
      savingsPercentage: 50,
      priority: 'high',
      effort: 'low',
      status: 'pending',
      details: {
        currentResource: 'i3.large (4 vCPU, 15.25 GB RAM)',
        recommendedResource: 'i3.medium (2 vCPU, 7.5 GB RAM)',
        instances: 8,
        region: 'us-west-2'
      }
    },
    {
      id: 2,
      title: 'Optimize S3 Storage Classes',
      description: 'Move 2.3 TB of infrequently accessed data from Standard to Infrequent Access storage class.',
      resourceType: 'S3',
      currentCost: '$450',
      potentialSavings: '$270',
      savingsPercentage: 60,
      priority: 'medium',
      effort: 'low',
      status: 'pending',
      details: {
        dataAmount: '2.3 TB',
        currentClass: 'Standard',
        recommendedClass: 'Infrequent Access',
        buckets: 3
      }
    },
    {
      id: 3,
      title: 'Purchase Reserved Instances',
      description: 'Your consistent workload patterns make you eligible for significant savings with Reserved Instances.',
      resourceType: 'EC2',
      currentCost: '$8,200',
      potentialSavings: '$4,100',
      savingsPercentage: 50,
      priority: 'high',
      effort: 'medium',
      status: 'pending',
      details: {
        instanceType: 'm5.xlarge',
        quantity: 12,
        term: '1 year',
        paymentOption: 'All Upfront'
      }
    },
    {
      id: 4,
      title: 'Delete Unused EBS Volumes',
      description: 'Identified 15 unattached EBS volumes consuming unnecessary storage costs.',
      resourceType: 'EBS',
      currentCost: '$180',
      potentialSavings: '$180',
      savingsPercentage: 100,
      priority: 'low',
      effort: 'low',
      status: 'pending',
      details: {
        volumes: 15,
        totalSize: '1.2 TB',
        type: 'gp2',
        lastAttached: '90+ days ago'
      }
    },
    {
      id: 5,
      title: 'Optimize RDS Instance Size',
      description: 'Database instance showing low CPU and memory utilization. Consider downsizing.',
      resourceType: 'RDS',
      currentCost: '$1,200',
      potentialSavings: '$600',
      savingsPercentage: 50,
      priority: 'medium',
      effort: 'medium',
      status: 'implemented',
      details: {
        engine: 'PostgreSQL',
        currentInstance: 'db.r5.xlarge',
        recommendedInstance: 'db.r5.large',
        database: 'production-db'
      }
    }
  ]

  const filteredRecommendations = recommendations.filter(rec => {
    const matchesFilter = filter === 'all' || 
                         (filter === 'high' && rec.priority === 'high') ||
                         (filter === 'medium' && rec.priority === 'medium') ||
                         (filter === 'low' && rec.priority === 'low') ||
                         (filter === 'pending' && rec.status === 'pending') ||
                         (filter === 'implemented' && rec.status === 'implemented')
    
    const matchesSearch = rec.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rec.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         rec.resourceType.toLowerCase().includes(searchTerm.toLowerCase())
    
    return matchesFilter && matchesSearch
  })

  const totalSavings = recommendations
    .filter(rec => rec.status === 'pending')
    .reduce((sum, rec) => sum + parseInt(rec.potentialSavings.replace(/[$,]/g, '')), 0)

  const getResourceIcon = (type) => {
    switch (type) {
      case 'EC2': return Server
      case 'RDS': return Database
      case 'S3': case 'EBS': return HardDrive
      default: return Server
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-700 border-green-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const handleImplementRecommendation = (id) => {
    console.log(`Implementing recommendation ${id}`)
    // In a real app, this would make an API call
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Cost Optimization</h1>
          <p className="text-text/60 mt-1">Identify and implement cost-saving opportunities</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <Button variant="secondary">Export Report</Button>
          <Button variant="primary">Run Analysis</Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <DollarSign className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Potential Monthly Savings</p>
              <p className="text-2xl font-bold text-text">${totalSavings.toLocaleString()}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <TrendingDown className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Active Recommendations</p>
              <p className="text-2xl font-bold text-text">{recommendations.filter(r => r.status === 'pending').length}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <Server className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Resources Analyzed</p>
              <p className="text-2xl font-bold text-text">248</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-text/60" />
            <button
              onClick={() => setFilter('all')}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                filter === 'all' ? 'bg-primary text-white' : 'bg-gray-100 text-text hover:bg-gray-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setFilter('high')}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                filter === 'high' ? 'bg-primary text-white' : 'bg-gray-100 text-text hover:bg-gray-200'
              }`}
            >
              High Priority
            </button>
            <button
              onClick={() => setFilter('medium')}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                filter === 'medium' ? 'bg-primary text-white' : 'bg-gray-100 text-text hover:bg-gray-200'
              }`}
            >
              Medium Priority
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-3 py-1 text-sm rounded-full transition-colors ${
                filter === 'pending' ? 'bg-primary text-white' : 'bg-gray-100 text-text hover:bg-gray-200'
              }`}
            >
              Pending
            </button>
          </div>
          
          <div className="relative">
            <Search className="w-4 h-4 text-text/40 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <Input
              type="text"
              placeholder="Search recommendations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full sm:w-64"
            />
          </div>
        </div>
      </Card>

      {/* Recommendations List */}
      <div className="space-y-4">
        {filteredRecommendations.map((recommendation) => {
          const ResourceIcon = getResourceIcon(recommendation.resourceType)
          
          return (
            <Card key={recommendation.id} className="card-hover">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <ResourceIcon className="w-6 h-6 text-gray-600" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-text">{recommendation.title}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full border ${getPriorityColor(recommendation.priority)}`}>
                        {recommendation.priority} priority
                      </span>
                      <span className="px-2 py-1 text-xs rounded bg-blue-100 text-blue-700">
                        {recommendation.resourceType}
                      </span>
                    </div>
                    
                    <p className="text-text/70 mb-3">{recommendation.description}</p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-text/60">Current Cost</p>
                        <p className="font-medium">{recommendation.currentCost}/month</p>
                      </div>
                      <div>
                        <p className="text-text/60">Potential Savings</p>
                        <p className="font-medium text-green-600">{recommendation.potentialSavings}/month</p>
                      </div>
                      <div>
                        <p className="text-text/60">Savings %</p>
                        <p className="font-medium">{recommendation.savingsPercentage}%</p>
                      </div>
                      <div>
                        <p className="text-text/60">Implementation</p>
                        <p className="font-medium">{recommendation.effort} effort</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                  {recommendation.status === 'pending' ? (
                    <>
                      <Button variant="secondary" size="sm">
                        View Details
                      </Button>
                      <Button 
                        variant="primary" 
                        size="sm"
                        onClick={() => handleImplementRecommendation(recommendation.id)}
                      >
                        Implement
                      </Button>
                    </>
                  ) : (
                    <div className="flex items-center space-x-2">
                      <span className="px-3 py-1 text-sm bg-green-100 text-green-700 rounded-full">
                        ✓ Implemented
                      </span>
                      <Button variant="ghost" size="sm">
                        View Details
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
      
      {filteredRecommendations.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <TrendingDown className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text mb-2">No recommendations found</h3>
            <p className="text-text/60">Try adjusting your filters or search terms.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

export default CostOptimization