import React, { useState } from 'react'
import { PlayCircle, PlusCircle, Settings, Clock, CheckCircle, AlertTriangle, Search, Filter } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'

const RunbookAutomation = () => {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const runbooks = [
    {
      id: 'RB-001',
      name: 'Auto-scale EC2 on High CPU',
      description: 'Automatically scale EC2 instances when CPU utilization exceeds 80% for 5 minutes',
      category: 'Auto Scaling',
      trigger: 'CloudWatch Alarm: CPU > 80%',
      lastRun: '2024-01-20T09:30:00Z',
      executions: 24,
      successRate: 96,
      status: 'active',
      automationLevel: 'fully-automated',
      steps: [
        'Monitor CloudWatch CPU metrics',
        'Trigger when threshold exceeded',
        'Launch new EC2 instance',
        'Update load balancer target group',
        'Verify instance health'
      ],
      tags: ['ec2', 'auto-scaling', 'performance']
    },
    {
      id: 'RB-002',
      name: 'Restart Unhealthy RDS Instance',
      description: 'Restart RDS instance when connection failures exceed threshold',
      category: 'Database',
      trigger: 'Manual / API Call',
      lastRun: '2024-01-19T14:20:00Z',
      executions: 8,
      successRate: 100,
      status: 'active',
      automationLevel: 'semi-automated',
      steps: [
        'Verify RDS instance status',
        'Create point-in-time backup',
        'Stop RDS instance gracefully',
        'Wait for complete shutdown',
        'Start RDS instance',
        'Verify connectivity'
      ],
      tags: ['rds', 'database', 'restart']
    },
    {
      id: 'RB-003',
      name: 'Clean Up Unused EBS Volumes',
      description: 'Identify and delete EBS volumes unattached for more than 30 days',
      category: 'Cost Optimization',
      trigger: 'Scheduled: Weekly',
      lastRun: '2024-01-18T06:00:00Z',
      executions: 12,
      successRate: 83,
      status: 'active',
      automationLevel: 'semi-automated',
      steps: [
        'Scan all EBS volumes',
        'Identify unattached volumes',
        'Check attachment history',
        'Create snapshot if needed',
        'Delete unused volumes',
        'Generate cleanup report'
      ],
      tags: ['ebs', 'cost-optimization', 'cleanup']
    },
    {
      id: 'RB-004',
      name: 'Lambda Function Memory Optimization',
      description: 'Analyze Lambda function performance and adjust memory allocation',
      category: 'Performance',
      trigger: 'Scheduled: Daily',
      lastRun: '2024-01-20T02:00:00Z',
      executions: 45,
      successRate: 91,
      status: 'draft',
      automationLevel: 'manual',
      steps: [
        'Collect Lambda performance metrics',
        'Analyze memory usage patterns',
        'Calculate optimal memory size',
        'Generate optimization recommendations',
        'Apply memory configuration changes',
        'Monitor performance impact'
      ],
      tags: ['lambda', 'performance', 'optimization']
    },
    {
      id: 'RB-005',
      name: 'Security Group Compliance Check',
      description: 'Audit security groups for compliance violations and remediate',
      category: 'Security',
      trigger: 'Manual / Scheduled',
      lastRun: '2024-01-19T18:00:00Z',
      executions: 15,
      successRate: 94,
      status: 'paused',
      automationLevel: 'semi-automated',
      steps: [
        'Scan all security groups',
        'Check for open ports (22, 3389)',
        'Validate source IP restrictions',
        'Generate compliance report',
        'Create remediation tasks',
        'Notify security team'
      ],
      tags: ['security', 'compliance', 'audit']
    }
  ]

  const filteredRunbooks = runbooks.filter(runbook => {
    const matchesFilter = filter === 'all' || 
                         (filter === 'active' && runbook.status === 'active') ||
                         (filter === 'draft' && runbook.status === 'draft') ||
                         (filter === 'paused' && runbook.status === 'paused') ||
                         (filter === 'automated' && runbook.automationLevel === 'fully-automated') ||
                         (filter === 'semi-automated' && runbook.automationLevel === 'semi-automated')
    
    const matchesSearch = runbook.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         runbook.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         runbook.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         runbook.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return matchesFilter && matchesSearch
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-green-100 text-green-700 border-green-200'
      case 'draft': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'paused': return 'bg-gray-100 text-gray-700 border-gray-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getAutomationColor = (level) => {
    switch (level) {
      case 'fully-automated': return 'bg-blue-100 text-blue-700'
      case 'semi-automated': return 'bg-purple-100 text-purple-700'
      case 'manual': return 'bg-orange-100 text-orange-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const formatTimeAgo = (timestamp) => {
    const now = new Date()
    const time = new Date(timestamp)
    const diffInMinutes = Math.floor((now - time) / (1000 * 60))
    
    if (diffInMinutes < 60) return `${diffInMinutes} min ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`
    return `${Math.floor(diffInMinutes / 1440)} days ago`
  }

  const handleRunRunbook = (id) => {
    console.log(`Running runbook ${id}`)
    // In a real app, this would trigger the runbook execution
  }

  const activeRunbooks = runbooks.filter(r => r.status === 'active').length
  const totalExecutions = runbooks.reduce((sum, r) => sum + r.executions, 0)
  const avgSuccessRate = Math.round(runbooks.reduce((sum, r) => sum + r.successRate, 0) / runbooks.length)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Runbook Automation</h1>
          <p className="text-text/60 mt-1">Automate operational tasks and incident remediation</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <Button variant="secondary">Import Runbook</Button>
          <Button variant="primary">
            <PlusCircle className="w-4 h-4 mr-2" />
            Create Runbook
          </Button>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <PlayCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Active Runbooks</p>
              <p className="text-2xl font-bold text-text">{activeRunbooks}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Settings className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Total Executions</p>
              <p className="text-2xl font-bold text-text">{totalExecutions}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Success Rate</p>
              <p className="text-2xl font-bold text-text">{avgSuccessRate}%</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-orange-100 rounded-lg">
              <Clock className="w-6 h-6 text-orange-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Avg Exec Time</p>
              <p className="text-2xl font-bold text-text">3.2min</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-text/60" />
            {['all', 'active', 'draft', 'paused', 'automated', 'semi-automated'].map((filterOption) => (
              <button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`px-3 py-1 text-sm rounded-full transition-colors capitalize ${
                  filter === filterOption ? 'bg-primary text-white' : 'bg-gray-100 text-text hover:bg-gray-200'
                }`}
              >
                {filterOption.replace('-', ' ')}
              </button>
            ))}
          </div>
          
          <div className="relative">
            <Search className="w-4 h-4 text-text/40 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <Input
              type="text"
              placeholder="Search runbooks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full sm:w-64"
            />
          </div>
        </div>
      </Card>

      {/* Runbooks List */}
      <div className="space-y-4">
        {filteredRunbooks.map((runbook) => (
          <Card key={runbook.id} className="card-hover">
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
              <div className="flex items-start space-x-4 flex-1">
                <div className="p-3 bg-gray-100 rounded-lg">
                  <PlayCircle className="w-6 h-6 text-gray-600" />
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="text-lg font-semibold text-text">{runbook.name}</h3>
                    <span className="text-sm text-text/60">#{runbook.id}</span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className={`px-2 py-1 text-xs rounded-full border ${getStatusColor(runbook.status)}`}>
                      {runbook.status}
                    </span>
                    <span className={`px-2 py-1 text-xs rounded ${getAutomationColor(runbook.automationLevel)}`}>
                      {runbook.automationLevel.replace('-', ' ')}
                    </span>
                    <span className="px-2 py-1 text-xs rounded bg-blue-50 text-blue-600">
                      {runbook.category}
                    </span>
                    {runbook.tags.map((tag) => (
                      <span key={tag} className="px-2 py-1 text-xs rounded bg-gray-50 text-gray-600">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <p className="text-text/70 mb-3">{runbook.description}</p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm mb-4">
                    <div>
                      <p className="text-text/60">Trigger</p>
                      <p className="font-medium">{runbook.trigger}</p>
                    </div>
                    <div>
                      <p className="text-text/60">Last Run</p>
                      <p className="font-medium">{formatTimeAgo(runbook.lastRun)}</p>
                    </div>
                    <div>
                      <p className="text-text/60">Success Rate</p>
                      <p className="font-medium">{runbook.successRate}% ({runbook.executions} runs)</p>
                    </div>
                  </div>
                  
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm font-medium text-text mb-2">Automation Steps:</p>
                    <ol className="text-sm text-text/70 space-y-1">
                      {runbook.steps.slice(0, 3).map((step, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-primary mr-2">{index + 1}.</span>
                          {step}
                        </li>
                      ))}
                      {runbook.steps.length > 3 && (
                        <li className="text-text/50">
                          +{runbook.steps.length - 3} more steps...
                        </li>
                      )}
                    </ol>
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                <Button variant="secondary" size="sm">
                  View Details
                </Button>
                {runbook.status === 'active' ? (
                  <Button 
                    variant="primary" 
                    size="sm"
                    onClick={() => handleRunRunbook(runbook.id)}
                  >
                    <PlayCircle className="w-4 h-4 mr-1" />
                    Run Now
                  </Button>
                ) : (
                  <Button variant="ghost" size="sm">
                    Edit
                  </Button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
      
      {filteredRunbooks.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <PlayCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text mb-2">No runbooks found</h3>
            <p className="text-text/60">Try adjusting your filters or search terms.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

export default RunbookAutomation