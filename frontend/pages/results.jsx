import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import { fetchResults } from '../lib/api'

function excerptFrom(text, maxLen = 160) {
  const cleaned = String(text || '').replace(/\s+/g, ' ').trim()
  if (!cleaned) return ''
  if (cleaned.length <= maxLen) return cleaned
  return `${cleaned.slice(0, maxLen).trim()}…`
}

export async function getServerSideProps() {
  try {
    const results = await fetchResults()
    return { props: { results } }
  } catch (e) {
    return { props: { results: [], loadError: e instanceof Error ? e.message : 'Failed to load results' } }
  }
}

export default function ResultsPage({ results = [], loadError = null }) {
  const featured = results[0] || null
  const topResults = results.slice(1, 4)
  const gridResults = results.slice(1)

  return (
    <Layout>
      <Head>
        <title>Results | Leadership & Board Advisory</title>
        <meta
          name="description"
          content="Results and case outcomes from our programs and advisory work."
        />
      </Head>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
        <div className="relative isolate px-6 pt-20 pb-16 lg:px-8 sm:pt-24 lg:pt-28">
          <div className="mx-auto max-w-4xl text-center text-text-light">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gold-main border border-gold-main/30 bg-gold-main/10">
              Leadership insights
            </div>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Results</h1>
            <p className="mt-6 text-lg leading-8 text-text-light/80">
              Outcomes and impact added by our team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20 bg-gray-50">
        <div className="container">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-dark">Results</h2>
              <div className="mt-3 h-1 w-24 rounded-full bg-gold-main" />
            </div>

            {loadError ? (
              <div className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                {loadError}
              </div>
            ) : null}

            {results.length === 0 ? (
              <div className="rounded-xl border border-gray-200 bg-gray-50 p-6 text-center text-gray-600">
                No results yet. Please check back later.
              </div>
            ) : (
              <>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
              {featured ? (
                <article className="lg:col-span-5 rounded-2xl overflow-hidden border border-gray-200 bg-primary-darker text-text-light shadow-sm">
                  <div className="relative">
                    <img
                      src={featured.image || '/man.png'}
                      alt={featured.title}
                      className="h-72 w-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-darker via-primary-darker/70 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-5">
                      <h3 className="text-2xl font-semibold leading-snug">{featured.title}</h3>
                      <p className="mt-3 text-sm text-text-light/80">{excerptFrom(featured.description)}</p>
                      <Link
                        href={`/results/${featured.slug}`}
                        className="mt-4 inline-flex items-center rounded-lg border border-gold-main/50 bg-gold-main/10 px-4 py-2 text-sm font-semibold text-gold-main hover:bg-gold-main/20"
                      >
                        Read more
                      </Link>
                    </div>
                  </div>
                </article>
              ) : null}

              <div className="lg:col-span-7 space-y-4">
                {topResults.map((item) => (
                  <article key={item.slug} className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                    <div className="flex items-start gap-4">
                      <img
                        src={item.image || '/man.png'}
                        alt={item.title}
                        className="h-20 w-28 rounded-lg object-cover border border-gray-100"
                      />
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-primary-dark leading-snug">{item.title}</h3>
                        <p className="mt-2 text-sm text-gray-600 line-clamp-2">{excerptFrom(item.description)}</p>
                        <Link
                          href={`/results/${item.slug}`}
                          className="mt-2 inline-flex items-center text-xs font-semibold text-gold-main hover:text-gold-dark"
                        >
                          Read more
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {gridResults.map((item) => (
                <article
                  key={item.slug}
                  className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
                >
                  <img
                    src={item.image || '/man.png'}
                    alt={item.title}
                    className="h-40 w-full rounded-t-xl object-cover border-b border-gray-100"
                  />
                  <div className="p-4">
                    <h3 className="text-base font-semibold text-primary-dark leading-snug">{item.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">{excerptFrom(item.description)}</p>
                    <Link
                      href={`/results/${item.slug}`}
                      className="mt-3 inline-flex items-center text-xs font-semibold text-gold-main hover:text-gold-dark"
                    >
                      Read more
                    </Link>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/results"
                className="text-sm font-semibold text-primary-dark hover:text-gold-main"
              >
                + Older Entries
              </Link>
            </div>

              </>
            )}
          </div>
        </div>
      </section>
    </Layout>
  )
}
