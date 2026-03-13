import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import { articles } from '../data/articles'

export default function ResultsPage() {
  const featuredArticle = articles[0]
  const topArticles = articles.slice(1, 4)
  const gridArticles = articles.slice(1)

  return (
    <Layout>
      <Head>
        <title>Business Articles | Leadership & Board Advisory</title>
        <meta
          name="description"
          content="Business articles on board leadership, executive alignment, and strategic execution for modern organizations."
        />
      </Head>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
        <div className="relative isolate px-6 pt-20 pb-16 lg:px-8 sm:pt-24 lg:pt-28">
          <div className="mx-auto max-w-4xl text-center text-text-light">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gold-main border border-gold-main/30 bg-gold-main/10">
              Leadership insights
            </div>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Business Articles</h1>
            <p className="mt-6 text-lg leading-8 text-text-light/80">
              Articles for boards, CEOs, and executive teams on strategy, governance, and leadership execution.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18 bg-gray-50">
        <div className="container">
          <div className="rounded-2xl border border-gray-200 bg-white p-6 md:p-8 shadow-sm">
            <div className="mb-8">
              <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-dark">Business Articles</h2>
              <div className="mt-3 h-1 w-24 rounded-full bg-gold-main" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
              <article className="lg:col-span-5 rounded-2xl overflow-hidden border border-gray-200 bg-primary-darker text-text-light shadow-sm">
                <div className="relative">
                  <img
                    src={featuredArticle.image}
                    alt={featuredArticle.title}
                    className="h-72 w-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-darker via-primary-darker/70 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <h3 className="text-2xl font-semibold leading-snug">{featuredArticle.title}</h3>
                    <p className="mt-3 text-sm text-text-light/80">{featuredArticle.excerpt}</p>
                    <Link
                      href={`/results/${featuredArticle.slug}`}
                      className="mt-4 inline-flex items-center rounded-lg border border-gold-main/50 bg-gold-main/10 px-4 py-2 text-sm font-semibold text-gold-main hover:bg-gold-main/20"
                    >
                      Read more
                    </Link>
                  </div>
                </div>
              </article>

              <div className="lg:col-span-7 space-y-4">
                {topArticles.map((article) => (
                  <article key={article.slug} className="rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                    <div className="flex items-start gap-4">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="h-20 w-28 rounded-lg object-cover border border-gray-100"
                      />
                      <div className="min-w-0">
                        <h3 className="text-base font-semibold text-primary-dark leading-snug">{article.title}</h3>
                        <p className="mt-2 text-sm text-gray-600 line-clamp-2">{article.excerpt}</p>
                        <Link
                          href={`/results/${article.slug}`}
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
              {gridArticles.map((article) => (
                <article
                  key={article.slug}
                  className="rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition"
                >
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-40 w-full rounded-t-xl object-cover border-b border-gray-100"
                  />
                  <div className="p-4">
                    <h3 className="text-base font-semibold text-primary-dark leading-snug">{article.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed line-clamp-3">{article.excerpt}</p>
                    <Link
                      href={`/results/${article.slug}`}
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
          </div>
        </div>
      </section>
    </Layout>
  )
}
