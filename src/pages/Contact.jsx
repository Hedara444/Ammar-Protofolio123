import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GlassCard from '../components/GlassCard'
import Seo from '../components/Seo'
import { Mail, Phone, MapPin, Clock } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const Contact = () => {
  const headerRef = useRef(null)
  const leftRef = useRef(null)
  const rightRef = useRef(null)
  const mapRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: -24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out' },
      )

      const blocks = [leftRef.current, rightRef.current, mapRef.current].filter(Boolean)
      blocks.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          },
        )
      })
    })

    return () => ctx.revert()
  }, [])

  return (
    <div className="bg-brand-white min-h-screen pt-24 pb-20">
      <Seo
        title="Contact"
        description="Contact Ammar Abdulky for general trading, shipping, and trading solutions. We focus on reliability and satisfy customers."
        keywords={[
          'Contact',
          'Contact Ammar Abdulky',
          'Shipping Support',
          'Trading Sloutions',
          'Customer Support',
          'Damascus Syria',
        ]}
        path="/contact"
      />
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={headerRef} className="mb-12">
          <h1 className="text-5xl md:text-7xl font-bank-gothic font-bold tracking-tight text-brand-black">
            CONTACT <span className="text-brand-red">US</span>
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-600 font-cairo max-w-2xl">
            Let’s build your next trade route together. Send a message and our team will respond quickly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <div ref={leftRef} className="order-2 lg:order-1">
            <div className="bg-brand-black rounded-2xl p-6 md:p-8 shadow-2xl border border-brand-red/20">
              <h2 className="text-2xl md:text-3xl font-bank-gothic text-brand-white mb-6">
                Send a Message
              </h2>
              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full name"
                    className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-brand-red"
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-brand-red"
                  />
                </div>
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-brand-red"
                />
                <textarea
                  rows={5}
                  placeholder="Message"
                  className="w-full rounded-lg bg-white/10 border border-white/20 px-4 py-3 text-white placeholder:text-white/50 focus:outline-none focus:border-brand-red resize-none"
                />
                <button
                  type="button"
                  className="w-full md:w-auto px-10 py-3 bg-brand-red text-white font-bold rounded-lg hover:bg-red-700 transition-colors shadow-lg"
                >
                  Send
                </button>
              </form>
            </div>
          </div>

          <div ref={rightRef} className="order-1 lg:order-2 space-y-6">
            <GlassCard className="bg-brand-black/70">
              <h2 className="text-2xl md:text-3xl font-bank-gothic mb-6">Contact Details</h2>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-red mt-1" />
                  <div>
                    <div className="font-bold font-cairo text-brand-white">Office (Syria)</div>
                    <div className="text-brand-white/70 font-cairo">Damascus, Syria (Mock Address)</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-brand-red mt-1" />
                  <div>
                    <div className="font-bold font-cairo text-brand-white">Email</div>
                    <div className="text-brand-white/70 font-cairo">hello@ammar-trading.example</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-brand-red mt-1" />
                  <div>
                    <div className="font-bold font-cairo text-brand-white">Phone</div>
                    <div className="text-brand-white/70 font-cairo">+963 00 000 0000</div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-brand-red mt-1" />
                  <div>
                    <div className="font-bold font-cairo text-brand-white">Working Hours</div>
                    <div className="text-brand-white/70 font-cairo">Sun–Thu, 9:00–17:00</div>
                  </div>
                </div>
              </div>
            </GlassCard>

            <div ref={mapRef} className="bg-brand-black rounded-2xl p-6 md:p-8 shadow-2xl border border-brand-red/20 overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl md:text-2xl font-bank-gothic text-brand-white">Supply Chain Hub</h3>
                <div className="text-xs font-mono text-brand-red tracking-widest">SYRIA</div>
              </div>
              <p className="text-brand-white/70 font-cairo mb-6">
                Dotted network routes highlight our regional presence and shipping connections.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact
