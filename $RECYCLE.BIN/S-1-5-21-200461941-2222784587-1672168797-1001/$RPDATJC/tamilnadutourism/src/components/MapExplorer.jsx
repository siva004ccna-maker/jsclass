import { useMemo, useState } from 'react'
import { destinations } from '../services/tourismData.js'
import SectionTitle from './SectionTitle.jsx'

const markers = [
  { id: 'chennai', top: '30%', left: '68%' },
  { id: 'mahabalipuram', top: '38%', left: '70%' },
  { id: 'madurai', top: '62%', left: '48%' },
  { id: 'rameswaram', top: '72%', left: '58%' },
  { id: 'kodaikanal', top: '56%', left: '40%' },
  { id: 'ooty', top: '38%', left: '30%' },
  { id: 'kanyakumari', top: '88%', left: '42%' },
]

function openStreetMapEmbedSrc(lat, lon, span) {
  const minLon = lon - span
  const minLat = lat - span
  const maxLon = lon + span
  const maxLat = lat + span
  const bbox = `${minLon},${minLat},${maxLon},${maxLat}`
  return `https://www.openstreetmap.org/export/embed.html?bbox=${encodeURIComponent(bbox)}&layer=mapnik&marker=${encodeURIComponent(`${lat},${lon}`)}`
}

function MapExplorer() {
  const [selectedId, setSelectedId] = useState('madurai')
  const selected = destinations.find((item) => item.id === selectedId)
  const map = selected?.map

  const embedSrc = useMemo(() => {
    if (!map) return null
    return openStreetMapEmbedSrc(map.lat, map.lon, map.span)
  }, [map])

  return (
    <section className="section-block map-layout">
      <div className="surface-panel map-panel">
        <SectionTitle
          eyebrow="Interactive map"
          title="Browse the state visually"
          description="OpenStreetMap embed reframes to each stop; a light stylized layer keeps the block on-brand before any heavier GIS integration."
        />
        <div className="map-canvas">
          {embedSrc ? (
            <iframe
              className="map-embed"
              title={`Map of ${selected?.name ?? 'Tamil Nadu'}`}
              src={embedSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          ) : null}
          <div className="map-stylized-overlay" aria-hidden="true">
            <div className="map-shape" />
          </div>
          <div className="map-markers-surface">
            {markers.map((marker) => (
              <button
                key={marker.id}
                type="button"
                className={selectedId === marker.id ? 'map-marker active' : 'map-marker'}
                style={{ top: marker.top, left: marker.left }}
                onClick={() => setSelectedId(marker.id)}
              >
                <span>{destinations.find((item) => item.id === marker.id)?.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="surface-panel">
        <SectionTitle
          eyebrow="Weather widget"
          title={selected?.name || 'Destination snapshot'}
          description={selected?.tagline}
        />
        <div className="weather-card">
          <strong>{selected?.weather}</strong>
          <p>{selected?.highlight}</p>
          <ul className="detail-list">
            <li>Best stay: {selected?.stay}</li>
            <li>Region: {selected?.region}</li>
            <li>Style: {selected?.type}</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default MapExplorer
