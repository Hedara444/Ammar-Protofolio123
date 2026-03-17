import React, { useEffect, useRef } from 'react'
import Hero from '../components/Hero'
import Container from '../components/Container'
import GlassCard from '../components/GlassCard'
import ScrollStory from '../components/ScrollStory'
import WaveContainers from '../components/WaveContainers'
import Seo from '../components/Seo'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Globe, TrendingUp, ShieldCheck } from 'lucide-react'
import CruiserShip from '../assets/cruiser-ship.webp'

gsap.registerPlugin(ScrollTrigger)

const Home = () => {
  const pageRef = useRef(null)
  const sectionsRef = useRef([])
  const shipRef = useRef(null)

  useEffect(() => {
    // Page Background Color Animation
    gsap.to(pageRef.current, {
      backgroundColor: '#DDDDDD', // brand-gray
      scrollTrigger: {
        trigger: pageRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
      }
    })

    sectionsRef.current.forEach((el, index) => {
      gsap.fromTo(el, 
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      )
    })

    // Parallax effect for the ship image
    if (shipRef.current) {
      gsap.to(shipRef.current, {
        yPercent: 20, // Move down slightly as we scroll
        ease: 'none',
        scrollTrigger: {
          trigger: shipRef.current.parentElement,
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      })
    }

  }, [])

  const addToRefs = (el) => {
    if (el && !sectionsRef.current.includes(el)) {
      sectionsRef.current.push(el)
    }
  }

  return (
    <div ref={pageRef} className="bg-brand-black min-h-screen pb-20 transition-colors duration-500">
      <Seo
        title="Home"
        description="Ammar Abdulky portfolio for general trading, shipping, and logistics. Professional trading solutions built to satisfy customers."
        keywords={[
          'Ammar Trading',
          'General Trading Company',
          'Shipping Containers',
          'Logistics Solutions',
          'Supply Chain Management',
          'Global Shipping',
        ]}
        path="/"
      />
      
      {/* Visual Identity / Ship Section (New Hero) */}
      <section className="relative w-full h-screen overflow-hidden">
        <div className="absolute inset-0">
          <img 
            ref={shipRef}
            src={CruiserShip} 
            alt="Ammar Logistics Cruiser Ship" 
            className="w-full h-[120%] object-cover opacity-80"
            loading="eager" // Load immediately since it's above the fold
          />
          <div className="absolute inset-0 bg-gradient-to-r from-brand-black via-transparent to-brand-black/30"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-transparent to-transparent"></div>
        </div>
        
        <div className="absolute inset-0 flex items-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
           <div className="grid grid-cols-1 md:grid-cols-2 w-full h-full">
             <div className="md:pr-10 flex flex-col justify-center">
               <GlassCard className="transform hover:scale-105 transition-transform duration-500 relative z-20">
                 <h1 className="text-4xl md:text-6xl font-bank-gothic font-bold text-white mb-6 tracking-wide leading-tight">
                   AMMAR <span className="text-brand-red">TRADING</span>
                 </h1>
                 <p className="text-lg md:text-xl font-cairo text-brand-white/90 mb-8 leading-relaxed">
                   We navigate the complexities of global commerce with the precision of a cruiser and the reliability of steel. 
                   Our mission is to bridge markets through bold expansion and unwavering stability.
                 </p>
                 <div className="flex gap-4">
                   <Link to="/services" className="px-8 py-3 bg-brand-red text-white font-bold rounded hover:bg-red-700 transition-all shadow-lg flex items-center gap-2 group">
                     Explore Services <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                   </Link>
                   <Link to="/contact" className="px-8 py-3 bg-white/10 backdrop-blur-sm border border-white/30 text-white font-bold rounded hover:bg-white/20 transition-all shadow-lg">
                     Contact Us
                   </Link>
                 </div>
               </GlassCard>
             </div>
             
             {/* Right Side Content with Wave Animations */}
             <div className="hidden md:flex flex-col justify-end items-end text-right pb-20 relative h-full">
                <WaveContainers />
                <div className="text-brand-white/60 font-bank-gothic text-xl tracking-widest rotate-90 origin-bottom-right translate-x-10 z-20 absolute bottom-20 right-0">
                  EST. 2024 • GLOBAL LOGISTICS
                </div>
             </div>
           </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce z-10">
          <svg className="w-6 h-6 text-brand-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
          </svg>
        </div>
      </section>

      {/* Original Hero (Repurposed as Concept Section) */}
      <div className="relative ">
        <ScrollStory />
      </div>
      
      {/* Intro Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div ref={addToRefs} className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-4xl font-bank-gothic font-bold text-brand-black mix-blend-difference text-white">
              Global Trade, <span className="text-brand-red">Redefined</span>
            </h2>
            <div className="h-1 w-20 bg-brand-red"></div>
            <p className="text-lg text-gray-800 font-cairo leading-relaxed font-medium">
              We provide energetic and bold expansion in the dynamic world of global trade. 
              With a foundation of stability and authority, we deliver professional luxury in every transaction.
              Our approach combines modern efficiency with traditional reliability.
            </p>
            <Link to="/about" className="inline-flex items-center gap-2 px-8 py-3 bg-brand-black text-brand-white font-bold rounded hover:bg-brand-red transition-all duration-300 shadow-lg group">
              About Us <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="relative h-64 md:h-96 w-full">
            <Container color="brand-red" title="AMMAR-LOGISTICS" className="h-full w-full flex items-center justify-center transform rotate-2 hover:rotate-0 transition-transform duration-500 shadow-2xl">
               <Globe className="w-32 h-32 text-brand-white/20" />
               <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-bank-gothic text-4xl text-brand-white font-bold tracking-widest opacity-90">GLOBAL</span>
               </div>
            </Container>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={addToRefs} className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bank-gothic font-bold text-brand-black mb-4">Our Expertise</h2>
            <p className="max-w-2xl mx-auto text-gray-600 font-cairo">Delivering excellence across borders with precision and care.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div ref={addToRefs}>
              <Container color="brand-black" title="TRADING" className="h-full transform hover:-translate-y-2 transition-transform duration-300 shadow-xl">
                <Globe className="w-12 h-12 text-brand-red mb-4" />
                <h3 className="text-2xl font-bank-gothic font-bold mb-2">Global Trading</h3>
                <p className="text-gray-400 font-cairo mb-6">Connecting markets with seamless product trading solutions tailored to your needs.</p>
                <Link to="/services" className="text-brand-red hover:text-white font-bold inline-flex items-center gap-1 transition-colors">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </Container>
            </div>

            <div ref={addToRefs}>
              <Container color="brand-red" title="EXPANSION" className="h-full transform hover:-translate-y-2 transition-transform duration-300 shadow-xl">
                <TrendingUp className="w-12 h-12 text-brand-black mb-4" />
                <h3 className="text-2xl font-bank-gothic font-bold mb-2 text-brand-black">Market Expansion</h3>
                <p className="text-brand-black/80 font-cairo mb-6">Strategies to help your business grow and thrive in new international territories.</p>
                <Link to="/services" className="text-brand-black hover:text-white font-bold inline-flex items-center gap-1 transition-colors">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </Container>
            </div>

            <div ref={addToRefs}>
              <Container color="brand-black" title="QUALITY" className="h-full transform hover:-translate-y-2 transition-transform duration-300 shadow-xl">
                <ShieldCheck className="w-12 h-12 text-brand-red mb-4" />
                <h3 className="text-2xl font-bank-gothic font-bold mb-2">Quality Assurance</h3>
                <p className="text-gray-400 font-cairo mb-6">Ensuring the highest standards of quality and compliance for all traded goods.</p>
                <Link to="/services" className="text-brand-red hover:text-white font-bold inline-flex items-center gap-1 transition-colors">
                  Learn more <ArrowRight className="w-4 h-4" />
                </Link>
              </Container>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden mt-10">
        <div className="absolute inset-0 bg-brand-black z-0">
           <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(circle at center, #BF0000 1px, transparent 1px)', backgroundSize: '30px 30px'}}></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
          <h2 ref={addToRefs} className="text-4xl md:text-5xl font-bank-gothic font-bold text-brand-white mb-6">
            Ready to Expand Your Horizons?
          </h2>
          <p ref={addToRefs} className="text-xl text-gray-400 font-cairo mb-10">
            Partner with us for reliable, efficient, and professional trading solutions.
          </p>
          <div ref={addToRefs}>
            <Link to="/contact" className="px-10 py-4 bg-brand-red text-white font-bold rounded-lg hover:bg-red-700 transition-all shadow-[0_0_20px_rgba(191,0,0,0.5)] hover:shadow-[0_0_30px_rgba(191,0,0,0.7)]">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
