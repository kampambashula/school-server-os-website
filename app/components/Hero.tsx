import Link from 'next/link'
import HeroDevice from './Herodevice'

const stats = [
  { num: '15W',  label: 'Maximum Power Draw' },
  { num: '500+', label: 'Curriculum Resources' },
  { num: '100%', label: 'Fully Offline Operation' },
]

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex items-center overflow-hidden px-[6%] pt-28 pb-24"
      style={{ background: '#0B3C5D' }}
    >
      {/* Subtle grid texture */}
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* Ambient glows */}
      <div
        className="absolute pointer-events-none blur-3xl"
        style={{
          top: '-15%',
          right: '-8%',
          width: 700,
          height: 700,
          background:
            'radial-gradient(circle, rgba(28,167,166,0.18) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute pointer-events-none blur-2xl"
        style={{
          bottom: '-10%',
          left: '-5%',
          width: 500,
          height: 500,
          background:
            'radial-gradient(circle, rgba(21,83,130,0.35) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT CONTENT */}
        <div>

          {/* Badge */}
          <div
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full
                       text-teal-light text-[11px] font-semibold tracking-[0.18em]
                       uppercase mb-8"
            style={{
              background: 'rgba(28,167,166,0.12)',
              border: '1px solid rgba(28,167,166,0.35)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
            National Pilot Program Ready
          </div>

          {/* Headline */}
          <h1
            className="font-sora font-extrabold text-white leading-[1.05] mb-8"
            style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4rem)' }}
          >
            Sovereign Digital Infrastructure
            <br />
            <span className="text-teal-light">
              for Modern Schools
            </span>
          </h1>

          {/* Subtext */}
          <p
            className="text-white/70 leading-relaxed mb-12 max-w-[520px]"
            style={{ fontSize: '1.1rem' }}
          >
            A plug-and-play offline server delivering a complete learning
            ecosystem — LMS, digital library, and curriculum-aligned content —
            without internet dependency, recurring cloud fees, or complex setup.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="#device"
              className="inline-flex items-center gap-2 bg-teal hover:bg-teal-light
                         text-white font-semibold px-8 py-3.5 rounded-xl
                         transition-all duration-300 hover:-translate-y-1
                         shadow-teal hover:shadow-teal-lg no-underline"
            >
              Explore the Device
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>

            <Link
              href="#features"
              className="inline-flex items-center gap-2 text-white/80 hover:text-teal-light
                         font-semibold px-8 py-3.5 rounded-xl transition-all
                         no-underline"
              style={{ border: '1px solid rgba(255,255,255,0.25)' }}
            >
              View Capabilities
            </Link>
          </div>

          {/* PREMIUM STATS PANEL */}
          <div className="mt-20">
            <div
              className="grid grid-cols-1 sm:grid-cols-3 gap-6 p-8 rounded-2xl backdrop-blur-xl"
              style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.15)',
                boxShadow: '0 25px 50px rgba(0,0,0,0.35)',
              }}
            >
              {stats.map(({ num, label }) => (
                <div
                  key={label}
                  className="text-center transition-transform duration-300 hover:scale-105"
                >
                  <div
                    className="font-sora font-extrabold text-[2.5rem]"
                    style={{
                      color: '#1CA7A6',
                      textShadow: '0 0 18px rgba(28,167,166,0.5)',
                    }}
                  >
                    {num}
                  </div>
                  <div className="text-white/60 text-sm mt-3 tracking-wide">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* RIGHT SIDE DEVICE */}
        <div className="relative">
          <HeroDevice />
        </div>

      </div>
    </section>
  )
}