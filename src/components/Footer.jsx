import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa'

const quickLinks = ['Services', 'Gallery', 'About', 'Contact']

export default function Footer() {
  return (
    <footer className="bg-[#333333] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 md:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-3 text-xl font-semibold">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-[#FFD54F]/40 bg-gradient-to-br from-[#FFD54F] to-[#E91E63] text-white">
                🌸
              </span>
              <span>Dharmash Flower Arts</span>
            </div>
            <p className="mt-4 max-w-md text-sm leading-7 text-white/80">
              Creating Beautiful Memories with Flowers.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm text-white/80">
              {quickLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="transition hover:text-[#FFD54F]">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Social Media</h3>
            <div className="mt-4 flex gap-3 text-lg">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" className="rounded-full bg-white/10 p-3 transition hover:bg-[#E91E63]">
                <FaInstagram />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" className="rounded-full bg-white/10 p-3 transition hover:bg-[#E91E63]">
                <FaFacebookF />
              </a>
              <a href="https://wa.me/919999999999" target="_blank" rel="noreferrer" className="rounded-full bg-white/10 p-3 transition hover:bg-[#E91E63]">
                <FaWhatsapp />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-sm text-white/70">
          © 2026 Dharmash Flower Arts. All Rights Reserved.
        </div>
      </div>
    </footer>
  )
}
