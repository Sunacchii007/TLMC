'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Leaders() {
  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div 
            className="rounded-xl overflow-hidden shadow-lg"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative w-full h-96 md:h-[500px]">
              <Image
                src="/leader-portrait.svg"
                alt="Dr. Amina El-Khatib"
                fill
                className="object-cover"
              />
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-3xl md:text-4xl font-serif font-bold text-primary-dark mb-4">
              Meet the faculty
            </h3>
            <h4 className="text-2xl md:text-3xl font-serif font-semibold text-gray-800 mb-4">
              Dr. Amina El-Khatib
            </h4>
            <p className="text-lg text-gray-700 leading-relaxed mb-8">
              Board advisor and executive coach with 20+ years guiding FTSE-100 CEOs, family offices, and sovereign wealth leaders. Specializes in strategy facilitation, succession, and culture change.
            </p>
            <a 
              href="#pricing" 
              className="btn-gold-primary inline-block font-medium py-3 px-8 rounded-lg"
            >
              View leadership engagements
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
