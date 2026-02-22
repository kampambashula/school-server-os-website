import Link from 'next/link'

const footerLinks = [
  {
    heading: 'Product',
    links: ['Features', 'Device Specs', 'Pricing', 'Roadmap'],
  },
  {
    heading: 'Resources',
    links: ['Documentation', 'Case Studies', 'Teacher Guide', 'Admin Manual'],
  },
  {
    heading: 'Company',
    links: ['About', 'Pilot Program', 'Partners', 'Contact'],
  },
]

export default function Footer() {
  return (
    <footer className="pt-12 pb-8 px-[5%] bg-[#0D1B2A]">
      <div className="max-w-[1200px] mx-auto">
        {/* Top row */}
        <div className="flex flex-wrap gap-10 justify-between pb-9 border-b border-white/8">
          {/* Brand */}
          <div className="max-w-[280px]">
            <Link
              href="/"
              className="flex items-center gap-2.5 no-underline mb-3.5"
            >
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center
                           font-sora font-extrabold text-white text-[0.8rem]"
                style={{
                  background: 'linear-gradient(135deg, #1CA7A6, #1A6EA0)',
                }}
              >
                S
              </div>
              <span className="font-sora font-bold text-white">School Server OS</span>
            </Link>
            <p className="text-sm leading-relaxed text-white/40">
              Empowering educators and students with offline-first digital infrastructure —
              built for the schools that need it most.
            </p>
          </div>

          {/* Link groups */}
          {footerLinks.map(({ heading, links }) => (
            <div key={heading}>
              <h4 className="font-sora font-bold uppercase tracking-widest text-white mb-4 text-[0.76rem]">
                {heading}
              </h4>
              <ul className="flex flex-col gap-2.5 list-none">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-sm no-underline text-white/45 hover:text-[#2ECECE] transition-colors"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-7">
          <p className="text-[0.82rem] text-white/30">
            © {new Date().getFullYear()} School Server OS. All rights reserved.
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Use', 'Open Source'].map((t) => (
              <Link
                key={t}
                href="#"
                className="text-[0.82rem] no-underline text-white/30 hover:text-[#2ECECE] transition-colors"
              >
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}