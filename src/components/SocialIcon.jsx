import React from 'react'

export default function SocialIcon({ children }) {
  return (
    <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center cursor-pointer hover:bg-gray-200 transition-colors">
      {children}
    </div>
  )
}
