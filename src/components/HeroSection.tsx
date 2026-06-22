'use client'

import { useEffect, useRef } from 'react'
import Link from 'next/link'

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => {})
    }
  }, [])

  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#080808]">

      {/* Background Video */}
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover opacity-50"
        src="/assets/hero-video.mp4"
        autoPlay
        muted
        loop
        playsInline
        poster="/assets/hero-poster.jpeg"
      />

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080808]/60 via-transparent to-[#080808]" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/50 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end pb-16 md:pb-20 px-6 md:px-14 max-w-[1440px] mx-auto">

        {/* Top badge */}
        <div className="mb-6">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm px-4 py-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#d42b2b] animate-pulse flex-shrink-0" />
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-white/70">
              Automotive Intelligence Platform
            </span>
          </div>
        </div>

        {/* Headline */}
        <h1 className="font-bold leading-[0.95] tracking-tight mb-8"
          style={{ fontSize: 'clamp(44px, 7vw, 108px)' }}
        >
          <span className="block text-white">The Platform</span>
          <span className="block text-white/30">Powering Modern</span>
          <span className="block text-white">Workshops.</span>
        </h1>

        {/* Sub + CTA row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6 sm:gap-12">
          <p className="text-white/50 font-light max-w-[340px] leading-relaxed" style={{ fontSize: 15 }}>
            OEM Parts. Wiring Diagrams. Online Programming. Diagnostic Tools — all in one ecosystem.
          </p>

          <div className="flex items-center gap-4 flex-shrink-0">
            <Link
              href="#platform"
              className="inline-flex items-center gap-2.5 rounded-full text-white font-semibold tracking-wide transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
              style={{ background: '#d42b2b', padding: '13px 26px', fontSize: 13 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0" />
              EXPLORE PLATFORM
            </Link>
            <Link
              href="#diagnostics"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white/80 hover:text-white hover:bg-white/10 font-medium tracking-wide transition-all duration-200"
              style={{ padding: '13px 22px', fontSize: 13 }}
            >
              See Products
            </Link>
          </div>
        </div>

        {/* Stats row */}
        <div className="flex items-center gap-8 mt-12 pt-8 border-t border-white/8">
          {[
            { value: '50K+', label: 'Vehicle Models' },
            { value: '200+', label: 'OEM Brands' },
            { value: '99.9%', label: 'Uptime' },
            { value: '24/7', label: 'Support' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col gap-0.5">
              <span className="text-white font-bold tabular-nums" style={{ fontSize: 22 }}>{stat.value}</span>
              <span className="text-white/40 font-medium" style={{ fontSize: 11 }}>{stat.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="absolute bottom-8 right-10 z-10 hidden md:flex flex-col items-center gap-2">
        <span className="text-white/30 text-[10px] tracking-[0.2em] uppercase rotate-90 mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/30 to-transparent" />
      </div>

    </section>
  )
}
