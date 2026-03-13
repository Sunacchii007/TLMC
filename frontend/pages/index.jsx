import Hero from '../components/Hero'
import Layout from '../components/Layout'
import About from '../components/About'
import Logos from '../components/Logos'
import ProgramsPreview from '../components/ProgramsPreview'
import Engagements from '../components/Engagements'
import Testimonials from '../components/Testimonials'
import CTA from '../components/CTA'
import Leaders from '../components/Leaders'

export default function Home() {
  return (
    <Layout>
        <section id="home">
          <Hero />
        </section>

        <section id="about">
          <About />
        </section>

        <ProgramsPreview />



        {/* <Logos /> */}


        <section id="engagements">
          <Engagements />
        </section>

        <section id="testimonials">
          <Testimonials />
        </section>

        <Leaders />

        <section id="contact">
          <CTA />
        </section>
    </Layout>
  )
}
