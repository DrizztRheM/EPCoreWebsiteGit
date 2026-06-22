'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Image from 'next/image'

interface ProductState {
  number: string
  category: string
  pill: string
  headline: string[]
  sub: string
  cta: string
  href: string
  image: string
  imageWidth: number
  imageHeight: number
}

const STATES: ProductState[] = [
  {
    number: '01',
    category: 'AUTOMOTIVE SOFTWARE ECOSYSTEM',
    pill: 'PLATFORM',
    headline: ['OEM Parts.', 'Wiring.', 'Repair Data.'],
    sub: 'Complete OEM data coverage for all major manufacturers in one unified platform.',
    cta: 'EXPLORE PLATFORM',
    href: '#platform',
    image: '/assets/category-01.jpeg',
    imageWidth: 1920,
    imageHeight: 1080,
  },
  {
    number: '02',
    category: 'ONLINE PROGRAMMING',
    pill: 'PROGRAMMING',
    headline: ['Remote.', 'Precise.', 'Workshop-Ready.'],
    sub: 'ECU coding and programming remotely — no need for expensive dealership tools.',
    cta: 'EXPLORE PROGRAMMING',
    href: '#programming',
    image: '/assets/category-02.jpeg',
    imageWidth: 1920,
    imageHeight: 1080,
  },
  {
    number: '03',
    category: 'DIAGNOSTIC TOOLS',
    pill: 'DIAGNOSTICS',
    headline: ['Connected.', 'Technical.', 'Professional.'],
    sub: 'Advanced diagnostic solutions that keep your workshop ahead of the curve.',
    cta: 'EXPLORE TOOLS',
    href: '#diagnostics',
    image: '/assets/category-03.jpeg',
    imageWidth: 1920,
    imageHeight: 1080,
  },
]

function ArrowRight({ size = 14 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  )
}

export default function ScrollProductSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeIdx, setActiveIdx] = useState(0)

  const handleScroll = useCallback(() => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const totalHeight = el.offsetHeight
    const vh = window.innerHeight
    const scrolled = Math.max(0, -rect.top)
    const scrollable = totalHeight - vh
    if (scrollable <= 0) return
    const progress = Math.min(1, scrolled / scrollable)
    const idx = Math.min(STATES.length - 1, Math.floor(progress * STATES.length))
    setActiveIdx(idx)
  }, [])

  useEffect(() => {
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [handleScroll])

  const active = STATES[activeIdx]

  return (
    <div ref={containerRef} style={{ height: `${STATES.length * 100}vh` }} id="platform">
      <div className="sticky top-0 h-screen w-full bg-[#080808] flex items-center justify-center px-4 py-4 md:px-6 md:py-6">

        {/* Card */}
        <div
          className="relative w-full overflow-hidden"
          style={{
            maxWidth: 1400,
            height: 'calc(100vh - 48px)',
            borderRadius: 28,
            background: '#101010',
          }}
        >
          {/* Images */}
          {STATES.map((state, i) => (
            <div
              key={state.number}
              className="absolute inset-0"
              style={{
                opacity: i === activeIdx ? 1 : 0,
                transform: i === activeIdx ? 'scale(1)' : 'scale(1.02)',
                transition: 'opacity 800ms cubic-bezier(0.25,0.46,0.45,0.94), transform 800ms cubic-bezier(0.25,0.46,0.45,0.94)',
                willChange: 'opacity, transform',
              }}
            >
              <Image
                src={state.image}
                alt={state.category}
                fill
                className="object-cover object-center"
                priority={i === 0}
                sizes="(max-width: 1400px) 100vw, 1400px"
                quality={90}
              />
              {/* Gradient overlay on image */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
            </div>
          ))}

          {/* Top bar */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between px-8 pt-7 pb-3 z-20">
            <div className="flex items-center gap-4">
              <span className="font-bold text-white tabular-nums" style={{ fontSize: 13 }}>
                {active.number}
              </span>
              <span className="text-white/50 font-medium tracking-[0.16em] uppercase" style={{ fontSize: 10 }}>
                {active.category}
              </span>
            </div>
            <a
              href={active.href}
              aria-label="Navigate to section"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition-colors duration-200"
            >
              <ArrowRight size={13} />
            </a>
          </div>

          {/* Bottom-left: Text content */}
          {STATES.map((state, i) => (
            <div
              key={`text-${state.number}`}
              className="absolute left-8 bottom-8 z-20 max-w-[480px]"
              style={{
                opacity: i === activeIdx ? 1 : 0,
                transform: i === activeIdx ? 'translateY(0)' : 'translateY(16px)',
                transition: 'opacity 600ms cubic-bezier(0.25,0.46,0.45,0.94), transform 600ms cubic-bezier(0.25,0.46,0.45,0.94)',
                willChange: 'opacity, transform',
                pointerEvents: i === activeIdx ? 'auto' : 'none',
              }}
            >
              {/* Pill */}
              <div className="inline-flex items-center rounded-full border border-white/20 bg-white/10 backdrop-blur-sm px-4 py-1.5 mb-5">
                <span className="text-white/80 font-medium tracking-widest uppercase" style={{ fontSize: 10 }}>
                  {state.pill}
                </span>
              </div>

              {/* Headline */}
              <div className="mb-3">
                {state.headline.map((line) => (
                  <p
                    key={line}
                    className="text-white font-bold leading-none"
                    style={{ fontSize: 'clamp(32px, 3.5vw, 54px)', lineHeight: 1.1 }}
                  >
                    {line}
                  </p>
                ))}
              </div>

              {/* Sub */}
              <p className="text-white/50 font-light mb-6 leading-relaxed" style={{ fontSize: 14 }}>
                {state.sub}
              </p>

              {/* CTA */}
              <a
                href={state.href}
                className="inline-flex items-center gap-2.5 rounded-full text-white font-semibold tracking-wide transition-all duration-200 hover:scale-[1.03] active:scale-[0.97]"
                style={{ background: '#d42b2b', padding: '12px 24px', fontSize: 13 }}
              >
                <span className="rounded-full bg-white/70 flex-shrink-0" style={{ width: 7, height: 7 }} />
                {state.cta}
              </a>
            </div>
          ))}

          {/* Bottom-right: features pill */}
          <div className="absolute right-8 bottom-8 z-20">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 backdrop-blur-sm hover:bg-white/15 transition-colors duration-200"
              style={{ padding: '10px 20px' }}
            >
              <span className="text-white/70 font-medium tracking-widest uppercase" style={{ fontSize: 10 }}>
                FEATURES
              </span>
              <span className="text-white/40 font-light" style={{ fontSize: 18 }}>×</span>
            </button>
          </div>

          {/* Right-edge: scroll progress dots */}
          <div className="absolute right-7 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-2.5">
            {STATES.map((_, i) => (
              <div
                key={i}
                className="rounded-full transition-all duration-400"
                style={{
                  width: 3,
                  height: i === activeIdx ? 30 : 10,
                  background: i === activeIdx ? '#d42b2b' : 'rgba(255,255,255,0.2)',
                  transition: 'height 400ms cubic-bezier(0.25,0.46,0.45,0.94), background 400ms ease',
                }}
              />
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
