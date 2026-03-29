'use client';

import { motion } from 'framer-motion';
import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { fetchPrograms } from '../lib/api'

function formatBadge(dateValue) {
  if (!dateValue) return { day: '', month: '' }

  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return { day: '', month: '' }

  const day = String(date.getDate())
  const month = date.toLocaleString('en-US', { month: 'short' })
  return { day, month }
}

export default function Engagements() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [programs, setPrograms] = useState([])

  useEffect(() => {
    let alive = true
    setLoading(true)
    setError('')

    fetchPrograms()
      .then((list) => {
        if (!alive) return
        setPrograms(Array.isArray(list) ? list : [])
      })
      .catch((e) => {
        if (!alive) return
        setError(e instanceof Error ? e.message : 'Failed to load programs')
      })
      .finally(() => {
        if (!alive) return
        setLoading(false)
      })

    return () => {
      alive = false
    }
  }, [])

  const upcomingPrograms = useMemo(() => {
    return (programs || [])
      .filter((p) => p && p.is_upcoming)
      .filter((p) => p.upcoming_starts_on && p.upcoming_city && p.upcoming_venue)
      .sort((a, b) => String(a.upcoming_starts_on).localeCompare(String(b.upcoming_starts_on)))
      .slice(0, 6)
  }, [programs])

  return (
    <section className="py-20 md:py-28 bg-gray-50">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-dark mb-4 text-center">Upcoming Programs</h2>
          <p className="text-lg text-gray-600 mt-2 text-center max-w-2xl mx-auto mb-12">
            Choose a city and register for an upcoming program.
          </p>
        </motion.div>

        {loading ? (
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-600">
            Loading upcoming programs...
          </div>
        ) : error ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center text-red-800">
            {error}
          </div>
        ) : upcomingPrograms.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-white p-6 text-center text-gray-600">
            No upcoming programs have been scheduled yet.
          </div>
        ) : null}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {upcomingPrograms.map((p, i) => {
            const badge = formatBadge(p.upcoming_starts_on)
            const imageUrl = p.image || ''

            return (
            <motion.div 
              key={p.id ?? `${p.slug}-${p.upcoming_starts_on}`} 
              className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div
                className="relative h-80 bg-cover bg-center"
                style={imageUrl ? { backgroundImage: `url('${imageUrl}')` } : undefined}
              >
                <div className="absolute inset-0 bg-primary-darker/70" aria-hidden="true" />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-darker via-primary-darker/30 to-transparent" aria-hidden="true" />

                <div className="relative h-full p-6 flex flex-col">
                  <div className="flex items-start justify-between">
                    <div className="rounded-lg bg-white/90 px-3 py-2 text-center">
                      <div className="text-lg font-bold leading-none text-primary-dark">{badge.day}</div>
                      <div className="text-xs font-semibold uppercase tracking-wide text-gray-700">{badge.month}</div>
                    </div>
                  </div>

                  <div className="mt-auto">
                    <div className="text-xs font-semibold uppercase tracking-wide text-text-light/80">{p.upcoming_city}</div>
                    <h3 className="mt-1 text-2xl font-bold text-text-light">{p.upcoming_venue}</h3>

                    <div className="mt-5">
                      <Link
                        href={`/briefing?program=${encodeURIComponent(p.slug)}`}
                        className="inline-flex w-full items-center justify-center rounded-lg bg-white px-5 py-3 text-sm font-semibold text-primary-dark hover:bg-gray-50"
                      >
                        Register now
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
