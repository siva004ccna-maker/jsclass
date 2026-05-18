import SectionTitle from '../components/SectionTitle.jsx'

function ContactPage() {
  return (
    <>
      <section className="page-hero compact">
        <SectionTitle
          eyebrow="Contact"
          title="Get help with routes, stays, and seasonal travel"
          description="A contact page rounds out the portfolio with a practical service endpoint."
        />
      </section>
      <section className="section-block split-layout">
        <div className="surface-panel">
          <form className="booking-form">
            <input className="surface-input" type="text" placeholder="Full name" />
            <input className="surface-input" type="email" placeholder="Email address" />
            <textarea className="surface-input" rows="6" placeholder="Tell us what you want to explore" />
            <button type="button" className="primary-button full-width">
              Send inquiry
            </button>
          </form>
        </div>
        <div className="surface-panel info-stack">
          <article className="mini-card">
            <strong>Tourist support desk</strong>
            <p>Available for circuits, stays, and festival-led itineraries.</p>
          </article>
          <article className="mini-card">
            <strong>Email</strong>
            <p>explore@tntourism.demo</p>
          </article>
          <article className="mini-card">
            <strong>Phone</strong>
            <p>+91 44 4000 2026</p>
          </article>
        </div>
      </section>
    </>
  )
}

export default ContactPage
