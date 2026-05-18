import CultureSection from '../components/CultureSection.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

function AboutPage() {
  return (
    <>
      <section className="page-hero compact">
        <SectionTitle
          eyebrow="About Tamil Nadu"
          title="Culture-first tourism storytelling"
          description="Tamil Nadu combines UNESCO heritage, classical arts, sacred architecture, coastal drives, and hill retreats within one state-scale travel narrative."
        />
      </section>
      <CultureSection />
    </>
  )
}

export default AboutPage
