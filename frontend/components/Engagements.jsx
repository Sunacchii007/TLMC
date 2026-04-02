'use client';

import { motion } from 'framer-motion';
import Link from 'next/link'
import { useEffect, useId, useMemo, useState } from 'react'
import { fetchPrograms } from '../lib/api'
import { Swiper, SwiperSlide } from 'swiper/react'
import {
  Autoplay,
  EffectCards,
  EffectCoverflow,
  Navigation,
  Pagination,
} from 'swiper/modules'

import 'swiper/css'
import 'swiper/css/effect-cards'
import 'swiper/css/effect-coverflow'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const EXAMPLE_PROGRAMS = [
  {
    id: 'example-london-1',
    title: 'Executive Leadership Acceleration',
    city: 'London',
    venue: 'The Royal Institute',
    startsOn: '2026-04-18',
    endsOn: '2026-04-20',
    feeText: '3750 GBP Per Attendee',
    image: '/Executive Development.png',
  },
  {
    id: 'example-dubai-1',
    title: 'Strategic Boardroom Influence',
    city: 'Dubai',
    venue: 'Jumeirah Executive Hub',
    startsOn: '2026-05-08',
    endsOn: '2026-05-10',
    feeText: '4200 GBP Per Attendee',
    image: '/Board & C-Suite.png',
  },
  {
    id: 'example-riyadh-1',
    title: 'Leading High-Performance Teams',
    city: 'Riyadh',
    venue: 'Kingdom Leadership Center',
    startsOn: '2026-05-24',
    endsOn: '2026-05-26',
    feeText: '3600 GBP Per Attendee',
    image: '/Executive Teams.png',
  },
  {
    id: 'example-singapore-1',
    title: 'C-Suite Decision Mastery',
    city: 'Singapore',
    venue: 'Marina Bay Leadership Hall',
    startsOn: '2026-06-07',
    endsOn: '2026-06-09',
    feeText: '4500 GBP Per Attendee',
    image: '/Technology & Delivery.png',
  },
  {
    id: 'example-doha-1',
    title: 'Cross-Functional Leadership Sprint',
    city: 'Doha',
    venue: 'West Bay Executive Suites',
    startsOn: '2026-06-21',
    endsOn: '2026-06-23',
    feeText: '3400 GBP Per Attendee',
    image: '/Functional.png',
  },
  {
    id: 'example-toronto-1',
    title: 'Ownership and Accountability Lab',
    city: 'Toronto',
    venue: 'North District Business Forum',
    startsOn: '2026-07-05',
    endsOn: '2026-07-07',
    feeText: '3900 GBP Per Attendee',
    image: '/Ownership.png',
  },
  {
    id: 'example-paris-1',
    title: 'People and Culture for Growth',
    city: 'Paris',
    venue: 'La Defense Conference Hall',
    startsOn: '2026-07-19',
    endsOn: '2026-07-21',
    feeText: '4100 GBP Per Attendee',
    image: '/People & Culture.png',
  },
  {
    id: 'example-berlin-1',
    title: 'Sector Strategy Intensive',
    city: 'Berlin',
    venue: 'Mitte Executive Campus',
    startsOn: '2026-08-02',
    endsOn: '2026-08-04',
    feeText: '3650 GBP Per Attendee',
    image: '/Sector.png',
  },
]

const TARGET_PROGRAM_COUNT = 9

function formatBadge(dateValue) {
  if (!dateValue) return { day: '', month: '' }

  const date = new Date(dateValue)
  if (Number.isNaN(date.getTime())) return { day: '', month: '' }

  const day = String(date.getDate())
  const month = date.toLocaleString('en-US', { month: 'short' })
  return { day, month }
}

function toCardFromProgram(p) {
  return {
    id: p.id ?? p.slug,
    slug: p.slug,
    title: p.title || 'Leadership Program',
    city: p.upcoming_city,
    venue: p.upcoming_venue,
    startsOn: p.upcoming_starts_on,
    endsOn: p.upcoming_ends_on || p.upcoming_starts_on,
    feeText: p.upcoming_fee_text || '3750 GBP Per Attendee',
    image: p.image || '/Executive Development.png',
    isExample: false,
  }
}

function buildBriefingHref(program) {
  if (program.slug) {
    return `/briefing?program=${encodeURIComponent(program.slug)}`
  }

  const search = new URLSearchParams({
    seminarTitle: program.title,
    city: program.city,
    startsOn: String(program.startsOn || '').slice(0, 10),
    endsOn: String(program.endsOn || '').slice(0, 10),
    feeText: program.feeText,
    attendeesCount: '1',
  })

  return `/briefing?${search.toString()}`
}

