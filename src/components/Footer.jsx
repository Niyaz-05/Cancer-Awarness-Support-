import React from 'react'

/**
 * Footer Component
 * Displays site footer with copyright information
 */
const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <svg className="w-6 h-6 text-purple-400" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
            </svg>
            <h3 className="text-xl font-bold">Cancer Awareness & Support</h3>
          </div>
          <p className="text-purple-200 text-sm italic mb-6">
            Together we fight. Together we heal.
          </p>
        </div>
        <div className="border-t border-purple-800 pt-8 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Cancer Awareness & Support. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Making a difference, one step at a time.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

