import React from 'react'

const Card = ({ children, className = '', variant = 'default', ...props }) => {
  const baseClasses = 'bg-surface rounded-lg border border-border shadow-sm p-6'
  
  const variantClasses = {
    default: '',
    elevated: 'shadow-md',
    outlined: 'border-2'
  }
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`
  
  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card