export default function Engagements() {
  const sliderId = useId().replace(/:/g, '')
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

  const sliderPrograms = useMemo(() => {
    const livePrograms = (programs || [])
      .filter((p) => p && p.is_upcoming)
      .filter((p) => p.upcoming_starts_on && p.upcoming_city && p.upcoming_venue)
      .sort((a, b) => String(a.upcoming_starts_on).localeCompare(String(b.upcoming_starts_on)))
      .map(toCardFromProgram)

    const combined = [...livePrograms]

    for (const example of EXAMPLE_PROGRAMS) {
      if (combined.length >= TARGET_PROGRAM_COUNT) break

      const alreadyExists = combined.some((item) => {
        return (
          String(item.city).toLowerCase() === String(example.city).toLowerCase() &&
          String(item.venue).toLowerCase() === String(example.venue).toLowerCase() &&
          String(item.startsOn).slice(0, 10) === String(example.startsOn).slice(0, 10)
        )
      })

      if (!alreadyExists) {
        combined.push({ ...example, isExample: true })
      }
    }

    return combined
  }, [programs])

  const desktopInitialSlide = useMemo(() => {
    if (sliderPrograms.length <= 1) return 0
    return Math.floor(sliderPrograms.length / 2)
  }, [sliderPrograms.length])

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
            Loading upcoming programs... example slides are ready.
          </div>
        ) : null}

        {error ? (
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-5 text-center text-amber-900">
            Live data is temporarily unavailable, showing curated examples.
          </div>
        ) : null}

        <div className="mt-12 hidden md:block">
          <div className="relative overflow-visible px-5 py-6 lg:px-10 lg:py-8">
            <button
              type="button"
              className={`upcoming-prev-${sliderId} absolute left-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white p-3 text-emerald-600 shadow-md transition hover:scale-105`}
              aria-label="Previous programs"
            >
              <span className="block text-2xl leading-none">←</span>
            </button>

            <button
              type="button"
              className={`upcoming-next-${sliderId} absolute right-3 top-1/2 z-20 -translate-y-1/2 rounded-full bg-white p-3 text-emerald-600 shadow-md transition hover:scale-105`}
              aria-label="Next programs"
            >
              <span className="block text-2xl leading-none">→</span>
            </button>

            <Swiper
              className="upcoming-desktop-swiper"
              modules={[Navigation, Pagination, EffectCoverflow, Autoplay]}
              effect="coverflow"
              initialSlide={desktopInitialSlide}
              centeredSlides
              slidesPerView="auto"
              loop={sliderPrograms.length > 3}
              loopedSlides={sliderPrograms.length}
              loopAdditionalSlides={sliderPrograms.length}
              grabCursor
              speed={700}
              autoplay={{
                delay: 3500,
                disableOnInteraction: false,
                pauseOnMouseEnter: true,
              }}
              coverflowEffect={{
                rotate: 0,
                stretch: 0,
                depth: 170,
                modifier: 1.6,
                slideShadows: false,
              }}
              navigation={{
                prevEl: `.upcoming-prev-${sliderId}`,
                nextEl: `.upcoming-next-${sliderId}`,
              }}
              pagination={{
                el: `.upcoming-pagination-${sliderId}`,
                clickable: true,
              }}
            >
              {sliderPrograms.map((p, i) => {
                const badge = formatBadge(p.startsOn)
                const imageUrl = encodeURI(p.image || '')

                return (
                  <SwiperSlide
                    key={p.id ?? `${p.slug}-${p.startsOn}`}
                    className="!h-[440px] !w-[320px] lg:!w-[360px]"
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.45, delay: i * 0.03 }}
                      className="h-full rounded-3xl bg-white/95 p-4 shadow-xl"
                    >
                      <div
                        className="relative h-full overflow-hidden rounded-2xl bg-cover bg-center"
                        style={imageUrl ? { backgroundImage: `url('${imageUrl}')` } : undefined}
                      >
                        <div className="absolute inset-0 bg-primary-darker/62" aria-hidden="true" />
                        <div
                          className="absolute inset-0 bg-gradient-to-t from-primary-darker via-primary-darker/25 to-transparent"
                          aria-hidden="true"
                        />

                        <div className="relative flex h-full flex-col p-5">
                          <div className="flex items-start justify-between">
                            <div className="rounded-xl bg-white/95 px-3 py-2 text-center">
                              <div className="text-lg font-bold leading-none text-primary-dark">
                                {badge.day || '--'}
                              </div>
                              <div className="text-xs font-semibold uppercase tracking-wide text-gray-700">
                                {badge.month || 'TBD'}
                              </div>
                            </div>

                            {p.isExample ? (
                              <span className="rounded-full border border-white/30 bg-white/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-white">
                                Example
                              </span>
                            ) : null}
                          </div>

                          <div className="mt-auto">
                            <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80">
                              {p.city}
                            </div>
                            <h3 className="mt-1 text-xl font-bold text-white lg:text-2xl">
                              {p.venue}
                            </h3>
                            <p className="mt-1 text-sm text-white/85">{p.title}</p>

                            <Link
                              href={buildBriefingHref(p)}
                              className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-white px-5 py-2.5 text-sm font-semibold text-primary-dark hover:bg-gray-100"
                            >
                              Register now
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </SwiperSlide>
                )
              })}
            </Swiper>

            <div className={`upcoming-pagination-${sliderId} mt-6 flex justify-center`} />
          </div>
        </div>

        <div className="mt-8 md:hidden">
          <Swiper
            className="upcoming-mobile-swiper mx-auto !h-[420px] !w-[270px]"
            modules={[EffectCards, Pagination, Autoplay]}
            effect="cards"
            grabCursor
            loop={sliderPrograms.length > 2}
            speed={650}
            cardsEffect={{
              slideShadows: false,
              perSlideOffset: 9,
              perSlideRotate: 2,
            }}
            autoplay={{
              delay: 3200,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
          >
            {sliderPrograms.map((p) => {
              const badge = formatBadge(p.startsOn)
              const imageUrl = encodeURI(p.image || '')

              return (
                <SwiperSlide key={`mobile-${p.id ?? `${p.slug}-${p.startsOn}`}`}>
                  <div
                    className="relative h-full overflow-hidden rounded-[18px] bg-cover bg-center"
                    style={imageUrl ? { backgroundImage: `url('${imageUrl}')` } : undefined}
                  >
                    <div className="absolute inset-0 bg-primary-darker/66" aria-hidden="true" />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-darker via-primary-darker/30 to-transparent" aria-hidden="true" />

                    <div className="relative flex h-full flex-col p-5">
                      <div className="rounded-lg bg-white/90 px-3 py-2 text-center w-fit">
                        <div className="text-lg font-bold leading-none text-primary-dark">{badge.day || '--'}</div>
                        <div className="text-xs font-semibold uppercase tracking-wide text-gray-700">{badge.month || 'TBD'}</div>
                      </div>

                      <div className="mt-auto">
                        <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/80">{p.city}</div>
                        <h3 className="mt-1 text-lg font-bold text-white">{p.venue}</h3>
                        <p className="mt-1 text-xs text-white/85">{p.title}</p>

                        <Link
                          href={buildBriefingHref(p)}
                          className="mt-4 inline-flex w-full items-center justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-primary-dark"
                        >
                          Register now
                        </Link>
                      </div>
                    </div>
                  </div>
                </SwiperSlide>
              )
            })}
          </Swiper>
        </div>
      </div>

      <style jsx global>{`
        .upcoming-desktop-swiper {
          padding-top: 6px;
          padding-bottom: 6px;
        }

        .upcoming-desktop-swiper .swiper-slide {
          opacity: 0.45;
          transform: scale(0.86);
          transition: transform 0.45s ease, opacity 0.45s ease;
        }

        .upcoming-desktop-swiper .swiper-slide-active {
          opacity: 1;
          transform: scale(1);
        }

        .upcoming-pagination-${sliderId} .swiper-pagination-bullet {
          width: 10px;
          height: 10px;
          background: transparent;
          border: 2px solid rgba(6, 20, 38, 0.35);
          opacity: 1;
        }

        .upcoming-pagination-${sliderId} .swiper-pagination-bullet-active {
          background: #061426;
          border-color: #061426;
        }

        .upcoming-mobile-swiper .swiper-pagination {
          bottom: 0 !important;
        }

        .upcoming-mobile-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background: #9ca3af;
          opacity: 0.7;
        }

        .upcoming-mobile-swiper .swiper-pagination-bullet-active {
          background: #0f172a;
          opacity: 1;
        }
      `}</style>
    </section>
  )
}
