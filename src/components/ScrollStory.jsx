import React, { useLayoutEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Shield, TrendingUp, Anchor, Globe } from 'lucide-react'
import ShippingGlobe from './ShippingGlobe'

gsap.registerPlugin(ScrollTrigger)

const ScrollStory = () => {
  const containerRef = useRef(null)
  const wrapperRef = useRef(null)
  const globeFocusRef = useRef(0)

  useLayoutEffect(() => {
    const container = containerRef.current
    const wrapper = wrapperRef.current
    const sections = wrapper?.children
    if (!container || !sections?.length) return

    const existing = ScrollTrigger.getById('scroll-story')
    if (existing) existing.kill(true)

    const ctx = gsap.context(() => {
      const tween = gsap.to(sections, {
        xPercent: -100 * (sections.length - 1),
        ease: 'none',
        scrollTrigger: {
          id: 'scroll-story',
          trigger: container,
          pin: true,
          scrub: 1,
          snap: 1 / (sections.length - 1),
          anticipatePin: 1,
          invalidateOnRefresh: true,
          end: () => '+=' + container.offsetWidth * (sections.length - 1),
          onUpdate: (self) => {
            const totalSegments = sections.length - 1
            const start = (sections.length - 2) / totalSegments
            const local = (self.progress - start) / (1 - start)
            globeFocusRef.current = Math.min(1, Math.max(0, local))
          },
        },
      })

      return () => {
        tween.scrollTrigger?.kill(true)
        tween.kill()
      }
    }, container)

    requestAnimationFrame(() => ScrollTrigger.refresh())

    return () => {
      ctx.revert()
      ScrollTrigger.refresh()
    }
  }, [])

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      <div ref={wrapperRef} className="flex h-screen">
        
        {/* Panel 1: Authority & Stability */}
        <section className="shrink-0 w-screen h-screen flex flex-col items-center justify-center bg-brand-black text-brand-white p-8 border-r border-white/10 relative">
          <div className="absolute inset-0 opacity-10" 
            style={{
              backgroundImage: `repeating-linear-gradient(45deg, #333 0, #333 1px, transparent 0, transparent 50%)`,
              backgroundSize: '30px 30px'
            }}
          ></div>
          <div className="z-10 text-center max-w-4xl">
            <Shield className="w-24 h-24 text-brand-red mx-auto mb-8 animate-pulse" />
            <h2 className="text-6xl md:text-8xl font-bank-gothic font-bold mb-4 tracking-tighter">AUTHORITY</h2>
            <div className="h-1 w-32 bg-brand-red mx-auto mb-8"></div>
            <p className="text-2xl font-cairo text-gray-400 max-w-2xl mx-auto">
              Built on a foundation of professional luxury and unwavering stability. We define the standards of global trade.
            </p>
          </div>
        </section>

        {/* Panel 2: Energy & Expansion */}
        <section className="shrink-0 w-screen h-screen flex flex-col items-center justify-center bg-brand-red text-white p-8 relative">
           <div className="absolute inset-0 opacity-20" 
            style={{
              backgroundImage: `radial-gradient(circle at center, white 1px, transparent 1px)`,
              backgroundSize: '40px 40px'
            }}
          ></div>
          <div className="z-10 text-center max-w-4xl">
            <TrendingUp className="w-24 h-24 text-brand-black mx-auto mb-8" />
            <h2 className="text-6xl md:text-8xl font-bank-gothic font-bold mb-4 tracking-tighter text-brand-black">EXPANSION</h2>
            <div className="h-1 w-32 bg-brand-black mx-auto mb-8"></div>
            <p className="text-2xl font-cairo text-white/90 max-w-2xl mx-auto">
              Bold energy driving dynamic growth. We navigate the complexities of the global market with speed and precision.
            </p>
          </div>
        </section>

        {/* Panel 3: Modern Harmony */}
        <section className="shrink-0 w-screen h-screen flex flex-col items-center justify-center bg-brand-gray text-brand-black p-8 relative">
          <div className="absolute inset-0 opacity-5" 
            style={{
               backgroundImage: `linear-gradient(to right, #000 1px, transparent 1px), linear-gradient(to bottom, #000 1px, transparent 1px)`,
               backgroundSize: '50px 50px'
            }}
          ></div>
          <div className="z-10 text-center max-w-4xl">
            <Anchor className="w-24 h-24 text-brand-red mx-auto mb-8" />
            <h2 className="text-6xl md:text-8xl font-bank-gothic font-bold mb-4 tracking-tighter">HARMONY</h2>
            <div className="h-1 w-32 bg-brand-red mx-auto mb-8"></div>
            <p className="text-2xl font-cairo text-gray-700 max-w-2xl mx-auto">
              A balanced, neutral base enhancing visual harmony. We bring modern professionalism to every logistic challenge.
            </p>
          </div>
        </section>

        {/* Panel 4: Global Connectivity (Globe) */}
        <section className="shrink-0 w-screen h-screen flex flex-col md:flex-row items-center justify-center bg-brand-black text-brand-white p-8 relative overflow-hidden">
           <div className="w-full md:w-1/2 flex items-center justify-center h-1/2 md:h-full z-10 order-2 md:order-1">
              <div className="w-full h-full max-w-[620px] max-h-[620px] relative">
                <ShippingGlobe focusRef={globeFocusRef} />
              </div>
           </div>
           <div className="w-full md:w-1/2 flex flex-col justify-center p-8 z-10 order-1 md:order-2">
              <Globe className="w-16 h-16 text-brand-red mb-6" />
              <h2 className="text-5xl md:text-7xl font-bank-gothic font-bold mb-4 tracking-tighter">GLOBAL REACH</h2>
              <p className="text-xl font-cairo text-gray-400 mb-6 max-w-lg">
                From our roots to the world. We connect supply chains across continents, delivering excellence to every port of call.
              </p>
              <div className="text-xl font-mono text-brand-white tracking-widest ">
                Far , Is Not Too Far
              </div>
           </div>
        </section>

      </div>
    </div>
  )
}

export default ScrollStory
