import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Autoplay, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/pagination'
import { FaStar } from 'react-icons/fa'

const testimonials = [
  {
    name: 'Aarohi Sharma',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    review:
      'Dharmash Flower Arts transformed our wedding venue into a dreamy floral wonderland. Every detail felt luxurious and personal.',
  },
  {
    name: 'Rahul & Pooja',
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80',
    review:
      'The stage and mandap decoration were absolutely stunning. The team was professional, creative, and on time.',
  },
  {
    name: 'Neha Verma',
    photo: 'https://images.unsplash.com/photo-1488426862026-3ee34a7d66df?auto=format&fit=crop&w=300&q=80',
    review:
      'From hair flowers to the event entrance, everything looked elegant and premium. Highly recommended for special occasions.',
  },
]

export default function Testimonials() {
  return (
    <section className="bg-white px-4 py-20 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E91E63]">
            Testimonials
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#333333] md:text-5xl">
            Loved by our clients
          </h2>
        </motion.div>

        <Swiper
          modules={[Autoplay, Pagination]}
          slidesPerView={1}
          spaceBetween={20}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1280: { slidesPerView: 3 },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={item.name}>
              <motion.article
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08, duration: 0.5 }}
                className="rounded-[28px] bg-[#FFF8F0] p-6 shadow-[0_12px_45px_rgba(233,30,99,0.08)]"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.photo}
                    alt={item.name}
                    className="h-16 w-16 rounded-full object-cover"
                    loading="lazy"
                  />
                  <div>
                    <h3 className="text-lg font-semibold text-[#333333]">{item.name}</h3>
                    <div className="mt-1 flex gap-1 text-[#FFD54F]">
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <FaStar key={starIndex} />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-[#555]">“{item.review}”</p>
              </motion.article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  )
}
