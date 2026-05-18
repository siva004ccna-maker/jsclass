import SectionTitle from '../components/SectionTitle.jsx'

function AuthPage() {
  return (
    <>
      <section className="page-hero compact">
        <SectionTitle
          eyebrow="Login / Register"
          title="Traveler account access"
          description="Included as a portfolio page to show how personalized bookings and saved plans would be entered."
        />
      </section>
      <section className="section-block split-layout">
        <div className="surface-panel">
          <form className="booking-form">
            <input className="surface-input" type="email" placeholder="Email address" />
            <input className="surface-input" type="password" placeholder="Password" />
            <button type="button" className="primary-button full-width">
              Login
            </button>
          </form>
        </div>
        <div className="surface-panel">
          <form className="booking-form">
            <input className="surface-input" type="text" placeholder="Full name" />
            <input className="surface-input" type="email" placeholder="Email address" />
            <input className="surface-input" type="password" placeholder="Create password" />
            <button type="button" className="outline-button full-width">
              Register
            </button>
          </form>
        </div>
      </section>
    </>
  )
}

export default AuthPage
