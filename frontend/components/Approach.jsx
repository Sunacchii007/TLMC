'use client';

import { motion } from 'framer-motion';

const approaches = [
  {
    title: 'Curated Business Knowledge',
    description: 'Research-backed insights from top leaders, directors, and industry experts. We investigate and gather intelligence from the most valuable business sources to keep you ahead.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    )
  },
  {
    title: 'Expert-Led Development',
    description: 'Learn from the best: top business leaders, strategic management experts, and researchers in business development, marketing, IT, and human resources.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C6.5 6.253 2 10.998 2 17.25c0 5.25 4.5 9.999 10 9.999m0-13c5.5 0 10 4.745 10 10.999 0 5.25-4.5 9.999-10 9.999m0-13v13m9-6.248c4.467-2.537 7-5.809 7-10.999 0-4.784-2.565-8.259-6.985-10.857" />
      </svg>
    )
  },
  {
    title: 'Premium Global Locations',
    description: 'Attend seminars at the world\'s leading business hubs: London, Istanbul, New York, Kuala Lumpur, and Dubai. Experience excellence in preferred executive destinations.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20H7m6-4v4m0-11v3m0 0h.01" />
      </svg>
    )
  },
]

export default function Approach() {
  return (
    <section id="approach" className="py-20 md:py-28 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-dark mb-4 text-center">
            Our Approach
          </h2>
          <p className="text-lg text-gray-600 mt-2 text-center max-w-2xl mx-auto mb-12">
            Preparing decision-makers with the latest business knowledge from top leaders, experts, and researchers to lead in a highly competitive business world.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {approaches.map((item, i) => (
            <motion.article 
              key={item.title} 
              className="p-8 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-100 hover:border-amber-200 hover:shadow-xl transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="flex flex-col gap-4">
                <div className="p-3 rounded-lg w-fit bg-gold-light">
                  <div className="icon-gold">
                    {item.icon}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-xl text-primary-dark mb-3">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
