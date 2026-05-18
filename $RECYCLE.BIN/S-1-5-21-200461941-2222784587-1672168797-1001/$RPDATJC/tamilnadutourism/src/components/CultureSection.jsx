import { festivals, foods } from '../services/tourismData.js'
import SectionTitle from './SectionTitle.jsx'

function CultureSection() {
  return (
    <section className="section-block culture-grid">
      <div className="surface-panel">
        <SectionTitle
          eyebrow="Tamil Nadu culture"
          title="Food, festivals, and performing arts"
          description="Culture is treated as a core product layer instead of a generic sidebar."
        />
        <div className="food-grid">
          {foods.map((food) => (
            <article className="food-card" key={food.name}>
              <strong>{food.name}</strong>
              <p>{food.note}</p>
            </article>
          ))}
        </div>
      </div>

      <div className="timeline-panel">
        <SectionTitle
          eyebrow="Festival section"
          title="Seasonal reasons to travel"
          description="Support campaign-led tourism with events that drive bookings across the year."
        />
        <div className="timeline">
          {festivals.map((festival) => (
            <article className="timeline-item" key={festival.name}>
              <span>{festival.month}</span>
              <strong>{festival.name}</strong>
              <p>{festival.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default CultureSection
