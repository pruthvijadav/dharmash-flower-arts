import { motion } from 'framer-motion'
import { FaAward, FaHeart, FaLeaf, FaUsers } from 'react-icons/fa'

const highlights = [
  { title: 'Experience', description: '5+ Years crafting decorative floral stories', icon: FaAward },
  { title: 'Floral Decoration Specialists', description: 'Creative detailing for every moment', icon: FaLeaf },
  { title: 'Premium Flower Quality', description: 'Fresh, elegant blooms selected with care', icon: FaHeart },
  { title: 'Creative Team', description: 'A design-led team that personalizes every event', icon: FaUsers },
]

export default function About() {
  return (
    <section id="about" className="bg-white px-4 py-20 md:px-6 lg:px-8">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E91E63]">
            About Us
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#333333] md:text-5xl">
            Elegant floral artistry with a luxury touch
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#555]">
            Dharmash Flower Arts brings together premium blooms, thoughtful design, and heartfelt creativity to decorate celebrations that deserve lasting beauty. From intimate home décor to grand wedding stages, every project is crafted with inspiration and precision.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.title} className="rounded-3xl bg-[#FFF8F0] p-5 shadow-sm">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFD54F]/40 text-[#E91E63]">
                    <Icon />
                  </div>
                  <h3 className="font-semibold text-[#333333]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#555]">{item.description}</p>
                </div>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="rounded-[32px] bg-gradient-to-br from-[#E91E63] to-[#FFD54F] p-[1px] shadow-[0_18px_65px_rgba(233,30,99,0.18)]"
        >
          <div className="rounded-[31px] bg-[#FFF8F0] p-6 md:p-8">
            <div className="grid gap-6 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-5 text-center">
                <span className="block text-3xl font-semibold text-[#E91E63]">5+</span>
                <span className="text-sm text-[#555]">Years Experience</span>
              </div>
              <div className="rounded-2xl bg-white p-5 text-center">
                <span className="block text-3xl font-semibold text-[#E91E63]">1000+</span>
                <span className="text-sm text-[#555]">Events Completed</span>
              </div>
              <div className="rounded-2xl bg-white p-5 text-center">
                <span className="block text-3xl font-semibold text-[#E91E63]">100%</span>
                <span className="text-sm text-[#555]">Customer Satisfaction</span>
              </div>
            </div>
            <div className="mt-6 rounded-[24px] bg-[url('https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=900&q=80')] bg-cover bg-center p-10 text-center text-white">
              <div className="rounded-3xl bg-[#333333]/50 p-6 backdrop-blur-sm">
                <p className="text-sm uppercase tracking-[0.3em]">Luxury Floral Styling</p>
                <p className="mt-3 text-2xl font-semibold">Bringing artistry to every event</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
