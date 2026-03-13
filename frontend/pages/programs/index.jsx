import Link from 'next/link'
import Head from 'next/head'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useRouter } from 'next/router'
import Layout from '../../components/Layout'
import { fetchPrograms } from '../../lib/api'

const categories = [
  'Board & C-suite',
  'Executive Teams',
  'Functional',
  'People & Culture',
  'Technology & Delivery',
  'Sector',
  'Ownership',
  'Executive Development',
]

export default function ProgramsHub() {
  const router = useRouter()
  const [programList, setProgramList] = useState([])
  const [ready, setReady] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedDuration, setSelectedDuration] = useState('')
  const [selectedFormat, setSelectedFormat] = useState('')
  const [isMoreOpen, setIsMoreOpen] = useState(false)
  const [selectedCategories, setSelectedCategories] = useState([])
  const [isCategoryOpen, setIsCategoryOpen] = useState(false)
  const [isDurationOpen, setIsDurationOpen] = useState(false)
  const [isFormatOpen, setIsFormatOpen] = useState(false)
  const hasHydratedFromQuery = useRef(false)

  useEffect(() => {
    let active = true

    fetchPrograms()
      .then((items) => {
        if (!active) return
        setProgramList(items)
        setReady(true)
      })
      .catch(() => {
        if (!active) return
        setProgramList([])
        setReady(true)
      })

    return () => {
      active = false
    }
  }, [])

  const durations = useMemo(
    () => Array.from(new Set(programList.map((program) => program.duration).filter(Boolean))),
    [programList]
  )
  const formats = useMemo(
    () => Array.from(new Set(programList.map((program) => program.format).filter(Boolean))),
    [programList]
  )
  const availableCategories = useMemo(() => {
    const backendCategories = Array.from(
      new Set(programList.map((program) => program.category).filter(Boolean))
    )
    return backendCategories.length > 0 ? backendCategories : categories
  }, [programList])

  useEffect(() => {
    if (!router.isReady || hasHydratedFromQuery.current) return

    const categoryQuery = router.query.category
    const parsed = (Array.isArray(categoryQuery) ? categoryQuery : [categoryQuery])
      .filter(Boolean)
      .flatMap((value) => String(value).split(','))
      .map((value) => decodeURIComponent(value).trim())
      .filter(Boolean)

    if (parsed.length > 0) {
      setSelectedCategories(
        parsed.filter((category, index) => parsed.indexOf(category) === index)
      )
    }

    hasHydratedFromQuery.current = true
  }, [router.isReady, router.query.category])

  const filteredPrograms = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    return programList.filter((program) => {
      const matchesSearch = !term ||
        program.title.toLowerCase().includes(term) ||
        (program.summary || '').toLowerCase().includes(term) ||
        program.category.toLowerCase().includes(term)

      const matchesDuration = !selectedDuration || program.duration === selectedDuration
      const matchesFormat = !selectedFormat || program.format === selectedFormat
      const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(program.category)

      return matchesSearch && matchesDuration && matchesFormat && matchesCategory
    })
  }, [programList, searchTerm, selectedDuration, selectedFormat, selectedCategories])

  const suggestions = useMemo(() => {
    const term = searchTerm.trim().toLowerCase()
    if (!term) return []
    return programList
      .filter((program) => program.title.toLowerCase().includes(term))
      .slice(0, 6)
  }, [programList, searchTerm])

  return (
    <Layout>
      <Head>
        <title>Executive Programs | Leadership & Board Advisory</title>
        <meta
          name="description"
          content="Executive and board-level programs for CEOs, founders, and leadership teams. Explore strategic, functional, and sector offerings."
        />
      </Head>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
        <div className="relative isolate px-6 pt-20 pb-16 lg:px-8 sm:pt-24 lg:pt-28">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gold-main border border-gold-main/30 bg-gold-main/10">
              Programs for boards, CEOs, and executive teams
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-text-light sm:text-6xl lg:text-6xl">
              Executive Programs
            </h1>
            <p className="mt-6 text-lg leading-8 text-text-light/80">
              Engagements engineered for decision velocity, strategic alignment, and measurable leadership outcomes. Choose from strategic, functional, and sector-focused offerings.
            </p>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {availableCategories.map((cat) => (
                <span
                  key={cat}
                  className="rounded-full border border-gold-main/30 bg-primary-darker/60 px-4 py-2 text-sm font-medium text-text-light"
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container">
          {/* Filter Form */}
          <div className="mb-10">
            <form className="space-y-4">
              <div className="flex flex-col md:flex-row gap-3 flex-wrap">
                {/* Search Input */}
                <div className="flex-1 min-w-xs">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      placeholder="Search programs by name, category..."
                      className="w-full rounded-lg border border-gray-300 pl-10 pr-4 py-2.5 text-sm text-primary-dark placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-gold-main"
                    />
                    <svg className="w-5 h-5 absolute left-3 top-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>

                    {suggestions.length > 0 && (
                      <div className="absolute z-20 mt-2 w-full rounded-lg border border-gray-200 bg-white shadow-lg max-h-64 overflow-y-auto">
                        {suggestions.map((item) => (
                          <button
                            key={item.slug}
                            type="button"
                            onClick={() => setSearchTerm(item.title)}
                            className="w-full text-left px-4 py-2 text-sm text-primary-dark hover:bg-gray-50"
                          >
                            {item.title}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Category Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setIsCategoryOpen(true)}
                  onMouseLeave={() => setIsCategoryOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setIsCategoryOpen((v) => !v)}
                    className="bg-white border border-gray-300 text-primary-dark rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
                  >
                    Category {selectedCategories.length > 0 && '✓'}
                  </button>
                  {isCategoryOpen && (
                    <div className="absolute bg-white border border-gray-300 rounded-lg shadow-lg mt-1 w-56 z-20 max-h-64 overflow-y-auto">
                      {availableCategories.map((category) => (
                        <button
                          key={category}
                          type="button"
                          onClick={() => {
                            setSelectedCategories(
                              selectedCategories.length === 1 && selectedCategories[0] === category
                                ? []
                                : [category]
                            )
                            setIsCategoryOpen(false)
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-100 ${
                            selectedCategories.includes(category)
                              ? 'bg-gold-light/20 text-gold-main font-semibold'
                              : 'text-primary-dark'
                          }`}
                        >
                          {category}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Duration Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setIsDurationOpen(true)}
                  onMouseLeave={() => setIsDurationOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setIsDurationOpen((v) => !v)}
                    className="bg-white border border-gray-300 text-primary-dark rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
                  >
                    Duration {selectedDuration && '✓'}
                  </button>
                  {isDurationOpen && (
                    <div className="absolute bg-white border border-gray-300 rounded-lg shadow-lg mt-1 w-48 z-20">
                      {durations.map((duration) => (
                        <button
                          key={duration}
                          type="button"
                          onClick={() => {
                            setSelectedDuration(selectedDuration === duration ? '' : duration)
                            setIsDurationOpen(false)
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-100 ${
                            selectedDuration === duration ? 'bg-gold-light/20 text-gold-main font-semibold' : 'text-primary-dark'
                          }`}
                        >
                          {duration}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Format Dropdown */}
                <div
                  className="relative"
                  onMouseEnter={() => setIsFormatOpen(true)}
                  onMouseLeave={() => setIsFormatOpen(false)}
                >
                  <button
                    type="button"
                    onClick={() => setIsFormatOpen((v) => !v)}
                    className="bg-white border border-gray-300 text-primary-dark rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
                  >
                    Format {selectedFormat && '✓'}
                  </button>
                  {isFormatOpen && (
                    <div className="absolute bg-white border border-gray-300 rounded-lg shadow-lg mt-1 w-48 z-20">
                      {formats.map((format) => (
                        <button
                          key={format}
                          type="button"
                          onClick={() => {
                            setSelectedFormat(selectedFormat === format ? '' : format)
                            setIsFormatOpen(false)
                          }}
                          className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-100 ${
                            selectedFormat === format ? 'bg-gold-light/20 text-gold-main font-semibold' : 'text-primary-dark'
                          }`}
                        >
                          {format}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* More Filters Button */}
                <button
                  type="button"
                  onClick={() => setIsMoreOpen(true)}
                  className="bg-white border border-gray-300 text-primary-dark rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-gray-50 flex items-center gap-2 whitespace-nowrap"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4" />
                  </svg>
                  More
                </button>

                {/* Clear All Button */}
                {(searchTerm || selectedDuration || selectedFormat || selectedCategories.length > 0) && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('')
                      setSelectedDuration('')
                      setSelectedFormat('')
                      setSelectedCategories([])
                      setIsCategoryOpen(false)
                    }}
                    className="bg-white border border-gray-300 text-primary-dark rounded-lg px-4 py-2.5 text-sm font-medium hover:bg-gray-50 whitespace-nowrap"
                  >
                    Clear all
                  </button>
                )}
              </div>
            </form>
          </div>

          {!ready ? (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
              Loading programs...
            </div>
          ) : filteredPrograms.length === 0 ? (
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
              Programs are unavailable right now. Please make sure the backend is running.
            </div>
          ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 lg:gap-10">
            {filteredPrograms.map((program) => (
              <article
                key={program.slug}
                className="block h-full rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
              >
                <div className="p-6 flex flex-col h-full">
                  <div className="overflow-hidden rounded-xl border border-gray-100 shadow-xs">
                    <img
                      src={program.image || '/programs/placeholder.jpg'}
                      alt={program.title}
                      className="h-44 w-full object-cover"
                    />
                  </div>

                  <div className="rounded-xl bg-gradient-to-br from-gold-light/60 via-white to-gray-100 shadow-xs p-4 mt-4">
                    <div className="flex items-center justify-between text-sm text-primary-dark/80">
                      <span className="inline-flex items-center gap-2 font-semibold">
                        <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-gold-light text-primary-darker text-xs font-bold">
                          {(program.category || 'P')[0]}
                        </span>
                        {program.category}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-wide bg-white px-3 py-1 rounded-full border border-gray-200">
                        {program.duration}
                      </span>
                    </div>
                    <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-3">{program.summary}</p>
                  </div>

                  <Link href={`/programs/${program.slug}`} className="mt-6 block">
                    <h2 className="mb-3 text-2xl font-semibold tracking-tight text-primary-dark leading-snug">
                      {program.title}
                    </h2>
                  </Link>

                  <div className="space-y-2 text-sm text-gray-700 mb-4">
                    <div><span className="font-semibold text-primary-dark">Audience:</span> {program.audience}</div>
                    <div><span className="font-semibold text-primary-dark">Format:</span> {program.format}</div>
                  </div>

                  <ul className="mb-6 space-y-2 text-sm text-gray-700">
                    {(program.outcomes || []).slice(0, 3).map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="icon-gold mt-0.5">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                          </svg>
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto">
                    <Link
                      href={`/programs/${program.slug}`}
                      className="inline-flex items-center text-sm font-semibold text-primary-dark bg-white border border-gray-300 rounded-lg px-4 py-2.5 hover:bg-gray-100 hover:text-primary-dark focus:outline-none focus:ring-2 focus:ring-gold-main shadow-xs"
                    >
                      Read more
                      <svg className="w-4 h-4 ml-2" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 12H5m14 0-4 4m4-4-4-4" />
                      </svg>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          )}
        </div>
      </section>

      {isMoreOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setIsMoreOpen(false)}
          />
          <div className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-2xl shadow-2xl border border-gray-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-primary-dark">More filters</h3>
              <button
                onClick={() => setIsMoreOpen(false)}
                className="text-gray-500 hover:text-primary-dark"
                aria-label="Close filters"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Categories */}
              <div>
                <p className="text-sm font-semibold text-primary-dark mb-3">Categories</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {availableCategories.map((category) => (
                    <label key={category} className="flex items-center gap-3 rounded-lg border border-gray-200 px-3 py-2 cursor-pointer hover:bg-gray-50">
                      <input
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => {
                          setSelectedCategories(
                            selectedCategories.includes(category)
                              ? selectedCategories.filter((c) => c !== category)
                              : [...selectedCategories, category]
                          )
                        }}
                        className="w-4 h-4 rounded border-gray-300 text-gold-main focus:ring-gold-main"
                      />
                      <span className="text-sm text-primary-dark">{category}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Duration */}
              <div>
                <p className="text-sm font-semibold text-primary-dark mb-3">Duration</p>
                <div className="flex flex-wrap gap-2">
                  {durations.map((duration) => (
                    <button
                      key={duration}
                      type="button"
                      onClick={() => setSelectedDuration(selectedDuration === duration ? '' : duration)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        selectedDuration === duration
                          ? 'border-gold-main bg-gold-light/40 text-primary-dark'
                          : 'border-gray-200 text-primary-dark hover:bg-gray-50'
                      }`}
                    >
                      {duration}
                    </button>
                  ))}
                </div>
              </div>

              {/* Format */}
              <div>
                <p className="text-sm font-semibold text-primary-dark mb-3">Format</p>
                <div className="flex flex-wrap gap-2">
                  {formats.map((format) => (
                    <button
                      key={format}
                      type="button"
                      onClick={() => setSelectedFormat(selectedFormat === format ? '' : format)}
                      className={`rounded-full border px-4 py-2 text-sm font-semibold transition ${
                        selectedFormat === format
                          ? 'border-gold-main bg-gold-light/40 text-primary-dark'
                          : 'border-gray-200 text-primary-dark hover:bg-gray-50'
                      }`}
                    >
                      {format}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 px-6 py-4 border-t border-gray-200">
              <button
                type="button"
                onClick={() => {
                  setSelectedCategories([])
                  setSelectedDuration('')
                  setSelectedFormat('')
                  setSearchTerm('')
                  setIsMoreOpen(false)
                }}
                className="bg-white border border-gray-300 text-primary-dark rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-gray-50"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => setIsMoreOpen(false)}
                className="bg-primary-dark text-white rounded-lg px-4 py-2.5 text-sm font-semibold hover:bg-primary-darker"
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}
    </Layout>
  )
}
