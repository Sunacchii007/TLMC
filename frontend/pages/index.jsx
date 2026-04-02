import Hero from '../components/Hero'
import Layout from '../components/Layout'
import About from '../components/About'
import Logos from '../components/Logos'
import ProgramsPreview from '../components/ProgramsPreview'
import UpcomingPrograms from '../components/UpcomingPrograms'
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


        <section id="upcoming-programs">
          <UpcomingPrograms />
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
