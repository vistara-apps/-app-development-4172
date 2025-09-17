import React from 'react'

const Input = ({ 
  type = 'text', 
  className = '', 
  variant = 'default',
  ...props 
}) => {
  const baseClasses = 'block w-full border border-border rounded-md px-3 py-2 text-sm placeholder:text-text/50 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent'
  
  const variantClasses = {
    default: 'bg-surface',
    withLabel: 'bg-surface mt-1'
  }
  
  const classes = `${baseClasses} ${variantClasses[variant]} ${className}`
  
  return <input type={type} className={classes} {...props} />
}

export default Input