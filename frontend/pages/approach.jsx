import Head from 'next/head'
import Layout from '../components/Layout'
import WhyChooseUs from '../components/WhyChooseUs'
import Approach from '../components/Approach'
import CTA from '../components/CTA'

export default function ApproachPage() {
  return (
    <Layout>
      <Head>
        <title>Our Approach | Leadership & Board Advisory</title>
        <meta
          name="description"
          content="See how we align boards, CEOs, and leadership teams through proven operating rhythms and decision frameworks."
        />
      </Head>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
        <div className="relative isolate px-6 pt-20 pb-16 lg:px-8 sm:pt-24 lg:pt-28">
          <div className="mx-auto max-w-4xl text-center text-text-light">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gold-main border border-gold-main/30 bg-gold-main/10">
              Clarity, cadence, and accountability
            </div>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Our Approach</h1>
            <p className="mt-6 text-lg leading-8 text-text-light/80">
              We build leadership systems that accelerate decisions, align stakeholders, and keep execution disciplined. Explore the principles we bring to every engagement.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-20">
        <div className="container">
          <WhyChooseUs />
        </div>
      </section>

      <Approach />

      <CTA />
    </Layout>
  )
}
