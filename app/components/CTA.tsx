import Link from 'next/link'

export default function CTA() {
  return (
    <section id="cta" className="py-24 px-[5%] bg-white">
      <div className="max-w-[1200px] mx-auto">
        <div
          className="relative rounded-[28px] px-16 py-20 text-center overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #0B3C5D 0%, #155382 60%, #0D4A6F 100%)',
          }}
        >
          {/* Glow */}
          <div
            className="absolute pointer-events-none"
            style={{
              top: '-50%', right: '-10%',
              width: 500, height: 500,
              background: 'radial-gradient(circle, rgba(28,167,166,0.2) 0%, transparent 60%)',
            }}
          />
          <div
            className="absolute pointer-events-none"
            style={{
              bottom: '-30%', left: '-5%',
              width: 350, height: 350,
              background: 'radial-gradient(circle, rgba(28,167,166,0.1) 0%, transparent 60%)',
            }}
          />

          {/* Content */}
          <div className="relative z-10 fade-up">
            <div
              className="text-xs font-bold tracking-[0.12em] uppercase mb-4"
              style={{ color: '#2ECECE' }}
            >
              Get Started
            </div>
            <h2
              className="font-sora font-extrabold text-white leading-[1.15] mb-5"
              style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}
            >
              Ready to Digitize
              <br />
              <span style={{ color: '#2ECECE' }}>Your School?</span>
            </h2>
            <p
              className="leading-relaxed max-w-xl mx-auto mb-10"
              style={{ color: 'rgba(255,255,255,0.65)', fontSize: '1.05rem' }}
            >
              Join our pilot program and get a School Server OS device deployed in your school
              with full support, curriculum loading, and teacher training included — at no upfront cost.
            </p>

            <div className="flex flex-wrap gap-3.5 justify-center">
              <Link
                href="#contact"
                className="inline-block bg-teal hover:bg-teal-light text-white font-bold
                           px-9 py-4 rounded-xl transition-all hover:-translate-y-0.5 no-underline
                           shadow-teal hover:shadow-teal-lg text-base"
              >
                Request Pilot Program
              </Link>
              <Link
                href="#"
                className="inline-block text-white/80 hover:text-teal-light font-semibold
                           px-9 py-4 rounded-xl transition-all no-underline text-base"
                style={{ border: '1px solid rgba(255,255,255,0.25)' }}
              >
                Download Brochure
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}