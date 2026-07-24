import { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import 'yet-another-react-lightbox/styles.css'
import { galleryFilters, galleryItems } from '../data/gallery'

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('Wedding')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)

  const filteredItems = useMemo(() => {
    return galleryItems.filter((item) => item.category === activeFilter)
  }, [activeFilter])

  const slides = filteredItems.map((item) => ({ src: item.image, alt: item.title }))

  return (
    <section id="gallery" className="bg-white px-4 py-20 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-10 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E91E63]">Gallery</p>
          <h2 className="mt-3 text-3xl font-semibold text-[#333333] md:text-5xl">
            A showcase of floral elegance
          </h2>
        </motion.div>

        <div className="mb-8 flex flex-wrap justify-center gap-3">
          {galleryFilters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                activeFilter === filter
                  ? 'bg-[#E91E63] text-white'
                  : 'bg-[#FFF8F0] text-[#333333] hover:bg-[#FFD54F]'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="columns-1 gap-4 md:columns-2 lg:columns-3">
          {filteredItems.map((item, index) => (
            <motion.button
              key={item.title}
              type="button"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.04 }}
              onClick={() => {
                setActiveIndex(index)
                setLightboxOpen(true)
              }}
              className="group relative mb-4 block w-full overflow-hidden rounded-[24px] text-left"
            >
              <img
                src={item.image}
                alt={item.title}
                className="h-auto w-full object-cover transition duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#333333]/75 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
              <div className="absolute bottom-4 left-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-[#333333] opacity-0 transition group-hover:opacity-100">
                {item.title}
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        index={activeIndex}
        slides={slides}
        animation={{ zoom: 300 }}
      />
    </section>
  )
}
