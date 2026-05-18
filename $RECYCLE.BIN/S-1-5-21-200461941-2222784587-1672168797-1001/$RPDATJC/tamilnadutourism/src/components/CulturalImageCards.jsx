import { culturalImageCards } from '../services/tourismData.js'
import SectionTitle from './SectionTitle.jsx'

function CulturalImageCards() {
  return (
    <section className="section-block cultural-image-section">
      <SectionTitle
        eyebrow="Tamil Nadu in frame"
        title="Temple architecture, Bharatanatyam, and living traditions"
        description="Image cards that anchor the home page in culture—sacred built heritage alongside classical dance and seasonal customs."
      />
      <div className="culture-image-grid">
        {culturalImageCards.map((item) => (
          <article className="culture-image-card" key={item.id}>
            <div className="culture-image-card__media">
              <img src={item.src} alt={item.alt} loading="lazy" width="600" height="400" />
            </div>
            <div className="culture-image-card__body">
              <span className="culture-image-card__tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CulturalImageCards
