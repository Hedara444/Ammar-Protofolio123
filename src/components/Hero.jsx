import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const Hero = () => {
  const containerRef = useRef(null)
  const contentRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)
  const shipRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()

    // Initial animation
    tl.fromTo(containerRef.current,
      { clipPath: 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0% 0 0)', duration: 1.5, ease: 'power4.inOut' }
    )

    tl.fromTo(contentRef.current,
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, ease: 'back.out(1.7)' },
      "-=0.5"
    )

    tl.fromTo(titleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      "-=0.5"
    )

    tl.fromTo(subtitleRef.current,
      { x: -30, opacity: 0 },
      { x: 0, opacity: 1, duration: 0.8, ease: 'power2.out' },
      "-=0.6"
    )
    
    // Ship floating animation
    gsap.to(shipRef.current, {
      y: 15,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut'
    })

  }, [])

  return (
    <div className="relative h-screen w-full overflow-hidden bg-brand-black text-brand-white">
      {/* Background with Container Texture */}
      <div 
        ref={containerRef}
        className="absolute inset-0 bg-brand-red z-0"
        style={{
          backgroundImage: `
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 50px,
              rgba(0,0,0,0.2) 50px,
              rgba(0,0,0,0.2) 55px
            )
          `
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-brand-black/30 to-brand-black/60"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
        
        {/* Ship Element (Abstract) */}
        <div ref={shipRef} className="absolute top-1/4 right-[10%] opacity-20 md:opacity-40 hidden md:block pointer-events-none">
            <svg width="400" height="200" viewBox="0 0 400 200" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M40 120 L360 120 L320 180 H80 L40 120 Z" fill="#F9F9F9" />
                <rect x="100" y="60" width="60" height="60" fill="#F9F9F9" />
                <rect x="180" y="40" width="80" height="80" fill="#F9F9F9" />
                <rect x="280" y="70" width="40" height="50" fill="#F9F9F9" />
            </svg>
        </div>

        <div ref={contentRef} className="max-w-4xl w-full text-center">
          <div className="inline-block border-4 border-brand-white/20 bg-brand-black/60 backdrop-blur-md p-8 md:p-12 rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-500">
            <h1 ref={titleRef} className="text-5xl md:text-7xl lg:text-9xl font-bank-gothic font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-brand-white to-brand-gray mb-4 drop-shadow-lg">
              AMMAR
            </h1>
            <div className="h-1 w-24 bg-brand-red mx-auto mb-6"></div>
            <p ref={subtitleRef} className="text-xl md:text-3xl font-cairo font-light tracking-wide text-brand-white/90">
              AUTHORITY & PROFESSIONAL LUXURY
            </p>
            <p className="mt-4 text-brand-gray/80 font-cairo">
              Global Trading • Shipping • Logistics
            </p>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-brand-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
        </svg>
      </div>
    </div>
  )
}

export default Hero
