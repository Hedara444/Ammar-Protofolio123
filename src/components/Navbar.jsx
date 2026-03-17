import React, { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import LogoWhite from '../assets/Untitled-1-01.svg' // Assuming this is the white/light version
import LogoDark from '../assets/Untitled-1-02.svg' // Assuming this is the dark version

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [visible, setVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const location = useLocation()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ]

  const isActive = (path) => location.pathname === path

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      // Determine if scrolled (for styling changes)
      if (currentScrollY > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }

      // Determine visibility (hide on scroll down, show on scroll up)
      // Standard behavior: Scroll down -> hide, Scroll up -> show
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
         setVisible(false) 
      } else {
         setVisible(true)
      }

      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  // Navbar styles based on scroll state
  const navbarClasses = `fixed w-full z-50 transition-all duration-300 transform ${
    visible ? 'translate-y-0' : '-translate-y-full'
  } ${
    scrolled 
      ? 'bg-white/90 backdrop-blur-md text-brand-black shadow-md py-2' 
      : 'bg-transparent text-brand-white py-4'
  }`

  const linkClasses = (path) => `px-3 py-2 rounded-md text-sm font-medium transition-colors duration-300 ${
    isActive(path)
      ? 'text-brand-red font-bold'
      : scrolled 
        ? 'text-brand-black hover:text-brand-red' 
        : 'text-brand-black hover:text-brand-red'
  }`

  const logoSrc = scrolled ? LogoDark : LogoWhite

  return (
    <nav className={navbarClasses}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-full">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              <img src={logoSrc} alt="Ammar Logo" className={`w-auto transition-all duration-300 ${scrolled ? 'h-8' : 'h-10'}`} />
              <span className={`font-bank-gothic tracking-wider font-bold transition-all duration-300 ${scrolled ? 'text-xl' : 'text-2xl'}`}>
                AMMAR
              </span>
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={linkClasses(link.path)}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none ${scrolled ? 'text-brand-black hover:text-brand-red' : 'text-brand-white hover:text-brand-red'}`}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className={`md:hidden absolute w-full ${scrolled ? 'bg-white text-brand-black' : 'bg-brand-black text-brand-white'} border-b-2 border-brand-red`}>
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  isActive(link.path)
                    ? 'text-brand-red bg-opacity-10 bg-gray-500'
                    : 'hover:text-brand-red hover:bg-opacity-5 hover:bg-gray-500'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

export default Navbar
