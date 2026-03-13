'use client';

import { motion } from 'framer-motion';

export default function Logos() {
  const logos = ['Accenture', 'Microsoft', 'IBM', 'Sennheiser', 'Innovation Labs'];
  const stats = [
    { label: 'Board and CEO mandates', value: '180+' },
    { label: 'Executive teams enabled', value: '320+' },
    { label: 'Decision cadence uplift', value: '24% faster' },
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container space-y-10">
        <div className="flex flex-col items-center text-center gap-10 max-w-5xl mx-auto">
          <motion.div
            className="w-full space-y-4"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm font-semibold tracking-wide text-gold-main uppercase">Proof</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-dark leading-tight">
              Proven results across boards, CEOs, and executive teams
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Engagements that improve decision velocity, tighten alignment, and keep leaders accountable to the outcomes that matter.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {stats.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="p-4 rounded-xl bg-white border border-gray-100 shadow-sm"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className="text-2xl font-bold text-primary-dark">{item.value}</div>
                  <div className="text-sm text-gray-600">{item.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="w-full max-w-2xl"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="rounded-2xl bg-white border border-gray-100 shadow-lg p-8">
              <p className="text-sm font-semibold text-gold-main mb-2">Trusted by leaders</p>
              <p className="text-lg md:text-xl text-gray-800 leading-relaxed italic border-l-4 pl-5 quote-border-gold">
                "In 30 months, the board reduced executive turnover by 32% while accelerating time-to-market by 18%."
              </p>
              <p className="text-xs text-gray-500 mt-3">
                Results from client engagements. Names withheld for confidentiality.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white shadow-sm px-6 py-8">
          <motion.div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 items-center justify-items-center"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {logos.map((logo, i) => (
              <motion.div
                key={logo}
                className="w-full text-center text-sm md:text-base font-semibold text-gray-600 uppercase tracking-wide opacity-60 hover:opacity-100 transition-opacity"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 0.6, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
              >
                {logo}
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
