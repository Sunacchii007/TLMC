import Link from 'next/link'
import { useEffect, useState } from 'react'
import { fetchPrograms } from '../lib/api'

export default function ProgramsPreview() {
  const [categoryList, setCategoryList] = useState([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let active = true

    fetchPrograms()
      .then((items) => {
        if (!active) return
        const uniqueCategories = Array.from(
          new Set(items.map((program) => program.category).filter(Boolean))
        )
        setCategoryList(uniqueCategories)
        setReady(true)
      })
      .catch(() => {
        if (!active) return
        setCategoryList([])
        setReady(true)
      })

    return () => {
      active = false
    }
  }, [])

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="container">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold-main">Programs</p>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-dark mt-2">Executive & board engagements</h2>
            <p className="text-lg text-gray-600 mt-3 max-w-2xl">
              Purpose-built for CEOs, boards, and executive teams to align strategy, accelerate decisions, and deliver measurable outcomes.
            </p>
          </div>
          <Link
            href="/programs"
            className="inline-flex items-center gap-2 rounded-lg bg-gold-main px-5 py-3 text-sm font-semibold text-primary-darker shadow-md hover:shadow-lg hover:bg-gold-dark transition"
          >
            View all programs
            <span aria-hidden="true">→</span>
          </Link>
        </div>

        {!ready ? (
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
            Loading categories...
          </div>
        ) : categoryList.length === 0 ? (
          <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
            Categories are unavailable right now. Please make sure the backend is running.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-5">
            {categoryList.map((category) => (
              <Link
                key={category}
                href={{
                  pathname: '/programs',
                  query: { category },
                }}
                className="group rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.12em] text-gold-main">Category</p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-primary-dark leading-snug">
                      {category}
                    </h3>
                  </div>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 text-primary-dark group-hover:bg-gray-50 transition">
                    →
                  </span>
                </div>
                <p className="mt-4 text-sm text-gray-600">
                  Explore all programs in this category.
                </p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
