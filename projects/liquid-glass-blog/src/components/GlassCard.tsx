import React from 'react'

interface GlassCardProps {
  children: React.ReactNode
  className?: string
  as?: React.ElementType
  hover?: boolean
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  as: Component = 'div',
  hover = true,
}) => {
  const hoverClasses = hover
    ? 'hover:shadow-2xl hover:scale-105'
    : ''

  return (
    <Component className={`glass-card ${hoverClasses} ${className}`}>
      {children}
    </Component>
  )
}
