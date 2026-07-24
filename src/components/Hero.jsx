import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, EffectFade } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/autoplay'
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa'

const heroSlides = [
  {
    bg: 'https://images.unsplash.com/photo-1469371670807-013ccf25f16a?auto=format&fit=crop&w=1400&q=80',
    title: 'Dharmash Flower Arts',
    subtitle: 'Creating Beautiful Memories with Flowers',
    description:
      'We create unforgettable floral decorations for weddings, engagements, birthdays, car decorations, hair flower decorations, and all special occasions.',
  },
  {
    bg: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
    title: 'Luxury Wedding Styling',
    subtitle: 'Creating Beautiful Memories with Flowers',
    description:
      'Premium floral entryways, mandaps, stages, and guest experiences tailored for elegant celebrations.',
  },
  {
    bg: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1400&q=80',
    title: 'Signature Floral Moments',
    subtitle: 'Creating Beautiful Memories with Flowers',
    description:
      'From graceful bridal styling to intimate home celebrations, every arrangement is designed to feel unforgettable.',
  },
]

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#FFF8F0]">
      <Swiper
        modules={[Autoplay, EffectFade]}
        className="h-[calc(100vh-70px)] min-h-[640px]"
        autoplay={{ delay: 4500, disableOnInteraction: false }}
        effect="fade"
        speed={1200}
        loop
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div
              className="relative flex h-full items-center justify-center bg-cover bg-center"
              style={{ backgroundImage: `url(${slide.bg})` }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-[#333333]/80 via-[#333333]/50 to-[#E91E63]/20" />
              <div className="relative z-10 mx-auto max-w-7xl px-4 text-center text-white md:px-6 lg:px-8">
                <motion.span
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7 }}
                  className="mb-4 inline-flex rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em]"
                >
                  Premium Floral Decor
                </motion.span>
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.8 }}
                  className="mx-auto max-w-4xl text-4xl font-semibold leading-tight md:text-6xl"
                >
                  {slide.title}
                </motion.h1>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25, duration: 0.8 }}
                  className="mx-auto mt-4 max-w-3xl text-lg text-[#FFF8F0] md:text-2xl"
                >
                  {slide.subtitle}
                </motion.p>
                <motion.p
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.35, duration: 0.8 }}
                  className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/90 md:text-base"
                >
                  {slide.description}
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45, duration: 0.8 }}
                  className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
                >
                  <a
                    href="#gallery"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FFD54F] px-6 py-3 text-sm font-semibold text-[#333333] transition hover:scale-105"
                  >
                    View Gallery
                    <FaArrowRight className="text-xs" />
                  </a>
                  <a
                    href="https://wa.me/919714793038?text=Hello%20Dharmash%20Flower%20Arts%2C%20I%20would%20like%20to%20book%20a%20decor%20service."
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:scale-105"
                  >
                    <FaWhatsapp />
                    Book on WhatsApp
                  </a>
                </motion.div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
