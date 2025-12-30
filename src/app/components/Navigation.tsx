'use client'

import { useState, useEffect } from 'react'

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
      scrolled ? 'bg-slate-950/95 backdrop-blur-md border-b border-slate-800' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
        <div className="text-xl sm:text-2xl font-bold tracking-tight">
          <span className="text-cyan-400">NEMONE</span>
          <span className="text-xs ml-2 text-slate-400">네모네</span>
        </div>
        <div className="hidden md:flex gap-8 text-sm">
          <a href="#about" className="hover:text-cyan-400 transition">About</a>
          <a href="#business" className="hover:text-cyan-400 transition">Business</a>
          <a href="#warang" className="hover:text-cyan-400 transition">Warang</a>
          <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
        </div>
      </div>
    </nav>
  )
}