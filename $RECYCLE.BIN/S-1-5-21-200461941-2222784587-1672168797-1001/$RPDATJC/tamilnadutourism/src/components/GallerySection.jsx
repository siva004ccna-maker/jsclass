import { galleryMoments } from '../services/tourismData.js'
import SectionTitle from './SectionTitle.jsx'

function GallerySection() {
  return (
    <section className="section-block">
      <SectionTitle
        eyebrow="Image gallery"
        title="Visual moments from across the state"
        description="Temple skylines, Nilgiri tea country, and night festival energy—plus gradient placeholders you can swap when more photography lands."
      />
      <div className="gallery-grid">
        {galleryMoments.map((item, index) => (
          <article
            className={item.src ? 'gallery-tile gallery-tile--photo' : 'gallery-tile'}
            key={item.id}
          >
            {item.src ? (
              <div className="gallery-tile__media">
                <img
                  className="gallery-tile__img"
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  width={800}
                  height={560}
                />
                <div className="gallery-tile__scrim" aria-hidden />
              </div>
            ) : null}
            <div className="gallery-tile__copy">
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item.title}</strong>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default GallerySection
