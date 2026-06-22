'use client'

import Link from 'next/link'

export default function CTASection() {
  return (
    <section className="relative bg-[#080808] py-28 md:py-36 px-6 md:px-14 overflow-hidden" id="contact">

      {/* Background glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[600px] h-[400px] rounded-full bg-[#d42b2b] opacity-[0.04] blur-[100px]" />
      </div>

      <div className="max-w-[1400px] mx-auto">
        <div
          className="relative rounded-3xl border border-white/8 bg-[#0c0c0c] overflow-hidden px-10 py-16 md:px-20 md:py-24 flex flex-col md:flex-row items-start md:items-end justify-between gap-10"
        >
          {/* Red accent line */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#d42b2b] to-transparent opacity-60" />

          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d42b2b]/30 bg-[#d42b2b]/10 px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d42b2b] animate-pulse" />
              <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-[#d42b2b]/80">Ready to Start</span>
            </div>
            <h2 className="font-bold leading-tight text-white mb-4" style={{ fontSize: 'clamp(30px, 4vw, 56px)' }}>
              Start transforming<br />
              your workshop today.
            </h2>
            <p className="text-white/40 font-light max-w-[380px] leading-relaxed" style={{ fontSize: 15 }}>
              Join thousands of workshops already running on EPCore. No setup fees, cancel anytime.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-shrink-0">
            <Link
              href="#signup"
              className="inline-flex items-center gap-2.5 rounded-full text-white font-semibold tracking-wide transition-all duration-200 hover:scale-[1.03] active:scale-[0.97] hover:bg-[#b82424]"
              style={{ background: '#d42b2b', padding: '14px 28px', fontSize: 14 }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white/70 flex-shrink-0" />
              GET STARTED FREE
            </Link>
            <Link
              href="#demo"
              className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm text-white/70 hover:text-white hover:bg-white/10 font-medium transition-all duration-200"
              style={{ padding: '14px 24px', fontSize: 14 }}
            >
              Book a Demo
            </Link>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-white/6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-white/25 text-[13px]">
            © 2026 EPCore. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
              <Link key={item} href="#" className="text-white/25 hover:text-white/60 text-[13px] transition-colors duration-200">
                {item}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
