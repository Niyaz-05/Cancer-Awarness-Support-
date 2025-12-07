import React, { useState, useEffect } from 'react'

/**
 * Header Component
 * Displays the site navigation header
 */
const Header = () => {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 50
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white shadow-lg' : 'bg-transparent'
    }`}>
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className={`text-xl md:text-2xl font-bold transition-colors duration-300 ${
            scrolled ? 'text-purple-600' : 'text-white'
          }`}>
            <span className="flex items-center gap-2">
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
              </svg>
              Cancer Awareness & Support
            </span>
          </div>
          <div className="hidden md:flex space-x-8">
            <a 
              href="#home" 
              className={`font-medium transition-all duration-300 hover:scale-110 ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
            >
              Home
            </a>
            <a 
              href="#quotes" 
              className={`font-medium transition-all duration-300 hover:scale-110 ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
            >
              Inspiration
            </a>
            <a 
              href="#contact" 
              className={`font-medium transition-all duration-300 hover:scale-110 ${
                scrolled ? 'text-gray-700 hover:text-purple-600' : 'text-white hover:text-purple-200'
              }`}
            >
              Contact
            </a>
          </div>
          {/* Mobile menu button */}
          <button className={`md:hidden ${scrolled ? 'text-purple-600' : 'text-white'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  )
}

export default Header

