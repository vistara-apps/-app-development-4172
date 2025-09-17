import React, { useState } from 'react'
import { AlertTriangle, Clock, CheckCircle, XCircle, Activity, Search, Filter } from 'lucide-react'
import Card from './ui/Card'
import Button from './ui/Button'
import Input from './ui/Input'
import AlertBanner from './ui/AlertBanner'

const IncidentTracking = () => {
  const [filter, setFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')

  const incidents = [
    {
      id: 'INC-001',
      title: 'RDS CPU utilization spike',
      description: 'Production database showing sustained high CPU usage above 90% for 20+ minutes',
      severity: 'high',
      status: 'investigating',
      createdAt: '2024-01-20T10:30:00Z',
      updatedAt: '2024-01-20T10:45:00Z',
      assignedTo: 'DevOps Team',
      rootCause: 'Investigating query performance issues',
      affectedServices: ['User API', 'Billing Service'],
      tags: ['database', 'performance', 'cpu'],
      timeline: [
        { time: '10:30', event: 'Alert triggered: RDS CPU > 90%', type: 'alert' },
        { time: '10:32', event: 'Incident created and assigned to DevOps', type: 'system' },
        { time: '10:35', event: 'Initial investigation started', type: 'action' },
        { time: '10:45', event: 'Identified slow query causing CPU spike', type: 'discovery' }
      ]
    },
    {
      id: 'INC-002',
      title: 'Lambda function timeout threshold exceeded',
      description: 'Image processing function exceeding 15s timeout limit causing user upload failures',
      severity: 'medium',
      status: 'resolved',
      createdAt: '2024-01-20T08:15:00Z',
      updatedAt: '2024-01-20T09:30:00Z',
      assignedTo: 'Backend Team',
      rootCause: 'Large image files causing processing timeouts',
      affectedServices: ['Image Upload API'],
      tags: ['lambda', 'timeout', 'image-processing'],
      resolution: 'Increased timeout to 30s and optimized image processing algorithm',
      timeline: [
        { time: '08:15', event: 'Alert triggered: Lambda timeout errors', type: 'alert' },
        { time: '08:20', event: 'Incident created', type: 'system' },
        { time: '08:25', event: 'Root cause identified: large image files', type: 'discovery' },
        { time: '09:00', event: 'Timeout increased and optimization deployed', type: 'action' },
        { time: '09:30', event: 'Incident resolved - monitoring normal', type: 'resolution' }
      ]
    },
    {
      id: 'INC-003',
      title: 'ELB health check failures',
      description: 'Load balancer reporting health check failures for 3 out of 5 EC2 instances',
      severity: 'high',
      status: 'resolved',
      createdAt: '2024-01-19T22:45:00Z',
      updatedAt: '2024-01-19T23:15:00Z',
      assignedTo: 'Infrastructure Team',
      rootCause: 'Auto Scaling Group scaling policy causing instance termination during deploy',
      affectedServices: ['Web Application', 'API Gateway'],
      tags: ['elb', 'health-check', 'auto-scaling'],
      resolution: 'Updated deployment strategy to use blue-green deployment',
      timeline: [
        { time: '22:45', event: 'Alert triggered: ELB health check failures', type: 'alert' },
        { time: '22:47', event: 'Incident created - high severity', type: 'system' },
        { time: '22:50', event: 'Investigation started', type: 'action' },
        { time: '23:00', event: 'Root cause: ASG terminating instances during deploy', type: 'discovery' },
        { time: '23:15', event: 'Blue-green deployment implemented', type: 'resolution' }
      ]
    },
    {
      id: 'INC-004',
      title: 'S3 bucket access denied errors',
      description: 'Application unable to access S3 bucket for file storage operations',
      severity: 'low',
      status: 'pending',
      createdAt: '2024-01-20T11:00:00Z',
      updatedAt: '2024-01-20T11:00:00Z',
      assignedTo: 'Security Team',
      rootCause: 'Under investigation',
      affectedServices: ['File Upload Service'],
      tags: ['s3', 'permissions', 'access-denied'],
      timeline: [
        { time: '11:00', event: 'Alert triggered: S3 access denied errors', type: 'alert' },
        { time: '11:02', event: 'Incident created and assigned', type: 'system' }
      ]
    }
  ]

  const filteredIncidents = incidents.filter(incident => {
    const matchesFilter = filter === 'all' || 
                         (filter === 'open' && ['investigating', 'pending'].includes(incident.status)) ||
                         (filter === 'resolved' && incident.status === 'resolved') ||
                         (filter === 'high' && incident.severity === 'high') ||
                         (filter === 'medium' && incident.severity === 'medium') ||
                         (filter === 'low' && incident.severity === 'low')
    
    const matchesSearch = incident.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         incident.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
    
    return matchesFilter && matchesSearch
  })

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'bg-red-100 text-red-700 border-red-200'
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-200'
      case 'low': return 'bg-green-100 text-green-700 border-green-200'
      default: return 'bg-gray-100 text-gray-700 border-gray-200'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved': return 'bg-green-100 text-green-700'
      case 'investigating': return 'bg-blue-100 text-blue-700'
      case 'pending': return 'bg-gray-100 text-gray-700'
      default: return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'resolved': return CheckCircle
      case 'investigating': return Activity
      case 'pending': return Clock
      default: return AlertTriangle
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

  const openIncidents = incidents.filter(i => ['investigating', 'pending'].includes(i.status)).length
  const highSeverityIncidents = incidents.filter(i => i.severity === 'high' && i.status !== 'resolved').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text">Incident Tracking</h1>
          <p className="text-text/60 mt-1">Monitor and resolve infrastructure incidents</p>
        </div>
        <div className="mt-4 sm:mt-0 flex items-center space-x-3">
          <Button variant="secondary">Export Report</Button>
          <Button variant="primary">Create Incident</Button>
        </div>
      </div>

      {/* Alert for High Severity */}
      {highSeverityIncidents > 0 && (
        <AlertBanner 
          type="warning"
          title="High Severity Incidents Active"
          message={`${highSeverityIncidents} high severity incident(s) require immediate attention.`}
        />
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-red-100 rounded-lg">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Open Incidents</p>
              <p className="text-2xl font-bold text-text">{openIncidents}</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-lg">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Avg Resolution Time</p>
              <p className="text-2xl font-bold text-text">45min</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-lg">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">Resolved This Week</p>
              <p className="text-2xl font-bold text-text">12</p>
            </div>
          </div>
        </Card>
        
        <Card>
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-lg">
              <Activity className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm text-text/60">MTTR Improvement</p>
              <p className="text-2xl font-bold text-text">-23%</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <div className="flex flex-wrap items-center gap-2">
            <Filter className="w-4 h-4 text-text/60" />
            {['all', 'open', 'resolved', 'high', 'medium', 'low'].map((filterOption) => (
              <button
                key={filterOption}
                onClick={() => setFilter(filterOption)}
                className={`px-3 py-1 text-sm rounded-full transition-colors capitalize ${
                  filter === filterOption ? 'bg-primary text-white' : 'bg-gray-100 text-text hover:bg-gray-200'
                }`}
              >
                {filterOption}
              </button>
            ))}
          </div>
          
          <div className="relative">
            <Search className="w-4 h-4 text-text/40 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <Input
              type="text"
              placeholder="Search incidents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full sm:w-64"
            />
          </div>
        </div>
      </Card>

      {/* Incidents List */}
      <div className="space-y-4">
        {filteredIncidents.map((incident) => {
          const StatusIcon = getStatusIcon(incident.status)
          
          return (
            <Card key={incident.id} className="card-hover">
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between space-y-4 lg:space-y-0">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="p-3 bg-gray-100 rounded-lg">
                    <StatusIcon className="w-6 h-6 text-gray-600" />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-2">
                      <h3 className="text-lg font-semibold text-text">{incident.title}</h3>
                      <span className="text-sm text-text/60">#{incident.id}</span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className={`px-2 py-1 text-xs rounded-full border ${getSeverityColor(incident.severity)}`}>
                        {incident.severity} severity
                      </span>
                      <span className={`px-2 py-1 text-xs rounded ${getStatusColor(incident.status)}`}>
                        {incident.status}
                      </span>
                      {incident.tags.map((tag) => (
                        <span key={tag} className="px-2 py-1 text-xs rounded bg-blue-50 text-blue-600">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <p className="text-text/70 mb-3">{incident.description}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <p className="text-text/60">Assigned To</p>
                        <p className="font-medium">{incident.assignedTo}</p>
                      </div>
                      <div>
                        <p className="text-text/60">Created</p>
                        <p className="font-medium">{formatTimeAgo(incident.createdAt)}</p>
                      </div>
                      <div>
                        <p className="text-text/60">Affected Services</p>
                        <p className="font-medium">{incident.affectedServices.join(', ')}</p>
                      </div>
                    </div>
                    
                    {incident.status === 'resolved' && incident.resolution && (
                      <div className="mt-3 p-3 bg-green-50 rounded-lg border border-green-200">
                        <p className="text-sm text-green-800">
                          <strong>Resolution:</strong> {incident.resolution}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                  <Button variant="secondary" size="sm">
                    View Timeline
                  </Button>
                  {incident.status !== 'resolved' && (
                    <Button variant="primary" size="sm">
                      Update Status
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>
      
      {filteredIncidents.length === 0 && (
        <Card>
          <div className="text-center py-8">
            <CheckCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-text mb-2">No incidents found</h3>
            <p className="text-text/60">Try adjusting your filters or search terms.</p>
          </div>
        </Card>
      )}
    </div>
  )
}

export default IncidentTracking