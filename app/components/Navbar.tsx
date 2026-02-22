'use client'
import Link from 'next/link'

const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Device',   href: '#device' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Contact',  href: '/contact' },
]

export default function Navbar() {
  return (
    <nav
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-[5%] h-[68px]"
      style={{
        background: 'rgba(11,60,93,0.97)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid rgba(28,167,166,0.2)',
      }}
    >
      {/* Logo */}
      <Link href="/" className="flex items-center gap-2.5 no-underline">
        <div
          className="w-[34px] h-[34px] rounded-lg flex items-center justify-center
                     text-white font-sora font-extrabold text-base"
          style={{ background: 'linear-gradient(135deg, #1CA7A6, #1A6EA0)' }}
        >
          S
        </div>
        <span className="font-sora font-bold text-[1.05rem] text-white">
          School Server <span className="text-teal-light">OS</span>
        </span>
      </Link>

      {/* Desktop nav links */}
      <ul className="hidden md:flex items-center gap-8 list-none">
        {navLinks.map(({ label, href }) => (
          <li key={label}>
            <Link
              href={href}
              className="text-white/70 hover:text-teal-light text-sm font-medium
                         tracking-wide transition-colors no-underline"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>

      {/* CTA button */}
      <Link
        href="#cta"
        className="bg-teal hover:bg-teal-light text-white text-sm font-semibold
                   px-5 py-2.5 rounded-lg transition-all hover:-translate-y-0.5 no-underline"
      >
        Request Pilot
      </Link>
    </nav>
  )
}