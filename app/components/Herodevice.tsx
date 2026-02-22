'use client'

export default function HeroDevice() {
  return (
    <div className="hidden lg:flex justify-center items-center relative">
      {/* Floating wrapper */}
      <div className="animate-float">
        <div className="relative w-[420px]">
          {/* Shadow below */}
          <div
            className="absolute -bottom-8 left-1/2 -translate-x-1/2 h-7"
            style={{
              width: 320,
              background: 'radial-gradient(ellipse, rgba(28,167,166,0.3) 0%, transparent 70%)',
              filter: 'blur(8px)',
              animation: 'float 6s ease-in-out infinite',
            }}
          />

          {/* Device body */}
          <div
            className="relative rounded-[20px] p-7 overflow-hidden shadow-device"
            style={{
              background: 'linear-gradient(145deg, #1e3a50, #0f2d42)',
              border: '1px solid rgba(28,167,166,0.25)',
            }}
          >
            {/* Top accent line */}
            <div
              className="absolute top-0 left-0 right-0 h-[2px]"
              style={{ background: 'linear-gradient(90deg, transparent, #1CA7A6, transparent)' }}
            />

            {/* Header row */}
            <div className="flex items-center justify-between mb-6">
              <span
                className="font-sora font-bold tracking-[0.12em] uppercase"
                style={{ fontSize: '0.72rem', color: '#2ECECE' }}
              >
                School Server OS
              </span>
              <div className="flex gap-1.5">
                {['#1CA7A6', 'rgba(28,167,166,0.4)', 'rgba(255,255,255,0.15)'].map((bg, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full animate-blink"
                    style={{ background: bg, animationDelay: `${i}s` }}
                  />
                ))}
              </div>
            </div>

            {/* Screen */}
            <div
              className="rounded-xl p-4 mb-5"
              style={{
                background: '#0a1929',
                border: '1px solid rgba(28,167,166,0.2)',
              }}
            >
              {/* Traffic lights */}
              <div className="flex gap-1.5 mb-3.5">
                {['#FF5F57', '#FFBE2E', '#28C840'].map((c) => (
                  <div key={c} className="w-2 h-2 rounded-full" style={{ background: c }} />
                ))}
              </div>
              {/* Content lines */}
              <div
                className="h-2.5 rounded mb-2.5"
                style={{
                  width: '70%',
                  background: 'linear-gradient(90deg, rgba(28,167,166,0.7), rgba(28,167,166,0.2))',
                }}
              />
              <div className="h-2 rounded mb-2" style={{ width: '90%', background: 'rgba(255,255,255,0.07)' }} />
              <div className="h-2 rounded mb-3" style={{ width: '55%', background: 'rgba(255,255,255,0.07)' }} />
              {/* Bar row */}
              <div className="flex gap-2 mt-3">
                {['LMS', 'LIBRARY', 'MEDIA'].map((label) => (
                  <div
                    key={label}
                    className="flex-1 h-11 rounded-lg flex items-center justify-center
                               font-sora font-bold tracking-wide"
                    style={{
                      fontSize: '0.58rem',
                      color: '#2ECECE',
                      background: 'rgba(28,167,166,0.12)',
                      border: '1px solid rgba(28,167,166,0.2)',
                    }}
                  >
                    {label}
                  </div>
                ))}
              </div>
            </div>

            {/* Ports */}
            <div className="flex items-center gap-2.5">
              {[28, 18, 18].map((w, i) => (
                <div
                  key={i}
                  className="h-2.5 rounded-sm"
                  style={{
                    width: w,
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                  }}
                />
              ))}
              <span className="ml-auto" style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>
                MK-1
              </span>
            </div>

            {/* Label badge */}
            <div
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap
                         text-white font-sora font-bold tracking-widest uppercase"
              style={{
                background: '#1CA7A6',
                fontSize: '0.62rem',
                padding: '4px 14px',
                borderRadius: 100,
              }}
            >
              School Server OS
            </div>
          </div>

          {/* Spec tags */}
          <div className="absolute top-1/2 -translate-y-1/2 -right-20 flex flex-col gap-3">
            {[
              { icon: '⚡', text: '15W Max' },
              { icon: '📶', text: 'Offline-First' },
              { icon: '🔒', text: 'Data Local' },
            ].map(({ icon, text }) => (
              <div
                key={text}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg whitespace-nowrap
                           text-[0.7rem] font-semibold text-white/70"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(28,167,166,0.25)',
                }}
              >
                <span className="text-teal-light">{icon}</span>
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}