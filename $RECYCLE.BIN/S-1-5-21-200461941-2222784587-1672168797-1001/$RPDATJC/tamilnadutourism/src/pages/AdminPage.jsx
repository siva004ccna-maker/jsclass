import SectionTitle from '../components/SectionTitle.jsx'

const cards = [
  'Package bookings overview',
  'Festival campaign performance',
  'Top searched destinations',
  'Pending hotel confirmations',
]

function AdminPage() {
  return (
    <>
      <section className="page-hero compact">
        <SectionTitle
          eyebrow="Admin dashboard"
          title="Tourism operations snapshot"
          description="A light dashboard mockup helps the project read as a complete product concept rather than only a marketing frontend."
        />
      </section>
      <section className="section-block">
        <div className="card-grid">
          {cards.map((card) => (
            <article className="destination-card" key={card}>
              <div className="destination-top">
                <span>Dashboard module</span>
                <strong>{card}</strong>
              </div>
              <p>Placeholder admin insight card for content, inventory, and booking operations.</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}

export default AdminPage
