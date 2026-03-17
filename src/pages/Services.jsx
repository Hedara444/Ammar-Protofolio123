import React, { useEffect, useRef } from 'react'
import Container from '../components/Container'
import Seo from '../components/Seo'
import gsap from 'gsap'
import { Package, Truck, Globe, BarChart3, Shield, Headphones } from 'lucide-react'

const Services = () => {
  const containerRef = useRef(null)

  useEffect(() => {
    const cards = containerRef.current.children
    
    gsap.fromTo(cards,
      { y: 100, opacity: 0 },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.15, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
        }
      }
    )
  }, [])

  const services = [
    {
      icon: <Globe className="w-10 h-10" />,
      title: "International Trading",
      desc: "Facilitating cross-border transactions with expertise in regulations and market dynamics.",
      color: "brand-black"
    },
    {
      icon: <Truck className="w-10 h-10" />,
      title: "Logistics Solutions",
      desc: "End-to-end shipping and logistics management ensuring timely delivery of your goods.",
      color: "brand-red"
    },
    {
      icon: <Package className="w-10 h-10" />,
      title: "Product Sourcing",
      desc: "Identifying and procuring high-quality products from trusted manufacturers worldwide.",
      color: "brand-black"
    },
    {
      icon: <BarChart3 className="w-10 h-10" />,
      title: "Market Analysis",
      desc: "In-depth market research to help you make informed decisions and identify opportunities.",
      color: "brand-red"
    },
    {
      icon: <Shield className="w-10 h-10" />,
      title: "Risk Management",
      desc: "Comprehensive strategies to mitigate risks associated with international trade.",
      color: "brand-black"
    },
    {
      icon: <Headphones className="w-10 h-10" />,
      title: "Consultancy",
      desc: "Expert advice on trade policies, tariffs, and expansion strategies.",
      color: "brand-red"
    }
  ]

  return (
    <div className="bg-brand-white min-h-screen pb-20">
      <Seo
        title="Services"
        description="Explore Ammar Abdulky services: general trading, shipping support, logistics solutions, market analysis, and trading consultancy."
        keywords={[
          'Services',
          'General Trading Services',
          'Shipping Services',
          'Logistics Services',
          'Market Analysis',
          'Product Sourcing',
          'Risk Management',
          'Trade Consultancy',
        ]}
        path="/services"
      />
      {/* Header */}
      <div className="bg-brand-black text-brand-white py-20 px-4 text-center mb-16 border-b-8 border-brand-red">
        <h1 className="text-5xl md:text-7xl font-bank-gothic font-bold mb-6 tracking-tighter">OUR SERVICES</h1>
        <p className="text-xl font-cairo text-gray-300 max-w-2xl mx-auto">
          Comprehensive trading solutions designed for the modern global economy.
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Container 
              key={index} 
              color={service.color} 
              title={`SVC-0${index + 1}`}
              className="h-full hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)] transition-all duration-300 transform hover:-translate-y-2"
            >
              <div className={`mb-6 p-4 rounded-full inline-block ${service.color === 'brand-red' ? 'bg-black/20 text-white' : 'bg-brand-red/10 text-brand-red'}`}>
                {service.icon}
              </div>
              <h3 className={`text-2xl font-bank-gothic font-bold mb-3 ${service.color === 'brand-red' ? 'text-white' : 'text-brand-black'}`}>
                {service.title}
              </h3>
              <p className={`font-cairo ${service.color === 'brand-red' ? 'text-white/80' : 'text-gray-600'}`}>
                {service.desc}
              </p>
            </Container>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Services
