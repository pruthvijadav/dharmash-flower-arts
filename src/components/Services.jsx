import { motion } from 'framer-motion'
import { services } from '../data/services'

export default function Services() {
  return (
    <section id="services" className="bg-[#FFF8F0] px-4 py-20 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E91E63]">
            Our Services
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#333333] md:text-5xl">
            Premium floral experiences for every celebration
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.04 }}
                whileHover={{ scale: 1.03, y: -4 }}
                className="group overflow-hidden rounded-[28px] border border-[#E91E63]/10 bg-white p-5 shadow-[0_12px_50px_rgba(233,30,99,0.08)] transition"
              >
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF1F6] text-3xl text-[#E91E63] shadow-inner">
                  <Icon />
                </div>
                <h3 className="text-xl font-semibold text-[#333333]">{service.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#555]">{service.description}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
