import { useMemo, useState } from 'react'
import { destinations } from '../services/tourismData.js'
import SectionTitle from './SectionTitle.jsx'

function DestinationShowcase({ full = false }) {
  const [query, setQuery] = useState('')
  const [selectedType, setSelectedType] = useState('All')

  const types = ['All', ...new Set(destinations.map((item) => item.type))]

  const filtered = useMemo(
    () =>
      destinations.filter((item) => {
        const matchesQuery =
          item.name.toLowerCase().includes(query.toLowerCase()) ||
          item.region.toLowerCase().includes(query.toLowerCase())
        const matchesType = selectedType === 'All' || item.type === selectedType
        return matchesQuery && matchesType
      }),
    [query, selectedType],
  )

  const items = full ? filtered : filtered.slice(0, 4)

  return (
    <section className="section-block">
      <SectionTitle
        eyebrow="Featured tourist spots"
        title={full ? 'Destinations across Tamil Nadu' : 'Plan by mood, region, and experience'}
        description="Search coastal towns, pilgrimage hubs, and cool-weather hill stations from one curated grid."
      />

      <div className="toolbar">
        <input
          className="surface-input"
          type="search"
          value={query}
          placeholder="Search Chennai, Ooty, Rameswaram..."
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className="chip-row">
          {types.map((type) => (
            <button
              key={type}
              type="button"
              className={selectedType === type ? 'chip active' : 'chip'}
              onClick={() => setSelectedType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="card-grid">
        {items.map((item) => (
          <article className="destination-card" key={item.id}>
            <div className="destination-top">
              <span>{item.region}</span>
              <strong>{item.name}</strong>
            </div>
            <p>{item.tagline}</p>
            <ul className="detail-list">
              <li>{item.type}</li>
              <li>{item.stay}</li>
              <li>{item.weather}</li>
            </ul>
            <div className="destination-footer">
              <small>{item.highlight}</small>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DestinationShowcase
