import Head from 'next/head'
import Link from 'next/link'
import Layout from '../../components/Layout'
import { articles } from '../../data/articles'

export async function getStaticPaths() {
  return {
    paths: articles.map((article) => ({ params: { slug: article.slug } })),
    fallback: false,
  }
}

export async function getStaticProps({ params }) {
  const article = articles.find((item) => item.slug === params.slug)

  if (!article) {
    return { notFound: true }
  }

  const relatedArticles = articles
    .filter((item) => item.slug !== article.slug)
    .slice(0, 3)

  return {
    props: {
      article,
      relatedArticles,
    },
  }
}

export default function ArticlePage({ article, relatedArticles }) {
  return (
    <Layout>
      <Head>
        <title>{article.title} | Business Articles</title>
        <meta name="description" content={article.excerpt} />
      </Head>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
        <div className="relative isolate px-6 pt-20 pb-16 lg:px-8 sm:pt-24 lg:pt-28">
          <div className="mx-auto max-w-5xl text-text-light">
            <Link
              href="/results"
              className="inline-flex items-center text-sm font-semibold text-gold-main hover:text-gold-dark"
            >
              ← Back to articles
            </Link>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gold-main border border-gold-main/30 bg-gold-main/10">
              {article.category}
            </div>
            <h1 className="mt-5 text-4xl md:text-5xl font-bold tracking-tight">{article.title}</h1>
            <p className="mt-4 text-base md:text-lg text-text-light/80 max-w-3xl">{article.excerpt}</p>
            <p className="mt-4 text-sm text-text-light/70">
              {article.publishedAt} • {article.readTime}
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18 bg-gray-50">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-8">
          <article className="lg:col-span-8 rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden">
            <img
              src={article.image}
              alt={article.title}
              className="h-72 md:h-80 w-full object-cover border-b border-gray-100"
            />
            <div className="p-6 md:p-8 space-y-5">
              {article.content.map((paragraph) => (
                <p key={paragraph} className="text-base leading-8 text-gray-700">
                  {paragraph}
                </p>
              ))}
            </div>
          </article>

          <aside className="lg:col-span-4">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
              <h2 className="text-lg font-semibold text-primary-dark">Related Articles</h2>
              <div className="mt-4 space-y-4">
                {relatedArticles.map((item) => (
                  <article key={item.slug} className="rounded-xl border border-gray-200 p-3 hover:bg-gray-50 transition">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-24 w-full rounded-lg object-cover border border-gray-100"
                    />
                    <h3 className="mt-3 text-sm font-semibold text-primary-dark leading-snug">{item.title}</h3>
                    <p className="mt-2 text-xs text-gray-600 line-clamp-2">{item.excerpt}</p>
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
