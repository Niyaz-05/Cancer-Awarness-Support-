import React, { useState, useEffect } from 'react'

/**
 * QuoteSection Component
 * Fetches and displays inspirational quotes from quotable.io API
 */
const QuoteSection = () => {
  // Fallback inspirational quotes
  const fallbackQuotes = [
    {
      text: "Hope is being able to see that there is light despite all of the darkness.",
      author: "Desmond Tutu"
    },
    {
      text: "You never know how strong you are until being strong is your only choice.",
      author: "Bob Marley"
    },
    {
      text: "The human spirit is stronger than anything that can happen to it.",
      author: "C.C. Scott"
    },
    {
      text: "Strength does not come from physical capacity. It comes from an indomitable will.",
      author: "Mahatma Gandhi"
    },
    {
      text: "You have within you right now, everything you need to deal with whatever the world can throw at you.",
      author: "Brian Tracy"
    },
    {
      text: "The greatest healing therapy is friendship and love.",
      author: "Hubert H. Humphrey"
    },
    {
      text: "When you go through deep waters, I will be with you.",
      author: "Isaiah 43:2"
    },
    {
      text: "Courage is not the absence of fear, but action in spite of it.",
      author: "Mark Twain"
    }
  ]

  const [quote, setQuote] = useState({ text: '', author: '' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isFallback, setIsFallback] = useState(false)

  // Get a random fallback quote
  const getRandomFallbackQuote = () => {
    const randomIndex = Math.floor(Math.random() * fallbackQuotes.length)
    return fallbackQuotes[randomIndex]
  }

  // Fetch quote from API
  const fetchQuote = async (useFallback = false) => {
    setLoading(true)
    setError(null)
    
    if (useFallback) {
      // Use fallback quote immediately
      const fallbackQuote = getRandomFallbackQuote()
      setQuote(fallbackQuote)
      setIsFallback(true)
      setLoading(false)
      return
    }

    try {
      // Add timeout to prevent hanging
      const controller = new AbortController()
      const timeoutId = setTimeout(() => controller.abort(), 5000) // 5 second timeout

      const response = await fetch('https://api.quotable.io/random?tags=inspirational', {
        signal: controller.signal
      })
      
      clearTimeout(timeoutId)

      if (!response.ok) {
        throw new Error('Failed to fetch quote')
      }
      
      const data = await response.json()
      setQuote({
        text: data.content,
        author: data.author,
      })
      setIsFallback(false)
    } catch (err) {
      // If API fails, use fallback quote
      console.error('Error fetching quote:', err)
      const fallbackQuote = getRandomFallbackQuote()
      setQuote(fallbackQuote)
      setIsFallback(true)
      // Don't show error message, just use fallback silently
    } finally {
      setLoading(false)
    }
  }

  // Load quote on component mount
  useEffect(() => {
    fetchQuote()
  }, [])

  return (
    <section id="quotes" className="py-20 md:py-28 bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-6">
            <svg className="w-12 h-12 mx-auto text-purple-600 mb-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd" />
            </svg>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Inspiration for Today
          </h2>
          <p className="text-lg text-gray-600 mb-12">Find strength in words that uplift and inspire</p>

          <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 mb-8 relative overflow-hidden">
            {/* Decorative quote marks */}
            <div className="absolute top-4 left-4 text-purple-200 text-8xl font-serif leading-none">"</div>
            <div className="absolute bottom-4 right-4 text-purple-200 text-8xl font-serif leading-none">"</div>
            
            <div className="relative z-10">
              {loading ? (
                <div className="text-gray-600 flex items-center justify-center py-8">
                  <svg className="animate-spin h-8 w-8 text-purple-600 mr-3" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Loading inspiration...
                </div>
              ) : quote.text ? (
                <>
                  <blockquote className="text-xl md:text-2xl lg:text-3xl text-gray-800 mb-8 font-light leading-relaxed">
                    {quote.text}
                  </blockquote>
                  <p className="text-lg md:text-xl text-purple-600 font-semibold">
                    — {quote.author}
                  </p>
                  {isFallback && (
                    <p className="text-sm text-gray-400 mt-4 italic">
                      Showing a favorite quote
                    </p>
                  )}
                </>
              ) : (
                <div className="text-gray-600 py-8">
                  <p>Unable to load quote at this time.</p>
                  <button
                    onClick={() => fetchQuote(true)}
                    className="mt-4 text-purple-600 hover:text-purple-700 underline"
                  >
                    Show an inspirational quote instead
                  </button>
                </div>
              )}
            </div>
          </div>

          <button
            onClick={() => fetchQuote()}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-8 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Loading...' : 'Refresh Quote'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default QuoteSection

