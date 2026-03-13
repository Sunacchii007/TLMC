'use client';

import { motion } from 'framer-motion';
import { useState } from 'react'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-20 md:py-28 relative overflow-hidden">
      {/* Dark gradient background matching hero */}
      <div className="absolute inset-0 bg-dark-gradient" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-2/3 h-full bg-dark-gradient-overlay" />
      </div>

      <div className="container relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
            Ready for a confidential briefing?
          </h2>
          <p className="text-lg md:text-xl text-gray-300 mt-4 mb-10 max-w-2xl mx-auto">
            Let’s map the leadership moves that matter: board alignment, decision velocity, and an operating cadence your executives can sustain.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 mx-auto max-w-xl flex flex-col sm:flex-row gap-4">
            <input
              type="email"
              required
              aria-label="Email address"
              className="input-dark flex-1 px-6 py-4 rounded-lg transition-all"
              placeholder="Your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button 
              type="submit"
              className="btn-gold-primary inline-block font-medium py-4 px-8 rounded-lg whitespace-nowrap"
            >
              Request Briefing
            </button>
          </form>

          {submitted && (
            <motion.p 
              className="text-sm text-amber-400 mt-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              Thank you! We'll contact you at {email} within 24 hours.
            </motion.p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
