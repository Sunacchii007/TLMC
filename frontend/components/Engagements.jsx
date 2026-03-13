'use client';

import { motion } from 'framer-motion';

const programs = [
  { 
    name: 'Executive Coaching', 
    description: 'Confidential 1:1 advisory for CEOs and founders to accelerate decision-making and influence.',
    features: ['Bi-weekly strategic sessions', 'Custom leadership scorecard', 'Board prep & comms support', 'As-needed crisis counsel'],
    highlight: false
  },
  { 
    name: 'Board Facilitation', 
    description: 'Structured facilitation that drives clarity on strategy, risk, capital allocation, and execution.',
    features: ['Quarterly board & committee sessions', 'Strategic offsites & OKR alignment', 'Governance and succession advisory', 'Priority access to facilitation team'],
    highlight: true
  },
  { 
    name: 'Enterprise Transformation', 
    description: 'A full-stack leadership operating system to shift culture, cadence, and performance across the business.',
    features: ['Multi-year roadmap & PMO support', 'Manager-to-exec capability building', 'Change communications and rituals', 'Outcome-based success metrics'],
    highlight: false
  },
]

export default function Engagements() {
  return (
    <section id="engagements" className="py-20 md:py-28 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-dark mb-4 text-center">
            Leadership Engagements
          </h2>
          <p className="text-lg text-gray-600 mt-2 text-center max-w-2xl mx-auto mb-12">
            Tailored engagements for CEOs, boards, and executive teams to align strategy, accelerate decisions, and deliver outcomes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {programs.map((p, i) => (
            <motion.div 
              key={p.name} 
              className={`relative p-8 rounded-xl flex flex-col transition-all duration-300 ${
                p.highlight 
                  ? 'bg-white border-2 shadow-xl pricing-card-highlight' 
                  : 'bg-white border border-gray-200 hover:shadow-lg'
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              {p.highlight && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-amber-400 to-amber-600 text-gray-900 text-xs font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-primary-dark mb-2">{p.name}</h3>
                <p className="text-gray-600 mb-6">{p.description}</p>
                
                <ul className="space-y-3 mb-8">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-3">
                      <svg className="w-5 h-5 mt-0.5 flex-shrink-0 icon-gold" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-700">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <a 
                href="#contact" 
                className={`inline-block text-center font-medium py-3 px-6 rounded-lg ${
                  p.highlight 
                    ? 'btn-pricing-highlight' 
                    : 'btn-pricing-outline'
                }`}
              >
                Schedule a briefing
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
