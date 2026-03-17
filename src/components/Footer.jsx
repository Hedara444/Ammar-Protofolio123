import React from 'react'

const Footer = () => {
  return (
    <footer className="bg-brand-black text-brand-white py-8 border-t-4 border-brand-red mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="font-bank-gothic text-xl font-bold tracking-wider">AMMAR TRADING</span>
            <p className="text-sm text-gray-400 mt-2">Global Trading Solutions</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-brand-red transition-colors">
              LinkedIn
            </a>
            <a href="#" className="text-gray-400 hover:text-brand-red transition-colors">
              Contact
            </a>
          </div>
        </div>
        <div className="mt-8 text-center text-xs text-gray-500">
          &copy; {new Date().getFullYear()} Ammar General Trading. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
