'use client'

const FEATURES = [
  {
    icon: '◈',
    title: 'OEM Parts Catalog',
    desc: 'Access millions of genuine OEM part numbers, prices, and availability for 200+ vehicle brands worldwide.',
    tag: 'Platform',
  },
  {
    icon: '⟳',
    title: 'Online Programming',
    desc: 'Remote ECU coding, key programming, and module configuration — done in minutes, not hours.',
    tag: 'Programming',
  },
  {
    icon: '◎',
    title: 'Wiring Diagrams',
    desc: 'Interactive wiring schematics for every system, updated continuously with the latest model data.',
    tag: 'Repair Data',
  },
  {
    icon: '⊕',
    title: 'Diagnostic Tools',
    desc: 'Professional-grade scanners and software from leading manufacturers — all supported in one interface.',
    tag: 'Diagnostics',
  },
  {
    icon: '◐',
    title: 'Real-Time Data',
    desc: 'Live feed of OEM updates, TSBs, and recall data to keep your workshop always ahead of the curve.',
    tag: 'Intelligence',
  },
  {
    icon: '⊞',
    title: 'Workshop Management',
    desc: 'Job tracking, customer records, and invoicing built right into the platform — no third-party tools needed.',
    tag: 'Management',
  },
]

export default function FeaturesSection() {
  return (
    <section className="relative bg-[#080808] py-28 md:py-36 px-6 md:px-14" id="services">

      {/* Section header */}
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/4 px-4 py-1.5 mb-6">
              <span className="text-[10px] font-medium tracking-[0.18em] uppercase text-white/50">What We Offer</span>
            </div>
            <h2 className="font-bold leading-tight text-white" style={{ fontSize: 'clamp(32px, 4vw, 58px)' }}>
              Everything your<br />
              <span className="text-white/30">workshop needs.</span>
            </h2>
          </div>
          <p className="text-white/40 font-light max-w-[300px] leading-relaxed md:text-right" style={{ fontSize: 15 }}>
            One subscription. Every tool. No compromises.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/6 rounded-3xl overflow-hidden border border-white/6">
          {FEATURES.map((feature, i) => (
            <div
              key={feature.title}
              className="bg-[#080808] p-8 flex flex-col gap-4 group hover:bg-[#0f0f0f] transition-colors duration-300 cursor-pointer"
            >
              {/* Icon + Tag row */}
              <div className="flex items-center justify-between">
                <span className="text-[#d42b2b] text-2xl leading-none">{feature.icon}</span>
                <span className="text-[10px] font-medium tracking-[0.16em] uppercase text-white/25 border border-white/10 rounded-full px-3 py-1">
                  {feature.tag}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-white font-semibold leading-tight group-hover:text-white/90 transition-colors" style={{ fontSize: 18 }}>
                {feature.title}
              </h3>

              {/* Desc */}
              <p className="text-white/35 font-light leading-relaxed flex-1" style={{ fontSize: 14 }}>
                {feature.desc}
              </p>

              {/* Learn more */}
              <div className="flex items-center gap-2 text-white/30 group-hover:text-[#d42b2b] transition-colors duration-300 mt-2">
                <span className="text-[12px] font-medium tracking-wide">Learn more</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:translate-x-1 transition-transform duration-200">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
