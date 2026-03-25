import Head from 'next/head'
import Link from 'next/link'
import Layout from '../../components/Layout'
import { fetchResultBySlug, fetchResults } from '../../lib/api'

function excerptFrom(text, maxLen = 180) {
  const cleaned = String(text || '').replace(/\s+/g, ' ').trim()
  if (!cleaned) return ''
  if (cleaned.length <= maxLen) return cleaned
  return `${cleaned.slice(0, maxLen).trim()}…`
}

function splitParagraphs(text) {
  return String(text || '')
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
}

export async function getServerSideProps({ params }) {
  try {
    const result = await fetchResultBySlug(params.slug)
    const all = await fetchResults().catch(() => [])
    const related = Array.isArray(all)
      ? all.filter((x) => x?.slug && x.slug !== result.slug).slice(0, 3)
      : []

    return {
      props: {
        result,
        related,
      },
    }
  } catch {
    return { notFound: true }
  }
}

export default function ResultPage({ result, related }) {
  const paragraphs = splitParagraphs(result?.description)

  return (
    <Layout>
      <Head>
        <title>{result.title} | Results</title>
        <meta name="description" content={excerptFrom(result.description)} />
      </Head>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
        <div className="relative isolate px-6 pt-20 pb-16 lg:px-8 sm:pt-24 lg:pt-28">
          <div className="mx-auto max-w-5xl text-text-light">
            <Link
              href="/results"
              className="inline-flex items-center text-sm font-semibold text-gold-main hover:text-gold-dark"
            >
              ← Back to results
            </Link>
            <h1 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight">{result.title}</h1>
            <p className="mt-4 text-base md:text-lg text-text-light/80 max-w-3xl">{excerptFrom(result.description)}</p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18 bg-gray-50">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8">
          <article className="lg:col-span-8 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <img
              src={result.image || '/man.png'}
              alt={result.title}
              className="h-72 md:h-80 w-full object-cover border-b border-gray-100"
            />
            <div className="p-6 md:p-8 space-y-5">
              {paragraphs.length === 0 ? (
                <p className="text-base leading-8 text-gray-700">No description.</p>
              ) : (
                paragraphs.map((paragraph, idx) => (
                  <p key={`${idx}-${paragraph.slice(0, 12)}`} className="text-base leading-8 text-gray-700">
                    {paragraph}
                  </p>
                ))
              )}
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-primary-dark">Related Results</h2>
              <div className="mt-4 space-y-4">
                {(Array.isArray(related) ? related : []).map((item) => (
                  <article key={item.slug} className="rounded-xl border border-gray-200 p-3 hover:bg-gray-50 transition">
                    <img
                      src={item.image || '/man.png'}
                      alt={item.title}
                      className="h-24 w-full rounded-lg object-cover border border-gray-100"
                    />
                    <h3 className="mt-3 text-sm font-semibold text-primary-dark leading-snug">{item.title}</h3>
                    <p className="mt-2 text-xs text-gray-600 line-clamp-2">{excerptFrom(item.description, 120)}</p>
                    <Link
                      href={`/results/${item.slug}`}
                      className="mt-2 inline-flex items-center text-xs font-semibold text-gold-main hover:text-gold-dark"
                    >
                      Read more
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>
    </Layout>
  )
}
