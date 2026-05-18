import { Link } from 'react-router-dom'
import heroImg from '../assets/Panorama-tour.jpg'
import { quickStats } from '../services/tourismData.js'

function HeroSection() {
  return (
    <section className="hero-shell">
      <div className="hero-copy">
        <span className="eyebrow">Official-style inspiration, rebuilt for portfolio quality</span>
        <h1>Explore Tamil Nadu through culture, coastlines, hills, and sacred routes.</h1>
        <p>
          A modern tourism portal concept with destination discovery, booking flows, itinerary
          planning, weather cues, and culture-led storytelling.
        </p>

        <form className="search-bar">
          <input type="text" placeholder="Search destinations, temples, festivals, food" />
          <button type="button">Search</button>
        </form>

        <div className="hero-actions">
          <Link className="primary-button" to="/destinations">
            Discover Destinations
          </Link>
          <Link className="outline-button" to="/booking">
            Plan a Trip
          </Link>
        </div>

        <div className="stats-grid">
          {quickStats.map((stat) => (
            <article className="stat-card" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </article>
          ))}
        </div>
      </div>

        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img
              src={heroImg}
              alt="Aerial view of Brihadeeswarar Temple featured in a Tamil Nadu panorama tour banner"
            />
          </div>
          <div className="floating-card">
            <span>Tour Highlight</span>
            <strong>Tamil Nadu Panorama Tour</strong>
            <p>From Chennai, a 9D/8N circuit covering temple heritage, city stops, and scenic routes.</p>
          </div>
        </div>
    </section>
  )
}

export default HeroSection
