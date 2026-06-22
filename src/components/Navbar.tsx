'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'

const NAV_LINKS = [
  { label: 'Platform', href: '#platform' },
  { label: 'Programming', href: '#programming' },
  { label: 'Diagnostics', href: '#diagnostics' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#080808]/90 backdrop-blur-xl border-b border-white/5'
          : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto max-w-[1440px] px-6 md:px-10 h-[68px] flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group flex-shrink-0">
          <div className="relative w-[120px] h-[22px]">
            <Image
              src="/assets/partslogo.png"
              alt="EPCore"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        {/* Center links — desktop */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-[13px] text-white/50 hover:text-white font-medium tracking-wide transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          <Link
            href="#login"
            className="hidden md:block text-[13px] text-white/50 hover:text-white font-medium transition-colors duration-200"
          >
            Log in
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 bg-white text-[#080808] text-[13px] font-semibold px-5 py-2.5 rounded-full hover:bg-white/90 transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
          >
            Get Started
          </Link>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-[5px] group"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? 'translate-y-[6.5px] rotate-45' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
            <span className={`block w-5 h-[1.5px] bg-white transition-all duration-300 ${menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''}`} />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-[400px]' : 'max-h-0'}`}>
        <div className="bg-[#080808]/95 backdrop-blur-xl border-t border-white/5 px-6 py-6 flex flex-col gap-5">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-[15px] text-white/60 hover:text-white font-medium transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-3 border-t border-white/8 flex flex-col gap-3">
            <Link href="#login" className="text-[15px] text-white/60 hover:text-white font-medium transition-colors duration-200">Log in</Link>
            <Link href="#contact" className="inline-flex items-center justify-center bg-white text-[#080808] text-[14px] font-semibold px-5 py-3 rounded-full">Get Started</Link>
          </div>
        </div>
      </div>
    </header>
  )
}
