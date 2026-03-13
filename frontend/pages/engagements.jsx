import Head from 'next/head'
import Layout from '../components/Layout'
import Engagements from '../components/Engagements'
import CTA from '../components/CTA'

export default function EngagementsPage() {
  return (
    <Layout>
      <Head>
        <title>Engagements | Leadership & Board Advisory</title>
        <meta
          name="description"
          content="Engagement models designed for boards, CEOs, and executive teams to move faster with clarity and confidence."
        />
      </Head>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary-dark via-[#041729] to-primary-darker" />
        <div className="relative isolate px-6 pt-20 pb-16 lg:px-8 sm:pt-24 lg:pt-28">
          <div className="mx-auto max-w-4xl text-center text-text-light">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-gold-main border border-gold-main/30 bg-gold-main/10">
              Board and CEO-grade delivery
            </div>
            <h1 className="text-5xl font-bold tracking-tight sm:text-6xl">Engagements</h1>
            <p className="mt-6 text-lg leading-8 text-text-light/80">
              Choose the operating rhythm that fits your leadership needs: immersive sprints, executive advisory, or sustained enablement for your teams.
            </p>
          </div>
        </div>
      </section>

      <section className="py-14 md:py-18 bg-white">
        <div className="container">
          <Engagements />
        </div>
      </section>

      <CTA />
    </Layout>
  )
}
