'use client';

import { motion } from 'framer-motion';

const testimonials = [
  { 
    name: 'CEO, Fortune 500 Technology Firm', 
    text: 'The program transformed our executive team\'s decision-making process. We saw measurable improvements in strategic alignment within 6 months.',
    role: 'Technology Executive'
  },
  { 
    name: 'Board Chair, Private Equity Firm', 
    text: 'Exceptional facilitation that helped our board navigate complex strategic decisions. The ROI was evident in our improved governance metrics.',
    role: 'Private Equity Leader'
  },
  { 
    name: 'Family Office Principal', 
    text: 'The private cohort experience provided invaluable peer learning. The program\'s structure and insights have been instrumental in our organizational transformation.',
    role: 'Family Office Executive'
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 md:py-28 bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-dark mb-12 text-center">
            Outcomes from the C-suite
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((t, i) => (
            <motion.blockquote 
              key={t.name} 
              className="p-8 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="mb-4">
                <svg className="w-8 h-8 opacity-30 icon-gold" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">"{t.text}"</p>
              <div>
                <cite className="block text-base font-semibold text-primary-dark not-italic">{t.name}</cite>
                <span className="text-sm text-gray-500 mt-1 block">{t.role}</span>
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
