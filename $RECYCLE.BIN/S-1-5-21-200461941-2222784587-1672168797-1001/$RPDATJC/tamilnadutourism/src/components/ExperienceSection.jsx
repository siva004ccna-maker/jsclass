import { adventures, packages, temples } from '../services/tourismData.js'
import SectionTitle from './SectionTitle.jsx'

function ExperienceSection() {
  return (
    <section className="section-block split-layout">
      <div className="surface-panel">
        <SectionTitle
          eyebrow="Adventure tourism"
          title="Outdoor circuits with eco-tourism angles"
          description="Build a stronger portfolio story than a plain brochure site by mixing adventure discovery with trip planning and booking intent."
        />
        <div className="stack-list">
          {adventures.map((adventure) => (
            <article className="mini-card" key={adventure}>
              <strong>{adventure}</strong>
            </article>
          ))}
        </div>
      </div>

      <div className="surface-panel">
        <SectionTitle
          eyebrow="Temple tourism"
          title="Sacred heritage routes"
          description="Prominent temple journeys can anchor premium guided packages for domestic and international visitors."
        />
        <div className="stack-list">
          {temples.map((temple) => (
            <article className="mini-card" key={temple}>
              <strong>{temple}</strong>
            </article>
          ))}
        </div>
        <div className="package-preview">
          {packages.map((tour) => (
            <article className="mini-package" key={tour.title}>
              <strong>{tour.title}</strong>
              <span>{tour.days}</span>
              <p>{tour.includes}</p>
              <b>{tour.price}</b>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ExperienceSection
