'use client';

import { motion } from 'framer-motion';

export default function About() {
  const highlights = [
    'Board-level advisory that aligns strategy, risk, and execution',
    'Operating rhythms that improve decision velocity and accountability',
    'Confidential coaching for CEOs, founders, and executive teams'
  ]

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

  return (
    <section id="about" className="py-20 md:py-28 bg-gray-50">
      <div className="container space-y-12">

        {/* Top Section: Headline + What We Do */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">
          {/* Left: Headline */}
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold tracking-wide text-gold-main uppercase mb-4">About Us</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-dark">
              Leadership & Board Advisory
            </h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
              We partner with boards, CEOs, and executive teams to build the clarity, cadence, and confidence required to lead at pace.
            </p>
          </motion.div>

          {/* Right: What We Do */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-2xl font-bold text-primary-dark mt-11 mb-6">What We Do</h3>
            {highlights.map((text) => (
              <div key={text} className="flex items-start gap-3 p-4 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-100">
                <span className="mt-1 text-gold-main flex-shrink-0" aria-hidden="true">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <p className="text-base text-gray-800 leading-relaxed">{text}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Section: How We Work Cards */}
        <motion.div 
          className="space-y-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h3 className="text-2xl font-bold text-primary-dark mb-8">How We Work</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {approaches.map((item, i) => (
              <div 
                key={item.title} 
                className="p-6 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex flex-col gap-4">
                  <div className="p-2 rounded-lg w-fit bg-gold-light">
                    <div className="icon-gold">
                      {item.icon}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-lg text-primary-dark mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

