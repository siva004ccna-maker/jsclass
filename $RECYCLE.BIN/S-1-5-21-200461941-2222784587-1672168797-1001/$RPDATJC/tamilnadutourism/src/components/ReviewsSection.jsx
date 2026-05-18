import { reviews } from '../services/tourismData.js'
import SectionTitle from './SectionTitle.jsx'

function ReviewsSection() {
  return (
    <section className="section-block">
      <SectionTitle
        eyebrow="Review and rating system"
        title="Traveler feedback"
        description="Static reviews are enough to communicate the interaction pattern for a portfolio build."
      />
      <div className="review-grid">
        {reviews.map((review) => (
          <article className="review-card" key={review.name}>
            <div className="review-head">
              <strong>{review.name}</strong>
              <span>{'★'.repeat(review.rating)}</span>
            </div>
            <small>{review.trip}</small>
            <p>{review.text}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ReviewsSection
