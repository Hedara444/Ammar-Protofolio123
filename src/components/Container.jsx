import React from 'react'

const Container = ({ children, className = '', color = 'brand-red', title }) => {
  // Define styles based on color prop
  const bgClass = color === 'brand-red' ? 'bg-brand-red' : 
                  color === 'brand-black' ? 'bg-brand-black' : 
                  color === 'brand-gray' ? 'bg-brand-gray' : 'bg-brand-red';
  
  const textClass = color === 'brand-black' ? 'text-brand-white' : 'text-brand-black';
  const borderClass = color === 'brand-black' ? 'border-brand-gray' : 'border-brand-black';

  return (
    <div className={`relative p-6 md:p-10 rounded-lg shadow-2xl ${bgClass} ${textClass} ${className} overflow-hidden group`}>
      {/* Container Corrugated Texture (Vertical Lines) */}
      <div className="absolute inset-0 pointer-events-none opacity-10" 
        style={{
          backgroundImage: `repeating-linear-gradient(
            90deg,
            transparent,
            transparent 20px,
            rgba(0,0,0,0.3) 20px,
            rgba(0,0,0,0.3) 24px
          )`
        }}
      ></div>

      {/* Container Corner Castings (Decorative) */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-white/30"></div>
      <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-white/30"></div>
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-white/30"></div>
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-white/30"></div>

      {/* Container ID / Label */}
      {title && (
        <div className="absolute top-4 right-4 bg-black/20 px-3 py-1 rounded text-xs font-mono tracking-widest border border-white/10 backdrop-blur-sm">
          {title.toUpperCase()}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

export default Container
