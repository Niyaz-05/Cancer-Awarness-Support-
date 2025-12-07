import React from 'react'

/**
 * Hero Component
 * Displays the main hero section with banner, headline, and CTA button
 */
const Hero = () => {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact')
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="home" className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-700 via-pink-600 to-purple-800">
        {/* Animated overlay patterns */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 left-0 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute -bottom-8 left-1/2 w-96 h-96 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-2 h-2 bg-white rounded-full opacity-60 animate-pulse"></div>
      <div className="absolute top-40 right-20 w-3 h-3 bg-white rounded-full opacity-40 animate-pulse animation-delay-1000"></div>
      <div className="absolute bottom-32 left-1/4 w-2 h-2 bg-white rounded-full opacity-50 animate-pulse animation-delay-2000"></div>
      <div className="absolute bottom-20 right-1/3 w-3 h-3 bg-white rounded-full opacity-30 animate-pulse animation-delay-3000"></div>

      {/* Hero Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto py-20">
        {/* Ribbon Icon */}
        <div className="mb-8 flex justify-center">
          <div className="w-16 h-16 bg-white bg-opacity-20 rounded-full flex items-center justify-center backdrop-blur-sm">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight">
          <span className="block mb-2">Together We Fight.</span>
          <span className="block">Together We Heal.</span>
        </h1>
        
        <div className="max-w-3xl mx-auto mb-10 space-y-4">
          <p className="text-xl md:text-2xl text-white text-opacity-95 font-light leading-relaxed">
            Join us in raising awareness about cancer prevention, early detection, and support.
          </p>
          <p className="text-lg md:text-xl text-white text-opacity-90 font-light">
            Together, we can make a difference in the lives of those affected by cancer.
          </p>
          <p className="text-base md:text-lg text-white text-opacity-85 italic mt-6">
            Your support matters. Every step counts.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-12">
          <button
            onClick={scrollToContact}
            className="group bg-white text-purple-700 font-bold py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-110 shadow-2xl hover:shadow-white/50 text-lg"
          >
            <span className="flex items-center justify-center gap-2">
              Contact Us
              <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </span>
          </button>
          <a
            href="#quotes"
            className="group border-2 border-white text-white font-semibold py-4 px-10 rounded-full transition-all duration-300 transform hover:scale-110 hover:bg-white hover:bg-opacity-10 backdrop-blur-sm text-lg"
          >
            Get Inspired
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}

export default Hero

