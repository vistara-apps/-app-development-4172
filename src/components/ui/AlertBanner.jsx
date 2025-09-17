import React from 'react'
import { AlertTriangle, Info, CheckCircle, XCircle } from 'lucide-react'

const AlertBanner = ({ type = 'info', title, message, onDismiss, className = '' }) => {
  const getIcon = () => {
    switch (type) {
      case 'warning': return AlertTriangle
      case 'error': return XCircle
      case 'success': return CheckCircle
      default: return Info
    }
  }
  
  const getColors = () => {
    switch (type) {
      case 'warning': return 'bg-yellow-50 border-yellow-200 text-yellow-800'
      case 'error': return 'bg-red-50 border-red-200 text-red-800'
      case 'success': return 'bg-green-50 border-green-200 text-green-800'
      default: return 'bg-blue-50 border-blue-200 text-blue-800'
    }
  }
  
  const Icon = getIcon()
  const colorClasses = getColors()
  
  return (
    <div className={`rounded-lg border p-4 ${colorClasses} ${className}`}>
      <div className="flex items-start">
        <Icon className="w-5 h-5 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          {title && <h4 className="font-medium">{title}</h4>}
          {message && <p className={`${title ? 'mt-1' : ''} text-sm`}>{message}</p>}
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            className="ml-3 text-current hover:opacity-75 transition-opacity"
          >
            <XCircle className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  )
}

export default AlertBanner