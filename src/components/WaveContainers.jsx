import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const WaveContainers = () => {
  const containerRef = useRef(null)
  const wavesRef = useRef(null)
  const itemsRef = useRef([])

  useEffect(() => {
    // Wave Animation
    gsap.to(wavesRef.current, {
      backgroundPosition: '200% 0',
      duration: 20,
      repeat: -1,
      ease: 'linear'
    })

    // Items Animation (Right to Left, hooked to scroll)
    itemsRef.current.forEach((item, index) => {
      if (!item) return
      
      // Randomize initial positions slightly
      const yOffset = (index % 2 === 0 ? 1 : -1) * 20
      
      gsap.fromTo(item,
        { 
          x: '120%', 
          opacity: 0,
          y: yOffset
        },
        {
          x: '-120%', // Move across the container
          opacity: 1,
          y: -yOffset, // Slight vertical movement
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1 + (index * 0.2), // Staggered scrub speeds for depth
          }
        }
      )
    })
  }, [])

  const addToRefs = (el) => {
    if (el && !itemsRef.current.includes(el)) {
      itemsRef.current.push(el)
    }
  }

  return (
    <div ref={containerRef} className="absolute inset-0 z-0 overflow-hidden pointer-events-none hidden lg:block">
      
      {/* Wave Background Layer */}
      <div 
        ref={wavesRef}
        className="absolute bottom-0 left-0 right-0 h-64 opacity-20"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1440 320'%3E%3Cpath fill='%23F9F9F9' fill-opacity='1' d='M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,261.3C960,256,1056,224,1152,197.3C1248,171,1344,149,1392,138.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z'%3E%3C/path%3E%3C/svg%3E")`,
          backgroundSize: '50% 100%',
          backgroundRepeat: 'repeat-x'
        }}
      ></div>

      {/* Floating Container Items */}
      <div className="absolute inset-0 flex flex-col justify-end pb-20 pr-10">
        {/* Container 1 */}
        <div ref={addToRefs} className="absolute right-0 bottom-1/4 w-32 h-16 bg-brand-red/80 backdrop-blur-sm border border-white/20 rounded shadow-lg flex items-center justify-center transform rotate-3">
          <span className="text-white font-bank-gothic text-xs tracking-widest">AMMAR-01</span>
          <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-white/50"></div>
          <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-white/50"></div>
        </div>

        {/* Container 2 */}
        <div ref={addToRefs} className="absolute right-1/4 bottom-1/3 w-40 h-20 bg-brand-white/10 backdrop-blur-md border border-white/30 rounded shadow-xl flex items-center justify-center -rotate-2">
          <span className="text-white font-bank-gothic text-xs tracking-widest">LOGISTICS</span>
           <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 5px, rgba(255,255,255,0.1) 5px, rgba(255,255,255,0.1) 6px)'}}></div>
        </div>

        {/* Container 3 */}
        <div ref={addToRefs} className="absolute right-10 bottom-1/2 w-24 h-24 bg-brand-black/60 backdrop-blur-sm border border-brand-red/50 rounded shadow-lg flex items-center justify-center rotate-6">
           <div className="w-16 h-16 border-2 border-brand-red opacity-50 rounded-full flex items-center justify-center">
             <div className="w-2 h-2 bg-brand-red rounded-full"></div>
           </div>
        </div>

         {/* Container 4 */}
         <div ref={addToRefs} className="absolute right-1/3 bottom-20 w-48 h-12 bg-gray-800/80 backdrop-blur-sm border border-gray-600 rounded shadow-lg flex items-center justify-center">
          <span className="text-gray-400 font-mono text-[10px] tracking-widest">EXPEDITION-2024</span>
        </div>

      </div>
    </div>
  )
}

export default WaveContainers
