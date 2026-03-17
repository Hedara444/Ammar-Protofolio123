import React, { useEffect, useRef } from 'react'
import Container from '../components/Container'
import Seo from '../components/Seo'
import gsap from 'gsap'
import { CheckCircle } from 'lucide-react'

const About = () => {
  const headerRef = useRef(null)
  const contentRef = useRef(null)
  const statsRef = useRef(null)

  useEffect(() => {
    const tl = gsap.timeline()
    
    tl.fromTo(headerRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power3.out' }
    )
    
    tl.fromTo(contentRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power2.out' },
      "-=0.5"
    )

    tl.fromTo(statsRef.current.children,
      { scale: 0.8, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'back.out(1.7)' },
      "-=0.3"
    )
  }, [])

  return (
    <div className="bg-brand-white min-h-screen pt-10 pb-20">
      <Seo
        title="About"
        description="Learn about Ammar Abdulky, a general trading company delivering professional trading solutions, shipping support, and customer satisfaction."
        keywords={[
          'About Ammar Abdulky',
          'Ammar Abudlky corporet',
          'Company Profile',
          'Mission and Vision',
          'Professional Luxury',
          'Reliable Trading',
        ]}
        path="/about"
      />
      {/* Header */}
      <div className="bg-brand-black text-brand-white py-16 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h1 ref={headerRef} className="text-5xl md:text-7xl font-bank-gothic font-bold tracking-widest text-brand-red mb-4">
            ABOUT US
          </h1>
          <p className="text-xl text-gray-300 font-cairo max-w-2xl mx-auto">
            Authority, Stability, and Bold Expansion in Global Trade.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={contentRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Main Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl font-bank-gothic font-bold text-brand-black mb-4 border-l-4 border-brand-red pl-4">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 font-cairo leading-relaxed">
                Founded with a vision to redefine global trading standards, Ammar Trading has grown into a symbol of authority and professional luxury. We specialize in connecting markets, ensuring that quality products reach their destinations with efficiency and reliability.
              </p>
            </div>
            
            <div>
              <h2 className="text-3xl font-bank-gothic font-bold text-brand-black mb-4 border-l-4 border-brand-red pl-4">
                Our Mission
              </h2>
              <p className="text-lg text-gray-600 font-cairo leading-relaxed">
                To provide energetic and bold expansion opportunities for our partners in the dynamic world of global trade. We aim to be the bridge that connects supply with demand, backed by a foundation of unwavering stability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {['Global Network', 'Premium Quality', 'Reliable Logistics', 'Expert Team'].map((item, index) => (
                <div key={index} className="flex items-center gap-2 p-3 bg-brand-gray/20 rounded border border-brand-gray/50">
                  <CheckCircle className="text-brand-red w-5 h-5" />
                  <span className="font-bold font-cairo text-brand-black">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual / Stats */}
          <div className="space-y-8">
            <Container color="brand-black" title="VISION" className="transform rotate-1 hover:rotate-0 transition-transform duration-500">
              <h3 className="text-2xl font-bank-gothic text-brand-white mb-4">Future Forward</h3>
              <p className="text-gray-400 font-cairo mb-6">
                We envision a world where trade barriers are minimized through professional excellence and modern logistics solutions. Our goal is to set the benchmark for luxury and reliability in the trading sector.
              </p>
              <div className="h-1 w-full bg-gradient-to-r from-brand-red to-transparent rounded"></div>
            </Container>

            <div ref={statsRef} className="grid grid-cols-2 gap-4">
              <div className="bg-brand-red p-6 rounded-lg text-center shadow-lg transform hover:-translate-y-1 transition-transform">
                <div className="text-4xl font-bank-gothic font-bold text-white mb-1">10+</div>
                <div className="text-xs font-cairo text-white/80 uppercase tracking-wider">Years Experience</div>
              </div>
              <div className="bg-brand-gray p-6 rounded-lg text-center shadow-lg transform hover:-translate-y-1 transition-transform">
                <div className="text-4xl font-bank-gothic font-bold text-brand-black mb-1">50+</div>
                <div className="text-xs font-cairo text-brand-black/70 uppercase tracking-wider">Global Partners</div>
              </div>
              <div className="bg-brand-black p-6 rounded-lg text-center shadow-lg transform hover:-translate-y-1 transition-transform col-span-2">
                <div className="text-4xl font-bank-gothic font-bold text-brand-red mb-1">100%</div>
                <div className="text-xs font-cairo text-gray-400 uppercase tracking-wider">Client Satisfaction</div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default About
