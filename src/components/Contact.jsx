import { motion } from 'framer-motion'
import { FaEnvelope, FaMapMarkerAlt, FaPhone, FaWhatsapp } from 'react-icons/fa'

export default function Contact() {
  return (
    <section id="contact" className="bg-[#FFF8F0] px-4 py-20 md:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#E91E63]">Contact</p>
          <h2 className="mt-3 text-3xl font-semibold text-[#333333] md:text-5xl">
            Book your floral experience today
          </h2>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] bg-white p-6 shadow-[0_12px_45px_rgba(233,30,99,0.08)]"
          >
            <div className="space-y-5">
              <div className="flex items-start gap-4 rounded-2xl bg-[#FFF8F0] p-4">
                <FaPhone className="mt-1 text-[#E91E63]" />
                <div>
                  <p className="font-semibold text-[#333333]">Phone Number</p>
                  <a href="tel:+919714793038" className="text-sm text-[#555]">9714793038</a>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl bg-[#FFF8F0] p-4">
                <FaWhatsapp className="mt-1 text-[#E91E63]" />
                <div>
                  <p className="font-semibold text-[#333333]">WhatsApp</p>
                  <a href="https://wa.me/919714793038" target="_blank" rel="noreferrer" className="text-sm text-[#555]">Chat with us instantly</a>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl bg-[#FFF8F0] p-4">
                <FaEnvelope className="mt-1 text-[#E91E63]" />
                <div>
                  <p className="font-semibold text-[#333333]">Email</p>
                  <a href="mailto:yrami0269@gmail.com" className="text-sm text-[#555]">yrami0269@gmail.com</a>
                </div>
              </div>
              <div className="flex items-start gap-4 rounded-2xl bg-[#FFF8F0] p-4">
                <FaMapMarkerAlt className="mt-1 text-[#E91E63]" />
                <div>
                  <p className="font-semibold text-[#333333]">Address</p>
                  <p className="text-sm text-[#555]">B/23, Sarvoday Society-1, Patdiya Hanuman Road, Padra-39140, Vadodara</p>
                </div>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-[28px]">
              <iframe
                title="Dharmash Flower Arts Location"
                src="https://www.google.com/maps?q=B%2F23%2C%20Sarvoday%20Society-1%2C%20Patdiya%20Hanuman%20Road%2C%20Padra-39140%2C%20Vadodara&z=14&output=embed"
                className="h-72 w-full border-0"
                loading="lazy"
              />
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] bg-white p-6 shadow-[0_12px_45px_rgba(233,30,99,0.08)]"
          >
            <div className="grid gap-5 md:grid-cols-2">
              <label className="grid gap-2 text-sm text-[#333333]">
                Name
                <input type="text" className="rounded-2xl border border-[#E91E63]/20 bg-[#FFF8F0] px-4 py-3 outline-none ring-0 transition focus:border-[#E91E63]" placeholder="Your name" />
              </label>
              <label className="grid gap-2 text-sm text-[#333333]">
                Phone
                <input type="tel" className="rounded-2xl border border-[#E91E63]/20 bg-[#FFF8F0] px-4 py-3 outline-none ring-0 transition focus:border-[#E91E63]" placeholder="Your phone" />
              </label>
              <label className="grid gap-2 text-sm text-[#333333]">
                Event Type
                <input type="text" className="rounded-2xl border border-[#E91E63]/20 bg-[#FFF8F0] px-4 py-3 outline-none ring-0 transition focus:border-[#E91E63]" placeholder="Wedding / Birthday" />
              </label>
              <label className="grid gap-2 text-sm text-[#333333]">
                Date
                <input type="date" className="rounded-2xl border border-[#E91E63]/20 bg-[#FFF8F0] px-4 py-3 outline-none ring-0 transition focus:border-[#E91E63]" />
              </label>
            </div>
            <label className="mt-5 grid gap-2 text-sm text-[#333333]">
              Message
              <textarea rows="6" className="rounded-2xl border border-[#E91E63]/20 bg-[#FFF8F0] px-4 py-3 outline-none transition focus:border-[#E91E63]" placeholder="Tell us about your event" />
            </label>
            <button type="button" className="mt-6 inline-flex rounded-full bg-[#E91E63] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-pink-200 transition hover:scale-105">
              Send Inquiry
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}
