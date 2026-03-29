import Head from 'next/head'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import Layout from '../../components/Layout'
import { programs } from '../../data/programs'
import { fetchProgramBySlug, fetchPrograms } from '../../lib/api'

export async function getStaticPaths() {
  return {
    paths: programs.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const program = programs.find((p) => p.slug === params.slug)
  if (!program) {
    return { notFound: true }
  }
  return { props: { program } }
}

export default function ProgramPage({ program }) {
  const [currentProgram, setCurrentProgram] = useState(null)
  const [otherPrograms, setOtherPrograms] = useState([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let active = true

    fetchProgramBySlug(program.slug)
      .then((item) => {
        if (!active) return
        setCurrentProgram(item)
        setReady(true)
      })
      .catch(() => {
        if (!active) return
        setCurrentProgram(null)
        setReady(true)
      })

    fetchPrograms()
      .then((items) => {
        if (!active || items.length === 0) return
        setOtherPrograms(items.filter((p) => p.slug !== program.slug).slice(0, 3))
      })
      .catch(() => {})

    return () => {
      active = false
    }
  }, [program.slug])

  if (!ready) {
    return (
      <Layout>
        <section className="py-24">
          <div className="container">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
              Loading program...
            </div>
          </div>
        </section>
      </Layout>
    )
  }

  if (!currentProgram) {
    return (
      <Layout>
        <section className="py-24">
          <div className="container">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
              This program is unavailable right now. Please make sure the backend is running.
            </div>
          </div>
        </section>
      </Layout>
    )
  }

  return (
    <Layout>
      <Head>
        <title>{currentProgram.title} | Executive Program</title>
        <meta name="description" content={currentProgram.summary} />
      </Head>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
        <div className="relative isolate px-6 pt-20 pb-14 lg:px-8 sm:pt-22 lg:pt-24">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gold-main border border-gold-main/30 bg-gold-main/10">
              {currentProgram.category}
            </div>
            <h1 className="text-5xl font-bold tracking-tight text-text-light sm:text-6xl">
              {currentProgram.title}
            </h1>
            <p className="mt-6 text-lg leading-8 text-text-light/80 max-w-3xl mx-auto">
              {currentProgram.summary}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3 text-sm text-text-light/80">
              <span className="rounded-full border border-gold-main/30 bg-primary-darker/60 px-4 py-2">Audience: {currentProgram.audience}</span>
              <span className="rounded-full border border-gold-main/30 bg-primary-darker/60 px-4 py-2">Duration: {currentProgram.duration}</span>
              <span className="rounded-full border border-gold-main/30 bg-primary-darker/60 px-4 py-2">Format: {currentProgram.format}</span>
            </div>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={`/briefing?program=${encodeURIComponent(currentProgram.slug)}`}
                className="rounded-lg bg-gold-main px-8 py-3.5 text-base font-semibold text-primary-darker shadow-lg hover:shadow-xl hover:scale-105 hover:bg-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-main transition-all duration-200"
              >
                Request a briefing
              </Link>
              <Link href="/programs" className="text-base font-semibold text-gold-main hover:text-gold-dark hover:underline underline-offset-4">
                View all programs
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12">
          <article className="lg:col-span-2 space-y-10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Outcomes</h2>
              <ul className="space-y-3 text-gray-700">
                {(currentProgram.outcomes || []).map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="icon-gold mt-0.5">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Curriculum Highlights</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-700">
                {(currentProgram.curriculum || []).map((item) => (
                  <div key={item} className="rounded-lg border border-gray-200 bg-gray-50 p-4">
                    {item}
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Delivery Options</h2>
              <div className="flex flex-wrap gap-3 text-sm text-gray-800">
                {(currentProgram.delivery || []).map((item) => (
                  <span key={item} className="rounded-full border border-gray-200 bg-white px-4 py-2 shadow-sm">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <aside className="space-y-6">
            <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Ideal for</h3>
              <p className="text-gray-700 mb-4">{currentProgram.audience}</p>
              <div className="text-sm text-gray-600 space-y-1">
                <div><span className="font-semibold text-gray-900">Duration:</span> {currentProgram.duration}</div>
                <div><span className="font-semibold text-gray-900">Format:</span> {currentProgram.format}</div>
              </div>
              <Link
                href={`/briefing?program=${encodeURIComponent(currentProgram.slug)}`}
                className="mt-5 inline-flex w-full justify-center rounded-lg bg-gold-main px-5 py-3 text-sm font-semibold text-primary-darker shadow-md hover:shadow-lg hover:bg-gold-dark transition"
              >
                Schedule a briefing
              </Link>
            </div>

            <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Related programs</h3>
              <div className="space-y-3">
                {otherPrograms.map((p) => (
                  <div key={p.slug} className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-gray-900">{p.title}</div>
                      <div className="text-xs text-gray-500">{p.category}</div>
                    </div>
                    <Link href={`/programs/${p.slug}`} className="text-sm font-semibold text-gold-main hover:text-gold-dark">View</Link>
                  </div>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section id="cta" className="py-16 md:py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-dark-gradient" />
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-2/3 h-full bg-dark-gradient-overlay" />
        </div>
        <div className="container relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">Request a confidential briefing</h2>
          <p className="text-lg text-gray-200 max-w-2xl mx-auto mb-8">
            We tailor each engagement to your board, CEO, and executive team. Share your priorities and we will propose the right program design.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href={`/briefing?program=${encodeURIComponent(currentProgram.slug)}`}
              className="rounded-lg bg-gold-main px-8 py-3.5 text-base font-semibold text-primary-darker shadow-lg hover:shadow-xl hover:scale-105 hover:bg-gold-dark transition"
            >
              Start registration
            </Link>
            <Link
              href="/"
              className="text-base font-semibold text-gold-main hover:text-gold-dark hover:underline underline-offset-4"
            >
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}
