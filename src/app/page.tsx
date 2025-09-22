'use client'
import React from 'react'

const images = [
  '/bss.jpeg',
  '/buty.jpeg',
  '/pic.jpeg',
  '/saoln.jpeg',
  '/ssss.jpeg',
]

const HomePage: React.FC = () => {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold text-pink-700 mb-4">Stylish Beauty Salon</h1>
      <p className="text-pink-600 mb-8">Feel Beautiful, Be Confident,Be stylish,</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((src, index) => (
          <div key={index} className="rounded-lg overflow-hidden shadow-md">
            <img
              src={src}
              alt={`Salon image ${index + 1}`}
              className="w-full h-30 object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  )
}

export default HomePage
