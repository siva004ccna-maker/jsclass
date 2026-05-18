import SectionTitle from './SectionTitle.jsx'

function BookingSection() {
  return (
    <section className="section-block split-layout">
      <div className="surface-panel">
        <SectionTitle
          eyebrow="Tourist booking system"
          title="Trip reservation UI"
          description="Mocked booking controls show how leads convert into actual travel transactions."
        />
        <form className="booking-form">
          <input className="surface-input" type="text" placeholder="Traveler name" />
          <input className="surface-input" type="email" placeholder="Email address" />
          <input className="surface-input" type="date" />
          <select className="surface-input">
            <option>2 travelers</option>
            <option>4 travelers</option>
            <option>6 travelers</option>
          </select>
          <button type="button" className="primary-button full-width">
            Check availability
          </button>
        </form>
      </div>

      <div className="surface-panel">
        <SectionTitle
          eyebrow="Hotel booking UI"
          title="Stay recommendations"
          description="Pair package selection with accommodation choices to complete the funnel."
        />
        <div className="hotel-stack">
          <article className="hotel-card">
            <strong>Clifftop Kodai Retreat</strong>
            <span>Lake view | Breakfast included</span>
            <b>Rs. 7,800 / night</b>
          </article>
          <article className="hotel-card">
            <strong>Marina Heritage Stay</strong>
            <span>City center | Airport transfer</span>
            <b>Rs. 6,200 / night</b>
          </article>
          <article className="hotel-card">
            <strong>Temple Courtyard Madurai</strong>
            <span>Walkable to shrine district</span>
            <b>Rs. 5,400 / night</b>
          </article>
        </div>
      </div>
    </section>
  )
}

export default BookingSection
