import { motion } from 'framer-motion'
import { FaCheckCircle, FaDollarSign, FaLeaf, FaShieldAlt, FaUserTie } from 'react-icons/fa'

const reasons = [
  { title: 'Premium Flower Quality', icon: FaLeaf, text: 'Fresh, carefully selected blooms with a rich, luxurious finish.' },
  { title: 'Affordable Prices', icon: FaDollarSign, text: 'Beautiful decoration packages tailored to fit your budget.' },
  { title: 'Creative Designers', icon: FaUserTie, text: 'Unique floral concepts curated with inspiration and attention to detail.' },
  { title: 'Experienced Team', icon: FaShieldAlt, text: 'A reliable service team that delivers with elegance and confidence.' },
  { title: 'On Time Service', icon: FaCheckCircle, text: 'Prompt support and smooth execution for every planned event.' },
  { title: 'Customer Satisfaction', icon: FaCheckCircle, text: 'Dedicated care and service ensures a polished, joyful experience.' },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-[#FFF8F0] px-4 py-20 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E91E63]">
            Why Choose Us
          </p>
          <h2 className="mt-3 text-3xl font-semibold text-[#333333] md:text-5xl">
            Floral luxury, designed to make every moment unforgettable
          </h2>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon
            return (
              <motion.article
                key={reason.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.05, duration: 0.5 }}
                whileHover={{ scale: 1.03 }}
                className="rounded-[28px] border border-[#E91E63]/10 bg-white p-6 shadow-[0_12px_45px_rgba(233,30,99,0.08)]"
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFF1F6] text-[#E91E63]">
                  <Icon className="text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-[#333333]">{reason.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#555]">{reason.text}</p>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
