import BookingSection from '../components/BookingSection.jsx'
import ExperienceSection from '../components/ExperienceSection.jsx'
import SectionTitle from '../components/SectionTitle.jsx'

function PackagesPage() {
  return (
    <>
      <section className="page-hero compact">
        <SectionTitle
          eyebrow="Tour packages"
          title="Curated circuits for heritage, nature, and leisure"
          description="Package-led layouts help present pricing, duration, and conversion-focused booking prompts."
        />
      </section>
      <ExperienceSection />
      <BookingSection />
    </>
  )
}

export default PackagesPage
