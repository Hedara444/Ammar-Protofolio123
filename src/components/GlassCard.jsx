import React from 'react'

const GlassCard = ({ children, className = '' }) => {
  return (
    <div className={`backdrop-blur-md bg-black/30 border border-white/10 rounded-xl shadow-2xl p-8 text-brand-white ${className}`}>
      {children}
    </div>
  )
}

export default GlassCard
