import './globals.css'
import Link from 'next/link'
import React from 'react'

export const metadata = {
  title: 'Beauty Salon',
  description: 'Best Beauty Salon Website',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="bg-pink-50 text-gray-900">
        <header className="bg-pink-100 p-4 shadow-md">
          <nav className="max-w-6xl mx-auto flex gap-6">
            <Link href="/" className="text-pink-700 font-medium">Home</Link>
            <Link href="/about" className="text-pink-700 font-medium">About</Link>
          </nav>
        </header>
        <main className="max-w-6xl mx-auto p-6">{children}</main>
      </body>
    </html>
  )
}
