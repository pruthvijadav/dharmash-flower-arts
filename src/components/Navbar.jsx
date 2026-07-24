import { FaWhatsapp } from 'react-icons/fa'

const links = [
  { label: 'Home', href: '#home' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Services', href: '#services' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/60 bg-[#FFF8F0]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6 lg:px-8">
        <a href="#home" className="flex items-center gap-3 text-lg font-semibold text-[#333333]">
          <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#E91E63]/30 bg-gradient-to-br from-[#FFD54F] to-[#E91E63] text-xl text-white shadow-lg shadow-pink-100">
            🌸
          </span>
          <span>Dharmash Flower Arts</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-[#333333] transition hover:text-[#E91E63]"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="https://wa.me/919714793038?text=Hello%20Dharmash%20Flower%20Arts%2C%20I%20would%20like%20to%20book%20a%20decor%20service."
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#E91E63] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-pink-200 transition hover:scale-105"
        >
          <FaWhatsapp className="text-base" />
          Book on WhatsApp
        </a>
      </nav>
    </header>
  )
}
