'use client';

import { motion } from 'framer-motion';

export default function WhyChooseUs() {
  const items = [
    'Board facilitation that aligns strategy, risk, and execution',
    'Leadership scorecards that quantify executive performance',
    'Discreet advisory trusted by CEOs, founders, and boards',
  ]

  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="container">
        <motion.h2 
          className="text-4xl md:text-5xl font-serif font-bold text-primary-dark mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Why Leaders Choose Us
        </motion.h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {items.map((text, i) => (
            <motion.div 
              key={i} 
              className="flex items-start gap-4 p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="flex-shrink-0 mt-1">
                <svg className="w-6 h-6 icon-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed">{text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
